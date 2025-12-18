/**
 * TranslationPipelineService - Orchestrates the complete translation + inference pipeline
 * 
 * Pipeline flow:
 * 1. User query (native language) → ONNX Translation → English
 * 2. English query → GGUF Model (AgriGenie) → English response
 * 3. English response → ONNX Translation → Native language response
 */

import { SupportedLanguage } from '../config/onnx.config';
import ONNXTranslationService from './ONNXTranslationService';
import ModelService from './ModelService';
import WeatherToolService from './WeatherToolService';
import { GenerationConfig } from './ModelService';

export interface PipelineProgress {
    step: 'translating_to_english' | 'generating_response' | 'translating_to_native' | 'complete';
    message: string;
}

export type PipelineProgressCallback = (progress: PipelineProgress) => void;

class TranslationPipelineService {
    /**
     * Process user query through the complete pipeline
     * 
     * @param query - User's question in their selected language
     * @param language - Selected language
     * @param onProgress - Optional callback for progress updates
     * @param config - Optional generation config for GGUF model
     * @param conversationHistory - Optional previous messages for context
     * @returns Final response in the user's selected language
     */
    async processQuery(
        query: string,
        language: SupportedLanguage,
        onProgress?: PipelineProgressCallback,
        config?: GenerationConfig,
        conversationHistory?: Array<{ text: string, isUser: boolean }>
    ): Promise<string> {
        const startTime = Date.now();
        console.log(`[Pipeline] Starting pipeline for language: ${language}`);

        try {
            let englishQuery = query;
            let englishResponse: string;
            let finalResponse: string;
            let weatherContext: string | null = null;

            // Translate conversation history to English if needed
            let englishHistory: Array<{ text: string, isUser: boolean }> | undefined;
            if (conversationHistory && conversationHistory.length > 0 && language !== 'english') {
                // For non-English, we'll pass the history as-is since translating all messages
                // would be too slow. The model will handle mixed language context.
                // In production, you might want to cache translated history.
                englishHistory = conversationHistory;
            } else {
                englishHistory = conversationHistory;
            }

            // PARALLEL FETCHING: Check if query needs weather data
            const needsWeather = WeatherToolService.needsWeatherData(query);
            console.log('[Pipeline] Needs weather data:', needsWeather);

            // Step 1: Translate query to English (if not already English)
            // AND fetch weather data in parallel (if needed)
            if (language !== 'english') {
                if (onProgress) {
                    onProgress({
                        step: 'translating_to_english',
                        message: 'Translating your question to English...',
                    });
                }

                console.log('[Pipeline] Step 1: Translating query to English...');
                const translateStart = Date.now();

                try {
                    // Load ONNX model
                    console.log('[Pipeline] Loading ONNX translation model...');
                    await ONNXTranslationService.loadModel();

                    // PARALLEL: Start translation AND weather fetch simultaneously
                    const translationPromise = ONNXTranslationService.translateToEnglish(query, language);
                    const weatherPromise = needsWeather
                        ? WeatherToolService.getWeatherContextWithTimeout(query, 3000)
                        : Promise.resolve(null);

                    // Wait for both to complete
                    [englishQuery, weatherContext] = await Promise.all([translationPromise, weatherPromise]);

                    console.log(`[Pipeline] Query translated in ${Date.now() - translateStart}ms`);
                    console.log('[Pipeline] English query:', englishQuery);
                    if (weatherContext) {
                        console.log('[Pipeline] Weather context fetched:', weatherContext.substring(0, 100) + '...');
                    }

                    // Unload ONNX model to free memory
                    console.log('[Pipeline] Unloading ONNX translation model...');
                    await ONNXTranslationService.unloadModel();
                } catch (error) {
                    console.error('[Pipeline] Translation to English failed:', error);
                    // Ensure ONNX is unloaded even on error
                    await ONNXTranslationService.unloadModel();
                    throw new Error('Failed to translate your question. Please try again or use English.');
                }
            } else {
                // For English queries, just fetch weather if needed
                if (needsWeather) {
                    console.log('[Pipeline] Fetching weather data for English query...');
                    weatherContext = await WeatherToolService.getWeatherContextWithTimeout(query, 3000);
                    if (weatherContext) {
                        console.log('[Pipeline] Weather context fetched:', weatherContext.substring(0, 100) + '...');
                    }
                }
            }

            // Step 2: Generate response using GGUF model
            if (onProgress) {
                onProgress({
                    step: 'generating_response',
                    message: 'Analyzing your question...',
                });
            }

            console.log('[Pipeline] Step 2: Generating response...');
            const generateStart = Date.now();

            try {
                // Wait a bit for ONNX memory to be fully released
                await new Promise<void>(resolve => setTimeout(() => resolve(), 500));

                // Load GGUF model
                console.log('[Pipeline] Loading GGUF model...');
                await ModelService.loadModel();
                console.log('[Pipeline] GGUF model loaded successfully');

                // Generate response with or without context
                if (englishHistory && englishHistory.length > 0) {
                    console.log(`[Pipeline] Using conversation context (${englishHistory.length} messages)`);
                    englishResponse = await ModelService.askWithContext(
                        englishQuery,
                        englishHistory,
                        config,
                        5,
                        weatherContext ?? undefined
                    );
                } else {
                    englishResponse = await ModelService.askWithContext(
                        englishQuery,
                        [],
                        config,
                        5,
                        weatherContext ?? undefined
                    );
                }
                console.log(`[Pipeline] Response generated in ${Date.now() - generateStart}ms`);
                console.log('[Pipeline] English response:', englishResponse);

                // Unload GGUF model to free memory
                console.log('[Pipeline] Unloading GGUF model...');
                await ModelService.unloadModel();
                console.log('[Pipeline] GGUF model unloaded successfully');
            } catch (error) {
                console.error('[Pipeline] Response generation failed:', error);
                console.error('[Pipeline] Error details:', JSON.stringify(error, null, 2));
                // Ensure GGUF is unloaded even on error
                try {
                    await ModelService.unloadModel();
                } catch (unloadError) {
                    console.error('[Pipeline] Error during cleanup:', unloadError);
                }
                throw new Error('Failed to generate response. Please check your question and try again.');
            }

            // Step 3: Translate response to native language (if not English)
            if (language !== 'english') {
                if (onProgress) {
                    onProgress({
                        step: 'translating_to_native',
                        message: `Translating response to your language...`,
                    });
                }

                console.log('[Pipeline] Step 3: Translating response to native language...');
                const translateBackStart = Date.now();

                try {
                    // Load ONNX model again
                    console.log('[Pipeline] Loading ONNX translation model...');
                    await ONNXTranslationService.loadModel();

                    // Translate
                    finalResponse = await ONNXTranslationService.translateFromEnglish(
                        englishResponse,
                        language
                    );
                    console.log(`[Pipeline] Response translated in ${Date.now() - translateBackStart}ms`);

                    // Unload ONNX model
                    console.log('[Pipeline] Unloading ONNX translation model...');
                    await ONNXTranslationService.unloadModel();
                } catch (error) {
                    console.error('[Pipeline] Translation from English failed:', error);
                    // Ensure ONNX is unloaded even on error
                    await ONNXTranslationService.unloadModel();
                    // Fallback: return English response
                    console.warn('[Pipeline] Returning English response as fallback');
                    finalResponse = englishResponse;
                }
            } else {
                finalResponse = englishResponse;
            }

            // Pipeline complete
            if (onProgress) {
                onProgress({
                    step: 'complete',
                    message: 'Done!',
                });
            }

            const totalTime = Date.now() - startTime;
            console.log(`[Pipeline] Complete pipeline finished in ${totalTime}ms`);

            return finalResponse;

        } catch (error) {
            console.error('[Pipeline] Pipeline error:', error);
            throw error;
        }
    }

