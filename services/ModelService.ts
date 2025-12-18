/**
 * ModelService - Handles offline LLM inference using react-native-llama
 * 
 * This service manages the lifecycle of the on-device Qwen model:
 * - Model loading from assets
 * - Prompt formatting with chat templates
 * - Response generation with streaming support
 */

import { LlamaContext, initLlama } from 'llama.rn';

export interface Message {
    role: 'system' | 'user' | 'assistant';
    content: string;
}

export interface GenerationConfig {
    temperature?: number;
    top_p?: number;
    n_predict?: number;  // llama.rn uses n_predict instead of max_tokens
    penalty_repeat?: number;  // llama.rn parameter name
}

class ModelService {
    private context: LlamaContext | null = null;
    private isLoading: boolean = false;
    private isLoaded: boolean = false;

    /**
     * Load the GGUF model from downloaded location
     * This only needs to be called once during app lifecycle
     */
    async loadModel(): Promise<void> {
        if (this.isLoaded || this.isLoading) {
            return;
        }

        this.isLoading = true;

        try {
            console.log('[ModelService] Loading Qwen model...');

            // Import here to avoid circular dependency
            const ModelDownloadService = require('./ModelDownloadService').default;
            const modelPath = ModelDownloadService.getModelPath();

            // Verify model exists
            const modelExists = await ModelDownloadService.isModelDownloaded();
            if (!modelExists) {
                throw new Error('Model file not found. Please download the model first.');
            }

            this.context = await initLlama({
                model: modelPath,                     // Downloaded file path
                is_model_asset: false,                // NOT an asset
                n_ctx: 2048,                          // Context window
                n_threads: 4,                         // CPU threads for inference
                use_mlock: true,                      // Lock model in memory
                use_mmap: true,                       // Memory-map the model file
            });

            this.isLoaded = true;
            console.log('[ModelService] Model loaded successfully!');
        } catch (error) {
            console.error('[ModelService] Failed to load model:', error);
            throw new Error(`Model loading failed: ${error}`);
        } finally {
            this.isLoading = false;
        }
    }

    /**
     * Format messages using Qwen's chat template
     */
    private formatPrompt(messages: Message[]): string {
        let prompt = '';

        for (const message of messages) {
            prompt += `<|im_start|>${message.role}\n${message.content}<|im_end|>\n`;
        }

        // Add assistant prefix to start generation
        prompt += '<|im_start|>assistant\n';

        return prompt;
    }

    /**
     * Generate a response for the given conversation
     * 
     * @param messages - Conversation history including system, user, and assistant messages
     * @param config - Generation parameters
     * @returns Generated response text
     */
    async generateResponse(
        messages: Message[],
        config: GenerationConfig = {}
    ): Promise<string> {
        // Ensure model is loaded
        if (!this.isLoaded) {
            await this.loadModel();
        }

        if (!this.context) {
            throw new Error('Model context not initialized');
        }

        // Format the prompt
        const prompt = this.formatPrompt(messages);
        console.log('[ModelService] Generating response...');

        try {
            const result = await this.context.completion({
                prompt,
                temperature: config.temperature ?? 0.7,
                top_p: config.top_p ?? 0.9,
                n_predict: config.n_predict ?? 512,
                penalty_repeat: config.penalty_repeat ?? 1.1,
                stop: ['<|im_end|>', '<|im_start|>'],
            });

            console.log('[ModelService] Response generated successfully');

            // Clean up the response
            let response = result.text.trim();

            // Remove any trailing stop tokens
            response = response.replace(/<\|im_end\|>.*$/g, '').trim();

            return response;
        } catch (error) {
            console.error('[ModelService] Generation failed:', error);
            throw new Error(`Response generation failed: ${error}`);
        }
    }

    /**
     * Generate a simple response for a single question
     * Convenience method that handles chat template formatting
     * 
     * @param question - User's question
     * @param config - Generation parameters
     * @returns Generated response text
     */
    async ask(question: string, config?: GenerationConfig): Promise<string> {
        const messages: Message[] = [
            { role: 'system', content: 'You are Agri-GENIE, a helpful agricultural assistant. Provide practical farming advice about crops, weather, pests, diseases, and market trends. Keep responses concise and actionable.' },
            { role: 'user', content: question }
        ];

        return this.generateResponse(messages, config);
    }

    /**
     * Generate a response with conversation context and optional weather data
     * 
     * @param question - Current user's question
     * @param conversationHistory - Previous messages in format [{text, isUser}]
     * @param config - Generation parameters
     * @param maxContextMessages - Maximum number of previous message pairs (default: 5)
     * @param weatherContext - Optional weather data to inject into context
     * @returns Generated response text
     */
    async askWithContext(
        question: string,
        conversationHistory: Array<{ text: string, isUser: boolean }>,
        config?: GenerationConfig,
        maxContextMessages: number = 5,
        weatherContext?: string
    ): Promise<string> {
        // Base system message
        let systemContent = 'You are Agri-GENIE, a helpful agricultural assistant. Provide practical farming advice about crops, weather, pests, diseases, and market trends. Keep responses concise and actionable. IMPORTANT: You are in a multi-turn conversation. Pay close attention to the previous messages in this conversation and respond accordingly. When the user references previous messages, refer back to what was said earlier.';

        // Inject weather data if available
        if (weatherContext) {
            systemContent += `\n\nCURRENT WEATHER DATA:\n${weatherContext}\n\nUse this weather information when relevant to answer the user's questions about farming, irrigation, harvesting, planting, or outdoor activities.`;
        }

        const messages: Message[] = [
            {
                role: 'system',
                content: systemContent
            }
        ];

        // Add conversation history (limited to last N messages to manage context window)
        // Skip only the exact default welcome messages (first 2 system messages)
        const defaultWelcomeMessages = [
            "Hello! I'm Agri-GENIE, your smart farming assistant",
            "How can I help you today? Feel free to ask about:"
        ];

        console.log('[ModelService] Raw conversation history:', JSON.stringify(conversationHistory, null, 2));

        const relevantHistory = conversationHistory
            .filter(msg => !defaultWelcomeMessages.some(welcome => msg.text.startsWith(welcome)))
            .slice(-(maxContextMessages * 2));

        console.log('[ModelService] Filtered relevant history:', JSON.stringify(relevantHistory, null, 2));

        for (const msg of relevantHistory) {
            messages.push({
                role: msg.isUser ? 'user' : 'assistant',
                content: msg.text
            });
        }

        // Add current question if not already in history
        const lastMsg = messages[messages.length - 1];
        if (lastMsg.role !== 'user' || lastMsg.content !== question) {
            messages.push({ role: 'user', content: question });
        }

        console.log('[ModelService] Final messages to model:', JSON.stringify(messages, null, 2));
        console.log(`[ModelService] Generating with ${messages.length - 1} context messages`);

        return this.generateResponse(messages, config);
    }

    /**
     * Unload the model from memory
     * Call this when the app is backgrounded to free up memory
     */
    async unloadModel(): Promise<void> {
        if (this.context) {
            try {
                await this.context.release();
                this.context = null;
                this.isLoaded = false;
                console.log('[ModelService] Model unloaded');
            } catch (error) {
                console.error('[ModelService] Error unloading model:', error);
            }
        }
    }

    /**
     * Check if model is currently loaded
     */
    isModelLoaded(): boolean {
        return this.isLoaded;
    }

    /**
     * Check if model is currently loading
     */
    isModelLoading(): boolean {
        return this.isLoading;
    }
}

// Export singleton instance
export default new ModelService();
