/**
 * ONNX Translation Model Configuration
 * 
 * Configuration for IndicBART multilingual translation model (INT8 quantized)
 * Used for translating between English and Indic languages (Hindi, Tamil, Telugu, Kannada)
 */

export type SupportedLanguage = 'english' | 'hindi' | 'tamil' | 'telugu' | 'kannada';

export const ONNX_CONFIG = {
    // Model name and version
    modelName: 'IndicBARTSS',
    version: 'int8',

    // Download URL for ONNX models (GitHub Releases or other CDN)
    // Should point to individual files: encoder_model.onnx, decoder_model.onnx, etc.
    url: 'https://github.com/samakshmittal/Deep_Shiva_Agri/releases/download/ONNX',

    // Model directory name (will be extracted to app's document directory)
    dirname: 'onnx_int8',

    // All required model files
    files: [
        'encoder_model.onnx',
        'decoder_model.onnx',
        'decoder_with_past_model.onnx',
        'tokenizer.json',
        'spiece.model',
        'config.json',
        'generation_config.json',
        'ort_config.json',
        'special_tokens_map.json',
        'tokenizer_config.json',
        'added_tokens.json',
    ],

    // Expected total size: ~579MB
    expectedSize: 579 * 1024 * 1024,

    // Language code mapping for IndicBART
    // Maps our app language keys to IndicBART language codes
    languageCodes: {
        english: 'en_XX',
        hindi: 'hi_IN',
        tamil: 'ta_IN',
        telugu: 'te_IN',
        kannada: 'kn_IN',
    } as Record<SupportedLanguage, string>,

    // Display names for UI
    languageNames: {
        english: 'English',
        hindi: 'हिन्दी (Hindi)',
        tamil: 'தமிழ் (Tamil)',
        telugu: 'తెలుగు (Telugu)',
        kannada: 'ಕನ್ನಡ (Kannada)',
    } as Record<SupportedLanguage, string>,

    // Language emojis for visual indicators
    languageEmojis: {
        english: '🇬🇧',
        hindi: '🇮🇳',
        tamil: '🇮🇳',
        telugu: '🇮🇳',
        kannada: '🇮🇳',
    } as Record<SupportedLanguage, string>,

    // Generation parameters
    generationParams: {
        maxLength: 512,
        numBeams: 4,
        temperature: 1.0,
        topK: 50,
        topP: 0.95,
    },
};

// Helper function to check if a language requires translation
export function requiresTranslation(language: SupportedLanguage): boolean {
    return language !== 'english';
}

// Helper function to get language code
export function getLanguageCode(language: SupportedLanguage): string {
    return ONNX_CONFIG.languageCodes[language];
}

// Helper function to get language display name
export function getLanguageName(language: SupportedLanguage): string {
    return ONNX_CONFIG.languageNames[language];
}

// Helper function to get language emoji
export function getLanguageEmoji(language: SupportedLanguage): string {
    return ONNX_CONFIG.languageEmojis[language];
}
