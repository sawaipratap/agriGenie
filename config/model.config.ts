/**
 * Model Configuration
 * 
 * Centralized configuration for model download and loading
 * Update MODEL_URL with your hosted model location
 */

export const MODEL_CONFIG = {
    // GitHub Releases direct download URL
    // This is much more reliable than Google Drive for large files
    url: 'https://github.com/samakshmittal/Deep_Shiva_Agri/releases/download/model/qwen_agrigenie.gguf',

    // Model filename
    filename: 'qwen_agrigenie.gguf',

    // Expected file size (in bytes): ~940MB
    expectedSize: 940 * 1024 * 1024,

    // Optional: SHA256 checksum for verification
    checksum: null as string | null,

    // Model parameters for llama.rn
    modelParams: {
        n_ctx: 2048,
        n_threads: 4,
        use_mlock: true,
        use_mmap: true,
    },
};
