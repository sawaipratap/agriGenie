/**
 * ModelDownloadService - Handles downloading the GGUF model file
 * 
 * Features:
 * - Download model from URL to app's document directory
 * - Progress tracking (bytes, percentage, speed)
 * - Error handling and retry logic
 * - File verification
 */

import RNFS from 'react-native-fs';
import { MODEL_CONFIG } from '../config/model.config';

export interface DownloadProgress {
    bytesDownloaded: number;
    totalBytes: number;
    percentage: number;
    speedBytesPerSecond: number;
}

export type DownloadCallback = (progress: DownloadProgress) => void;

class ModelDownloadService {
    private downloadJobId: number | null = null;
    private startTime: number = 0;

    /**
     * Get the path where the model should be saved
     */
    getModelPath(): string {
        return `${RNFS.DocumentDirectoryPath}/${MODEL_CONFIG.filename}`;
    }

    /**
     * Check if model file already exists
     */
    async isModelDownloaded(): Promise<boolean> {
        const modelPath = this.getModelPath();
        const exists = await RNFS.exists(modelPath);

        if (!exists) {
            return false;
        }

        // Verify file size matches expected size (within 1% tolerance)
        try {
            const stat = await RNFS.stat(modelPath);
            const fileSize = parseInt(stat.size.toString(), 10);
            const expectedSize = MODEL_CONFIG.expectedSize;
            const tolerance = expectedSize * 0.01; // 1% tolerance

            if (Math.abs(fileSize - expectedSize) > tolerance) {
                console.warn(
                    `[ModelDownload] File size mismatch: ${fileSize} vs expected ${expectedSize}`
                );
                // File is corrupted, delete it
                await RNFS.unlink(modelPath);
                return false;
            }

            return true;
        } catch (error) {
            console.error('[ModelDownload] Error checking file:', error);
            return false;
        }
    }

    /**
     * Download the model file
     * @param onProgress - Callback for progress updates
     * @returns Promise that resolves to the downloaded file path
     */
    async downloadModel(onProgress?: DownloadCallback): Promise<string> {
        const modelPath = this.getModelPath();

        // Check if already downloaded
        const alreadyExists = await this.isModelDownloaded();
        if (alreadyExists) {
            console.log('[ModelDownload] Model already exists, skipping download');
            return modelPath;
        }

        // Validate URL
        if (!MODEL_CONFIG.url || MODEL_CONFIG.url === 'YOUR_MODEL_DOWNLOAD_URL_HERE') {
            throw new Error(
                'Model download URL not configured. Please update MODEL_CONFIG.url in config/model.config.ts'
            );
        }

        console.log('[ModelDownload] Starting download from:', MODEL_CONFIG.url);
        this.startTime = Date.now();

        try {
            // Start download
            const download = RNFS.downloadFile({
                fromUrl: MODEL_CONFIG.url,
                toFile: modelPath,
                progressInterval: 500, // Update every 500ms
                progressDivider: 1,
                begin: (res) => {
                    console.log('[ModelDownload] Download started, total bytes:', res.contentLength);
                },
                progress: (res) => {
                    const elapsed = (Date.now() - this.startTime) / 1000; // seconds
                    const speed = elapsed > 0 ? res.bytesWritten / elapsed : 0;
                    const percentage = (res.bytesWritten / res.contentLength) * 100;

                    if (onProgress) {
                        onProgress({
                            bytesDownloaded: res.bytesWritten,
                            totalBytes: res.contentLength,
                            percentage,
                            speedBytesPerSecond: speed,
                        });
                    }
                },
            });

            this.downloadJobId = download.jobId;

            // Wait for download to complete
            const result = await download.promise;

            if (result.statusCode !== 200) {
                throw new Error(`Download failed with status code: ${result.statusCode}`);
            }

            console.log('[ModelDownload] Download completed successfully');

            // Verify file was downloaded correctly
            const downloaded = await this.isModelDownloaded();
            if (!downloaded) {
                throw new Error('Downloaded file verification failed');
            }

            return modelPath;
        } catch (error) {
            console.error('[ModelDownload] Download error:', error);

            // Clean up partial download
            try {
                if (await RNFS.exists(modelPath)) {
                    await RNFS.unlink(modelPath);
                }
            } catch (cleanupError) {
                console.error('[ModelDownload] Error cleaning up:', cleanupError);
            }

            throw error;
        } finally {
            this.downloadJobId = null;
        }
    }

    /**
     * Cancel ongoing download
     */
    async cancelDownload(): Promise<void> {
        if (this.downloadJobId !== null) {
            console.log('[ModelDownload] Cancelling download');
            RNFS.stopDownload(this.downloadJobId);
            this.downloadJobId = null;

            // Clean up partial file
            const modelPath = this.getModelPath();
            try {
                if (await RNFS.exists(modelPath)) {
                    await RNFS.unlink(modelPath);
                }
            } catch (error) {
                console.error('[ModelDownload] Error cleaning up cancelled download:', error);
            }
        }
    }

    /**
     * Delete downloaded model (for testing or clearing cache)
     */
    async deleteModel(): Promise<void> {
        const modelPath = this.getModelPath();
        if (await RNFS.exists(modelPath)) {
            await RNFS.unlink(modelPath);
            console.log('[ModelDownload] Model deleted');
        }
    }

    /**
     * Get current download size and free space info
     */
    async getStorageInfo(): Promise<{
        modelExists: boolean;
        modelSize?: number;
        freeSpace: number;
        hasEnoughSpace: boolean;
    }> {
        const freeSpace = await RNFS.getFSInfo().then((info) => info.freeSpace);
        const modelPath = this.getModelPath();
        const exists = await RNFS.exists(modelPath);

        let modelSize: number | undefined;
        if (exists) {
            const stat = await RNFS.stat(modelPath);
            modelSize = parseInt(stat.size.toString(), 10);
        }

        return {
            modelExists: exists,
            modelSize,
            freeSpace,
            hasEnoughSpace: freeSpace > MODEL_CONFIG.expectedSize * 1.1, // 10% buffer
        };
    }
}

// Export singleton instance
export default new ModelDownloadService();
