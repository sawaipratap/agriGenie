/**
 * ONNXTranslationService - Handles ONNX model inference for translation
 * 
 * Uses onnxruntime-react-native to run IndicBART model for translation
 * between English and Indic languages (Hindi, Tamil, Telugu, Kannada)
 */

import { InferenceSession, Tensor } from 'onnxruntime-react-native';
import RNFS from 'react-native-fs';
import { ONNX_CONFIG, SupportedLanguage, getLanguageCode } from '../config/onnx.config';
import ONNXModelDownloadService from './ONNXModelDownloadService';

class ONNXTranslationService {
    private encoderSession: InferenceSession | null = null;
    private decoderSession: InferenceSession | null = null;
    private decoderWithPastSession: InferenceSession | null = null;
    private vocab: { [key: string]: number } | null = null;
    private idToToken: { [key: number]: string } | null = null;
    private merges: string[][] = []; // BPE merges for subword tokenization
    private isLoading: boolean = false;
    private isLoaded: boolean = false;

    // Special tokens for generation
    private bosTokenId: number = 0;  // Beginning of sequence
    private eosTokenId: number = 2;  // End of sequence
    private padTokenId: number = 1;  // Padding

    /**
     * Load ONNX models and tokenizer
     */
    async loadModel(): Promise<void> {
        if (this.isLoaded || this.isLoading) {
            return;
        }

        this.isLoading = true;

        try {
            console.log('[ONNXTranslation] Loading ONNX models...');

            // Verify models are downloaded
            const isDownloaded = await ONNXModelDownloadService.isModelDownloaded();
            if (!isDownloaded) {
                throw new Error('ONNX model files not found. Please download the model first.');
            }

            const modelDir = ONNXModelDownloadService.getModelDirectory();

            // Load encoder
            const encoderPath = `${modelDir}/encoder_model.onnx`;
            console.log('[ONNXTranslation] Loading encoder...');
            this.encoderSession = await InferenceSession.create(encoderPath);

            // Load decoder
            const decoderPath = `${modelDir}/decoder_model.onnx`;
            console.log('[ONNXTranslation] Loading decoder...');
            this.decoderSession = await InferenceSession.create(decoderPath);

            // Load decoder with past
            const decoderWithPastPath = `${modelDir}/decoder_with_past_model.onnx`;
            console.log('[ONNXTranslation] Loading decoder with past...');
            this.decoderWithPastSession = await InferenceSession.create(decoderWithPastPath);

            // Load tokenizer data from tokenizer.json
            const tokenizerPath = `${modelDir}/tokenizer.json`;
            console.log('[ONNXTranslation] Loading tokenizer...');
            const tokenizerJson = await RNFS.readFile(tokenizerPath, 'utf8');
            const tokenizerData = JSON.parse(tokenizerJson);

            // Extract vocab
            this.vocab = tokenizerData.model.vocab;

            // Extract BPE merges if available
            if (tokenizerData.model.merges) {
                this.merges = tokenizerData.model.merges.map((merge: string) => merge.split(' '));
            }

            // Create reverse mapping
            this.idToToken = {};
            if (this.vocab) {
                for (const [token, id] of Object.entries(this.vocab)) {
                    this.idToToken[id as number] = token;
                }
            }

            // Extract special tokens from tokenizer config
            if (tokenizerData.added_tokens) {
                for (const token of tokenizerData.added_tokens) {
                    if (token.content === '</s>' || token.content === '<eos>') {
                        this.eosTokenId = token.id;
                    } else if (token.content === '<s>' || token.content === '<bos>') {
                        this.bosTokenId = token.id;
                    } else if (token.content === '<pad>') {
                        this.padTokenId = token.id;
                    }
                }
            }

            this.isLoaded = true;
            console.log(`[ONNXTranslation] ✅ All models loaded successfully!`);
            console.log(`[ONNXTranslation] - Encoder: ${this.encoderSession ? 'OK' : 'FAILED'}`);
            console.log(`[ONNXTranslation] - Decoder: ${this.decoderSession ? 'OK' : 'FAILED'}`);
            console.log(`[ONNXTranslation] - Decoder with past: ${this.decoderWithPastSession ? 'OK' : 'FAILED'}`);
            console.log(`[ONNXTranslation] - Tokenizer vocab: ${this.vocab ? Object.keys(this.vocab).length : 0} items`);
            console.log(`[ONNXTranslation] - Special tokens: BOS=${this.bosTokenId}, EOS=${this.eosTokenId}, PAD=${this.padTokenId}`);
        } catch (error) {
            console.error('[ONNXTranslation] ❌ Failed to load models:', error);
            console.error('[ONNXTranslation] Error details:', JSON.stringify(error, null, 2));

            // Clean up any partially loaded sessions
            this.encoderSession = null;
            this.decoderSession = null;
            this.decoderWithPastSession = null;
            this.vocab = null;
            this.idToToken = null;
            this.isLoaded = false;

            throw new Error(`ONNX model loading failed: ${error}`);
        } finally {
            this.isLoading = false;
        }
    }

