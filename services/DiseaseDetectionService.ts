/**
 * DiseaseDetectionService - Handles ONNX model inference for plant disease detection
 * 
 * Uses onnxruntime-react-native to run MobileNetV3 model for disease classification
 * on plant leaf images captured from camera or gallery.
 */

import { InferenceSession, Tensor } from 'onnxruntime-react-native';
import RNFS from 'react-native-fs';
import { Platform } from 'react-native';

// ImageNet normalization values (used by MobileNetV3)
const IMAGENET_MEAN = [0.485, 0.456, 0.406];
const IMAGENET_STD = [0.229, 0.224, 0.225];

// Model configuration
const MODEL_CONFIG = {
    inputSize: 224,
    modelFileName: 'disease_model.onnx',
    labelsFileName: 'disease_labels.json',
};

export interface DiseaseResult {
    diseaseName: string;
    confidence: number;
    allPredictions: Array<{ name: string; confidence: number }>;
}

class DiseaseDetectionService {
    private session: InferenceSession | null = null;
    private labels: { [key: string]: string } | null = null;
    private isLoading: boolean = false;
    private isLoaded: boolean = false;
    private modelPath: string = '';
    private labelsPath: string = '';
    private modelDir: string = '';

    constructor() {
        // Model files will be copied to DocumentDirectory for ONNX Runtime access
        this.modelDir = `${RNFS.DocumentDirectoryPath}/models/disease_detection`;
        this.modelPath = `${this.modelDir}/${MODEL_CONFIG.modelFileName}`;
        this.labelsPath = `${this.modelDir}/${MODEL_CONFIG.labelsFileName}`;
    }

    /**
     * Copy bundled assets from APK to document directory (Android only)
     * This is needed because ONNX Runtime requires file paths, not asset URIs
     */
    private async copyBundledAssets(): Promise<void> {
        if (Platform.OS !== 'android') {
            return;
        }

        try {
            // Create directory if it doesn't exist
            const dirExists = await RNFS.exists(this.modelDir);
            if (!dirExists) {
                await RNFS.mkdir(this.modelDir);
                console.log('[DiseaseDetection] Created model directory');
            }

            // Check if model already copied
            const modelExists = await RNFS.exists(this.modelPath);
            if (!modelExists) {
                console.log('[DiseaseDetection] Copying bundled model from APK assets...');
                await RNFS.copyFileAssets(
                    `models/disease_detection/${MODEL_CONFIG.modelFileName}`,
                    this.modelPath
                );
                console.log('[DiseaseDetection] ✅ Model copied successfully');
            }

            // Check if labels already copied
            const labelsExist = await RNFS.exists(this.labelsPath);
            if (!labelsExist) {
                console.log('[DiseaseDetection] Copying bundled labels from APK assets...');
                await RNFS.copyFileAssets(
                    `models/disease_detection/${MODEL_CONFIG.labelsFileName}`,
                    this.labelsPath
                );
                console.log('[DiseaseDetection] ✅ Labels copied successfully');
            }
        } catch (error) {
            console.error('[DiseaseDetection] Failed to copy bundled assets:', error);
            throw new Error(`Failed to extract model from APK: ${error}`);
        }
    }

    /**
     * Check if model files exist
     */
    async isModelAvailable(): Promise<boolean> {
        try {
            // First try to copy bundled assets if on Android
            await this.copyBundledAssets();

            const modelExists = await RNFS.exists(this.modelPath);
            const labelsExist = await RNFS.exists(this.labelsPath);
            return modelExists && labelsExist;
        } catch (error) {
            console.error('[DiseaseDetection] Error checking model:', error);
            return false;
        }
    }

    /**
     * Load ONNX model and labels
     */
    async loadModel(): Promise<void> {
        if (this.isLoaded || this.isLoading) {
            return;
        }

        this.isLoading = true;

        try {
            console.log('[DiseaseDetection] Loading disease detection model...');

            // Copy bundled assets from APK on Android
            await this.copyBundledAssets();

            // Check if model files exist
            const available = await RNFS.exists(this.modelPath);
            if (!available) {
                throw new Error('Disease detection model files not found. Please ensure model is bundled with the app.');
            }

            // Load ONNX model
            console.log('[DiseaseDetection] Loading ONNX session from:', this.modelPath);
            this.session = await InferenceSession.create(this.modelPath);

            // Load labels
            console.log('[DiseaseDetection] Loading disease labels...');
            const labelsJson = await RNFS.readFile(this.labelsPath, 'utf8');
            this.labels = JSON.parse(labelsJson);

            this.isLoaded = true;
            console.log('[DiseaseDetection] ✅ Model loaded successfully!');
            console.log(`[DiseaseDetection] - Labels: ${Object.keys(this.labels || {}).length} classes`);
        } catch (error) {
            console.error('[DiseaseDetection] ❌ Failed to load model:', error);
            this.session = null;
            this.labels = null;
            this.isLoaded = false;
            throw new Error(`Disease model loading failed: ${error}`);
        } finally {
            this.isLoading = false;
        }
    }

