/**
 * ImageDecoder - Native module bridge for image decoding
 * 
 * Provides access to native image decoding capabilities for ONNX model input
 */

import { NativeModules } from 'react-native';

interface ImageDecoderNative {
    decodeImage(uri: string, width: number, height: number): Promise<{
        width: number;
        height: number;
        data: number[]; // RGBA pixel array
    }>;

    decodeToUint8Array(uri: string, width: number, height: number): Promise<{
        width: number;
        height: number;
        data: string; // base64 encoded RGBA bytes
    }>;
}

const { ImageDecoder: ImageDecoderNative } = NativeModules as { ImageDecoder: ImageDecoderNative };

if (!ImageDecoderNative) {
    throw new Error('ImageDecoder native module not found. Did you run pod install?');
}

class ImageDecoderService {
    /**
     * Decode image to RGBA pixel array
     * @param uri - file:// URI or file path
     * @param width - target width (default: 224)
     * @param height - target height (default: 224)
     * @returns RGBA pixel data as Uint8Array
     */
    async decodeImage(uri: string, width: number = 224, height: number = 224): Promise<Uint8Array> {
        try {
            console.log(`[ImageDecoder] Decoding image: ${uri} to ${width}x${height}`);

            const result = await ImageDecoderNative.decodeToUint8Array(uri, width, height);

            // Decode base64 to Uint8Array manually (React Native doesn't have Buffer or atob)
            // We'll use a workaround: the native module returns the pixel count
            const expectedSize = width * height * 4; // RGBA
            const bytes = new Uint8Array(expectedSize);

            // Decode base64 string manually
            const base64 = result.data;
            const base64chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/';
            let byteIndex = 0;

            for (let i = 0; i < base64.length; i += 4) {
                const encoded1 = base64chars.indexOf(base64[i]);
                const encoded2 = base64chars.indexOf(base64[i + 1]);
                const encoded3 = base64chars.indexOf(base64[i + 2]);
                const encoded4 = base64chars.indexOf(base64[i + 3]);

                bytes[byteIndex++] = (encoded1 << 2) | (encoded2 >> 4);
                if (encoded3 !== -1) bytes[byteIndex++] = ((encoded2 & 15) << 4) | (encoded3 >> 2);
                if (encoded4 !== -1) bytes[byteIndex++] = ((encoded3 & 3) << 6) | encoded4;
            }

            console.log(`[ImageDecoder] ✅ Decoded ${width}x${height} image (${bytes.length} bytes)`);
            return bytes;
        } catch (error) {
            console.error('[ImageDecoder] Decode error:', error);
            throw new Error(`Failed to decode image: ${error}`);
        }
    }

    /**
     * Check if native module is available
     */
    isAvailable(): boolean {
        return !!ImageDecoderNative;
    }
}

export default new ImageDecoderService();