    /**
     * Tokenize text using BPE-style algorithm with tokenizer.json
     * React Native compatible - no SentencePiece dependency needed
     */
    private async tokenize(text: string, sourceLang: string, targetLang: string): Promise<number[]> {
        if (!this.vocab) {
            throw new Error('Tokenizer not loaded');
        }

        try {
            // Add language prefix token for IndicBART
            const languageToken = `>>${targetLang}<<`;
            const prefixedText = `${languageToken} ${text}`;

            console.log(`[ONNXTranslation] Tokenizing: "${text}" with lang: ${languageToken}`);

            // Split into words (basic approach)
            const words = prefixedText.split(/(\s+)/);
            const tokenIds: number[] = [];

            for (const word of words) {
                if (!word || word.match(/^\s+$/)) continue; // Skip whitespace-only

                // Try to find word in vocab directly
                if (this.vocab[word] !== undefined) {
                    tokenIds.push(this.vocab[word]);
                    continue;
                }

                // Try with SentencePiece space marker
                const wordWithMarker = `▁${word}`;
                if (this.vocab[wordWithMarker] !== undefined) {
                    tokenIds.push(this.vocab[wordWithMarker]);
                    continue;
                }

                // Fall back to character-level or subword tokenization
                // Split into characters and find best matches in vocab
                let remaining = word;
                while (remaining.length > 0) {
                    let found = false;

                    // Try to match longest substring first
                    for (let len = Math.min(remaining.length, 10); len > 0; len--) {
                        const substring = remaining.substring(0, len);
                        const substringWithMarker = len === remaining.length ? `▁${substring}` : substring;

                        if (this.vocab[substringWithMarker] !== undefined) {
                            tokenIds.push(this.vocab[substringWithMarker]);
                            remaining = remaining.substring(len);
                            found = true;
                            break;
                        } else if (this.vocab[substring] !== undefined) {
                            tokenIds.push(this.vocab[substring]);
                            remaining = remaining.substring(len);
                            found = true;
                            break;
                        }
                    }

                    if (!found) {
                        // Use UNK token (ID 3 for IndicBART)
                        tokenIds.push(3);
                        remaining = remaining.substring(1);
                    }
                }
            }

            // Add EOS token (ID 2)
            tokenIds.push(2);

            console.log(`[ONNXTranslation] Tokenized to ${tokenIds.length} tokens`);
            return tokenIds;
        } catch (error) {
            console.error('[ONNXTranslation] Tokenization error:', error);
            throw error;
        }
    }

    /**
     * Detokenize token IDs back to text
     * React Native compatible - uses vocab mapping only
     */
    private async detokenize(tokenIds: number[]): Promise<string> {
        if (!this.idToToken) {
            throw new Error('Tokenizer not loaded');
        }

        try {
            // Filter out special tokens (0-3: PAD, BOS, EOS, UNK)
            const filteredIds = tokenIds.filter(id => id > 3);

            // Convert IDs to tokens
            let text = '';
            for (const tokenId of filteredIds) {
                if (this.idToToken[tokenId]) {
                    const token = this.idToToken[tokenId];
                    // Skip language prefix tokens
                    if (!token.startsWith('>>') && !token.endsWith('<<')) {
                        text += token;
                    }
                }
            }

            // Replace SentencePiece markers with spaces
            text = text.replace(/▁/g, ' ').trim();

            console.log(`[ONNXTranslation] Detokenized ${tokenIds.length} tokens to: "${text}"`);
            return text;
        } catch (error) {
            console.error('[ONNXTranslation] Detokenization error:', error);
            throw error;
        }
    }

    /**
     * Translate text from one language to another
     */
    async translate(
        text: string,
        sourceLanguage: SupportedLanguage,
        targetLanguage: SupportedLanguage
    ): Promise<string> {
        // Ensure model is loaded
        if (!this.isLoaded) {
            await this.loadModel();
        }

        if (!this.encoderSession || !this.decoderSession || !this.vocab) {
            throw new Error('ONNX models not initialized');
        }

        try {
            console.log(`[ONNXTranslation] Translating from ${sourceLanguage} to ${targetLanguage}`);

            const sourceLangCode = getLanguageCode(sourceLanguage);
            const targetLangCode = getLanguageCode(targetLanguage);

            // Tokenize input
            const inputIds = await this.tokenize(text, sourceLangCode, targetLangCode);

            // Create input tensors - ONNX requires BigInt64Array for int64
            const inputIdsBigInt = BigInt64Array.from(inputIds.map(id => BigInt(id)));
            const inputIdsTensor = new Tensor('int64', inputIdsBigInt, [1, inputIds.length]);

            // Create attention mask (all 1s for real tokens, no padding)
            const attentionMask = BigInt64Array.from(inputIds.map(() => 1n));
            const attentionMaskTensor = new Tensor('int64', attentionMask, [1, inputIds.length]);

            // Run encoder
            const encoderFeeds = {
                input_ids: inputIdsTensor,
                attention_mask: attentionMaskTensor
            };
            const encoderOutputs = await this.encoderSession.run(encoderFeeds);

            // Get encoder hidden states
            const encoderHiddenStates = encoderOutputs.last_hidden_state;

            // Generate translation using autoregressive decoding
            console.log('[ONNXTranslation] Starting autoregressive decoding...');
            const generatedIds = await this.generateTranslation(
                encoderHiddenStates,
                attentionMaskTensor,
                targetLangCode
            );

            // Detokenize the output
            const translatedText = await this.detokenize(generatedIds);

            console.log('[ONNXTranslation] Translation completed');
            return translatedText;

        } catch (error) {
            console.error('[ONNXTranslation] Translation error:', error);
            throw new Error(`Translation failed: ${error}`);
        }
    }