    /**
     * Simple query processing for English (bypasses translation)
     * This is equivalent to calling ModelService.ask() directly
     */
    async processEnglishQuery(query: string, config?: GenerationConfig): Promise<string> {
        return this.processQuery(query, 'english', undefined, config);
    }

    /**
     * Check if pipeline is ready (both models loaded)
     */
    async isPipelineReady(): Promise<boolean> {
        // Check if GGUF model is loaded
        const ggufReady = ModelService.isModelLoaded();

        // Check if ONNX models are loaded (if needed for non-English)
        const onnxReady = ONNXTranslationService.isModelLoaded();

        // For English-only usage, ONNX models aren't required
        // For multi-language, both are required
        return ggufReady;
    }

    /**
     * Preload both models for faster first query
     */
    async preloadModels(): Promise<void> {
        console.log('[Pipeline] Preloading models...');

        try {
            // Load GGUF model
            await ModelService.loadModel();

            // Load ONNX models
            await ONNXTranslationService.loadModel();

            console.log('[Pipeline] All models preloaded');
        } catch (error) {
            console.error('[Pipeline] Error preloading models:', error);
            throw error;
        }
    }

    /**
     * Unload all models to free memory
     */
    async unloadModels(): Promise<void> {
        console.log('[Pipeline] Unloading all models...');

        try {
            await ModelService.unloadModel();
            await ONNXTranslationService.unloadModel();
            console.log('[Pipeline] All models unloaded');
        } catch (error) {
            console.error('[Pipeline] Error unloading models:', error);
        }
    }
}

// Export singleton instance
export default new TranslationPipelineService();
