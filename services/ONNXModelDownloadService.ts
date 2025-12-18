/**
 * ONNXModelDownloadService - Handles downloading ONNX translation model files
 * 
 * Features:
 * - Download ONNX model directory from GitHub releases (as ZIP)
 * - Extract model files to app's document directory
 * - Progress tracking for download and extraction
 * - File verification for all required ONNX files
 */

import RNFS from 'react-native-fs';
import { ONNX_CONFIG } from '../config/onnx.config';

export interface DownloadProgress {
    bytesDownloaded: number;
    totalBytes: number;
    percentage: number;
    speedBytesPerSecond: number;
    currentFile?: string;
}

export type DownloadCallback = (progress: DownloadProgress) => void;

class ONNXModelDownloadService {
    private downloadJobId: number | null = null;
    private startTime: number = 0;

    /**
     * Get the directory path where ONNX models should be stored
     */
    getModelDirectory(): string {
        return `${RNFS.DocumentDirectoryPath}/${ONNX_CONFIG.dirname}`;
    }

    /**
     * Get the path for a specific ONNX model file
     */
    getModelFilePath(filename: string): string {
        return `${this.getModelDirectory()}/${filename}`;
    }

    /**
     * Check if all ONNX model files are downloaded
     */
    async isModelDownloaded(): Promise<boolean> {
        const modelDir = this.getModelDirectory();

        // Check if directory exists
        const dirExists = await RNFS.exists(modelDir);
        if (!dirExists) {
            return false;
        }

        // Check if all required files exist
        for (const file of ONNX_CONFIG.files) {
            const filePath = this.getModelFilePath(file);
            const exists = await RNFS.exists(filePath);
            if (!exists) {
                console.warn(`[ONNXDownload] Missing file: ${file}`);
                return false;
            }
        }

        console.log('[ONNXDownload] All ONNX model files verified');
        return true;
    }

    /**
     * Download and extract ONNX model files
     * @param onProgress - Callback for progress updates
     * @returns Promise that resolves to the model directory path
     */
    async downloadModel(onProgress?: DownloadCallback): Promise<string> {
        const modelDir = this.getModelDirectory();

        // Check if already downloaded
        const alreadyExists = await this.isModelDownloaded();
        if (alreadyExists) {
            console.log('[ONNXDownload] ONNX model already exists, skipping download');
            return modelDir;
        }

        // Validate URL
        if (!ONNX_CONFIG.url || ONNX_CONFIG.url === 'YOUR_ONNX_MODEL_DOWNLOAD_URL_HERE') {
            throw new Error(
                'ONNX model download URL not configured. Please update ONNX_CONFIG.url in config/onnx.config.ts'
            );
        }

        console.log('[ONNXDownload] Starting download from:', ONNX_CONFIG.url);
        this.startTime = Date.now();

        // Download individual files from GitHub releases
        return this.downloadIndividualFiles(ONNX_CONFIG.url, onProgress);
    }

    /**
     * Download individual ONNX files (alternative to ZIP)
     * This is more reliable for GitHub releases
     */
    async downloadIndividualFiles(
        baseUrl: string,
        onProgress?: DownloadCallback
    ): Promise<string> {
        const modelDir = this.getModelDirectory();

        // Create directory
        if (!(await RNFS.exists(modelDir))) {
            await RNFS.mkdir(modelDir);
        }

        let totalBytesDownloaded = 0;
        const totalFiles = ONNX_CONFIG.files.length;

        for (let i = 0; i < totalFiles; i++) {
            const file = ONNX_CONFIG.files[i];
            const fileUrl = `${baseUrl}/${file}`;
            const filePath = this.getModelFilePath(file);

            console.log(`[ONNXDownload] Downloading ${i + 1}/${totalFiles}: ${file}`);

            const download = RNFS.downloadFile({
                fromUrl: fileUrl,
                toFile: filePath,
                progressInterval: 500,
                progress: (res) => {
                    const overallProgress = ((i / totalFiles) * 100) +
                        ((res.bytesWritten / res.contentLength) * (100 / totalFiles));

                    if (onProgress) {
                        onProgress({
                            bytesDownloaded: totalBytesDownloaded + res.bytesWritten,
                            totalBytes: ONNX_CONFIG.expectedSize,
                            percentage: overallProgress,
                            speedBytesPerSecond: 0, // Approximate
                            currentFile: file,
                        });
                    }
                },
            });

            const result = await download.promise;

            if (result.statusCode !== 200) {
                throw new Error(`Failed to download ${file}: status ${result.statusCode}`);
            }

            const stat = await RNFS.stat(filePath);
            totalBytesDownloaded += parseInt(stat.size.toString(), 10);
        }

        console.log('[ONNXDownload] All files downloaded successfully');
        return modelDir;
    }

    /**
     * Cancel ongoing download
     */
    async cancelDownload(): Promise<void> {
        if (this.downloadJobId !== null) {
            console.log('[ONNXDownload] Cancelling download');
            RNFS.stopDownload(this.downloadJobId);
            this.downloadJobId = null;

            // Clean up partial files
            const modelDir = this.getModelDirectory();
            try {
                if (await RNFS.exists(modelDir)) {
                    await RNFS.unlink(modelDir);
                }
            } catch (error) {
                console.error('[ONNXDownload] Error cleaning up:', error);
            }
        }
    }

    /**
     * Delete downloaded ONNX models
     */
    async deleteModel(): Promise<void> {
        const modelDir = this.getModelDirectory();
        if (await RNFS.exists(modelDir)) {
            await RNFS.unlink(modelDir);
            console.log('[ONNXDownload] ONNX model deleted');
        }
    }

    /**
     * Get storage info for ONNX models
     */
    async getStorageInfo(): Promise<{
        modelExists: boolean;
        modelSize?: number;
        freeSpace: number;
        hasEnoughSpace: boolean;
    }> {
        const freeSpace = await RNFS.getFSInfo().then((info) => info.freeSpace);
        const modelDir = this.getModelDirectory();
        const exists = await RNFS.exists(modelDir);

        let modelSize: number | undefined;
        if (exists) {
            // Calculate total size of all model files
            let totalSize = 0;
            for (const file of ONNX_CONFIG.files) {
                const filePath = this.getModelFilePath(file);
                if (await RNFS.exists(filePath)) {
                    const stat = await RNFS.stat(filePath);
                    totalSize += parseInt(stat.size.toString(), 10);
                }
            }
            modelSize = totalSize;
        }

        return {
            modelExists: exists,
            modelSize,
            freeSpace,
            hasEnoughSpace: freeSpace > ONNX_CONFIG.expectedSize * 1.1, // 10% buffer
        };
    }
}

// Export singleton instance
export default new ONNXModelDownloadService();