    /**
     * Generate translation using autoregressive decoding (greedy)
     * @param encoderHiddenStates - Output from encoder
     * @param encoderAttentionMask - Attention mask from encoder input
     * @param targetLangCode - Target language code (e.g., "hi_IN", "en_XX")
     * @returns Array of generated token IDs
     */
    private async generateTranslation(
        encoderHiddenStates: Tensor,
        encoderAttentionMask: Tensor,
        targetLangCode: string
    ): Promise<number[]> {
        const maxLength = 512; // Maximum number of tokens to generate
        const generated: number[] = [];

        // Start with target language token if it exists in vocab
        let currentTokenId = this.bosTokenId; // Start with BOS token

        // Add language tag token if available
        const langTag = `>>${targetLangCode}<<`;
        if (this.vocab && this.vocab[langTag] !== undefined) {
            generated.push(this.vocab[langTag]);
            console.log(`[ONNXTranslation] Using language tag: ${langTag} (ID: ${this.vocab[langTag]})`);
        }

        generated.push(currentTokenId);

        // Autoregressive generation loop
        for (let i = 0; i < maxLength; i++) {
            // Prepare decoder input
            const decoderInputIds = new Tensor(
                'int64',
                BigInt64Array.from(generated.map(id => BigInt(id))),
                [1, generated.length]
            );

            // Create decoder attention mask (all 1s for generated tokens)
            const decoderAttentionMask = new Tensor(
                'int64',
                BigInt64Array.from(generated.map(() => 1n)),
                [1, generated.length]
            );

            // Run decoder
            const decoderFeeds = {
                input_ids: decoderInputIds,
                attention_mask: decoderAttentionMask,
                encoder_hidden_states: encoderHiddenStates,
                encoder_attention_mask: encoderAttentionMask,
            };

            const decoderOutputs = await this.decoderSession!.run(decoderFeeds);

            // Get logits from decoder output
            const logits = decoderOutputs.logits;
            if (!logits) {
                throw new Error('Decoder output does not contain logits');
            }

            // Extract logits for the last token position
            // logits shape: [batch_size, sequence_length, vocab_size]
            const logitsData = logits.data as Float32Array;
            const vocabSize = logits.dims[2];
            const lastTokenLogits = logitsData.slice(-vocabSize);

            // Greedy decoding: select token with highest probability
            let maxLogit = -Infinity;
            let nextTokenId = this.eosTokenId;
            for (let j = 0; j < vocabSize; j++) {
                if (lastTokenLogits[j] > maxLogit) {
                    maxLogit = lastTokenLogits[j];
                    nextTokenId = j;
                }
            }

            // Check for EOS token
            if (nextTokenId === this.eosTokenId) {
                console.log(`[ONNXTranslation] Generated ${generated.length} tokens (EOS at position ${i})`);
                break;
            }

            // Add generated token to sequence
            generated.push(nextTokenId);

            // Log progress every 10 tokens
            if (i % 10 === 0 && i > 0) {
                console.log(`[ONNXTranslation] Generated ${i} tokens...`);
            }
        }

        console.log(`[ONNXTranslation] Total tokens generated: ${generated.length}`);
        return generated;
    }


    /**
     * Translate from native language to English
     */
    async translateToEnglish(text: string, sourceLanguage: SupportedLanguage): Promise<string> {
        if (sourceLanguage === 'english') {
            return text; // No translation needed
        }
        return this.translate(text, sourceLanguage, 'english');
    }

    /**
     * Translate from English to native language
     */
    async translateFromEnglish(text: string, targetLanguage: SupportedLanguage): Promise<string> {
        if (targetLanguage === 'english') {
            return text; // No translation needed
        }
        return this.translate('english' as SupportedLanguage, targetLanguage, text);
    }

    /**
     * Unload models from memory
     */
    async unloadModel(): Promise<void> {
        try {
            // ONNX Runtime React Native sessions are automatically managed
            // Just clear references
            this.encoderSession = null;
            this.decoderSession = null;
            this.decoderWithPastSession = null;
            this.vocab = null;
            this.idToToken = null;
            this.merges = [];
            this.isLoaded = false;
            console.log('[ONNXTranslation] Models unloaded');
        } catch (error) {
            console.error('[ONNXTranslation] Error unloading models:', error);
        }
    }

    /**
     * Check if models are loaded
     */
    isModelLoaded(): boolean {
        return this.isLoaded;
    }

    /**
     * Check if models are loading
     */
    isModelLoading(): boolean {
        return this.isLoading;
    }
}

// Export singleton instance
export default new ONNXTranslationService();