    /**
     * Preprocess image data for model input
     * Expects raw RGB pixel data as Uint8Array
     */
    private preprocessImage(imageData: Uint8Array, width: number, height: number): Float32Array {
        const inputSize = MODEL_CONFIG.inputSize;
        const channels = 3;
        const tensorData = new Float32Array(1 * channels * inputSize * inputSize);

        // Calculate scaling factors
        const scaleX = width / inputSize;
        const scaleY = height / inputSize;

        // Resize and normalize
        for (let y = 0; y < inputSize; y++) {
            for (let x = 0; x < inputSize; x++) {
                // Source coordinates
                const srcX = Math.floor(x * scaleX);
                const srcY = Math.floor(y * scaleY);
                const srcIdx = (srcY * width + srcX) * 4; // RGBA

                // Destination index (CHW format)
                const dstR = y * inputSize + x;
                const dstG = inputSize * inputSize + y * inputSize + x;
                const dstB = 2 * inputSize * inputSize + y * inputSize + x;

                // Normalize: (pixel / 255 - mean) / std
                tensorData[dstR] = ((imageData[srcIdx] / 255) - IMAGENET_MEAN[0]) / IMAGENET_STD[0];
                tensorData[dstG] = ((imageData[srcIdx + 1] / 255) - IMAGENET_MEAN[1]) / IMAGENET_STD[1];
                tensorData[dstB] = ((imageData[srcIdx + 2] / 255) - IMAGENET_MEAN[2]) / IMAGENET_STD[2];
            }
        }

        return tensorData;
    }

    /**
     * Apply softmax to get probabilities
     */
    private softmax(logits: Float32Array): Float32Array {
        const maxLogit = Math.max(...logits);
        const expLogits = logits.map(l => Math.exp(l - maxLogit));
        const sumExp = expLogits.reduce((a, b) => a + b, 0);
        return new Float32Array(expLogits.map(e => e / sumExp));
    }

    /**
     * Detect disease from image data
     * @param imageData - RGBA pixel data as Uint8Array
     * @param width - Image width
     * @param height - Image height
     */
    async detectDisease(imageData: Uint8Array, width: number, height: number): Promise<DiseaseResult> {
        if (!this.isLoaded) {
            await this.loadModel();
        }

        if (!this.session || !this.labels) {
            throw new Error('Model not initialized');
        }

        try {
            console.log(`[DiseaseDetection] Processing image: ${width}x${height}`);

            // Preprocess image
            const tensorData = this.preprocessImage(imageData, width, height);
            const inputTensor = new Tensor('float32', tensorData, [1, 3, MODEL_CONFIG.inputSize, MODEL_CONFIG.inputSize]);

            // Run inference
            console.log('[DiseaseDetection] Running inference...');
            const feeds = { input: inputTensor };
            const results = await this.session.run(feeds);

            // Get output logits
            const output = results.output;
            if (!output) {
                throw new Error('No output from model');
            }

            const logits = output.data as Float32Array;
            const probabilities = this.softmax(logits);

            // Get all predictions sorted by confidence
            const predictions: Array<{ name: string; confidence: number; idx: number }> = [];
            for (let i = 0; i < probabilities.length; i++) {
                predictions.push({
                    name: this.labels[String(i)] || `Class ${i}`,
                    confidence: probabilities[i] * 100,
                    idx: i,
                });
            }
            predictions.sort((a, b) => b.confidence - a.confidence);

            // Top prediction
            const topPrediction = predictions[0];

            console.log(`[DiseaseDetection] ✅ Top prediction: ${topPrediction.name} (${topPrediction.confidence.toFixed(1)}%)`);

            return {
                diseaseName: topPrediction.name,
                confidence: topPrediction.confidence,
                allPredictions: predictions.slice(0, 5).map(p => ({
                    name: p.name,
                    confidence: p.confidence,
                })),
            };
        } catch (error) {
            console.error('[DiseaseDetection] Inference error:', error);
            throw new Error(`Disease detection failed: ${error}`);
        }
    }

    /**
     * Detect disease from image URI (file path or base64)
     * This is a convenience method that loads and processes the image
     */
    async detectFromUri(imageUri: string): Promise<DiseaseResult> {
        // For now, throw an error - the screen will handle image loading
        // This can be implemented later with a native module for image decoding
        throw new Error('Direct URI detection not implemented. Use detectDisease with pixel data.');
    }

    /**
     * Unload model from memory
     */
    async unloadModel(): Promise<void> {
        try {
            this.session = null;
            this.labels = null;
            this.isLoaded = false;
            console.log('[DiseaseDetection] Model unloaded');
        } catch (error) {
            console.error('[DiseaseDetection] Error unloading model:', error);
        }
    }

    /**
     * Check if model is loaded
     */
    isModelLoaded(): boolean {
        return this.isLoaded;
    }

    /**
     * Check if model is loading
     */
    isModelLoading(): boolean {
        return this.isLoading;
    }

    /**
     * Get available disease classes
     */
    getClasses(): string[] {
        if (!this.labels) return [];
        return Object.values(this.labels);
    }
}

// Export singleton instance
export default new DiseaseDetectionService();
