package com.agrigenie

import android.graphics.Bitmap
import android.graphics.BitmapFactory
import android.net.Uri
import com.facebook.react.bridge.*
import java.io.File
import java.io.FileInputStream

class ImageDecoderModule(reactContext: ReactApplicationContext) : ReactContextBaseJavaModule(reactContext) {

    override fun getName(): String {
        return "ImageDecoder"
    }

    /**
     * Decode an image from URI to raw RGBA pixel data
     * @param uriString - file:// URI or path to image
     * @param targetWidth - desired output width
     * @param targetHeight - desired output height
     * @param promise - Promise to return pixel data
     */
    @ReactMethod
    fun decodeImage(uriString: String, targetWidth: Int, targetHeight: Int, promise: Promise) {
        try {
            // Parse URI and open input stream
            val uri = if (uriString.startsWith("file://")) {
                Uri.parse(uriString)
            } else {
                Uri.fromFile(File(uriString))
            }

            val inputStream = when {
                uri.scheme == "file" -> FileInputStream(File(uri.path!!))
                uri.scheme == "content" -> reactApplicationContext.contentResolver.openInputStream(uri)
                else -> FileInputStream(File(uriString))
            }

            // Decode bitmap
            val options = BitmapFactory.Options().apply {
                inPreferredConfig = Bitmap.Config.ARGB_8888
            }
            val bitmap = BitmapFactory.decodeStream(inputStream, null, options)
            inputStream?.close()

            if (bitmap == null) {
                promise.reject("DECODE_ERROR", "Failed to decode image")
                return
            }

            // Resize to target dimensions
            val resizedBitmap = Bitmap.createScaledBitmap(bitmap, targetWidth, targetHeight, true)
            
            // Extract pixel data
            val pixels = IntArray(targetWidth * targetHeight)
            resizedBitmap.getPixels(pixels, 0, targetWidth, 0, 0, targetWidth, targetHeight)

            // Convert to RGBA byte array
            val pixelData = WritableNativeArray()
            for (pixel in pixels) {
                val r = (pixel shr 16) and 0xFF
                val g = (pixel shr 8) and 0xFF
                val b = pixel and 0xFF
                val a = (pixel shr 24) and 0xFF
                
                pixelData.pushInt(r)
                pixelData.pushInt(g)
                pixelData.pushInt(b)
                pixelData.pushInt(a)
            }

            // Create result map
            val result = WritableNativeMap().apply {
                putInt("width", targetWidth)
                putInt("height", targetHeight)
                putArray("data", pixelData)
            }

            // Clean up
            if (resizedBitmap != bitmap) {
                bitmap.recycle()
            }
            resizedBitmap.recycle()

            promise.resolve(result)
        } catch (e: Exception) {
            promise.reject("DECODE_ERROR", "Failed to decode image: ${e.message}", e)
        }
    }

    /**
     * Decode image and return as Uint8Array-compatible format
     * More efficient for direct use with ONNX
     */
    @ReactMethod
    fun decodeToUint8Array(uriString: String, targetWidth: Int, targetHeight: Int, promise: Promise) {
        try {
            // Parse URI and open input stream
            val uri = if (uriString.startsWith("file://")) {
                Uri.parse(uriString)
            } else {
                Uri.fromFile(File(uriString))
            }

            val inputStream = when {
                uri.scheme == "file" -> FileInputStream(File(uri.path!!))
                uri.scheme == "content" -> reactApplicationContext.contentResolver.openInputStream(uri)
                else -> FileInputStream(File(uriString))
            }

            // Decode bitmap
            val options = BitmapFactory.Options().apply {
                inPreferredConfig = Bitmap.Config.ARGB_8888
            }
            val bitmap = BitmapFactory.decodeStream(inputStream, null, options)
            inputStream?.close()

            if (bitmap == null) {
                promise.reject("DECODE_ERROR", "Failed to decode image")
                return
            }

            // Resize to target dimensions
            val resizedBitmap = Bitmap.createScaledBitmap(bitmap, targetWidth, targetHeight, true)
            
            // Extract pixel data as bytes
            val pixels = IntArray(targetWidth * targetHeight)
            resizedBitmap.getPixels(pixels, 0, targetWidth, 0, 0, targetWidth, targetHeight)

            // Convert to byte array (RGBA)
            val byteArray = ByteArray(targetWidth * targetHeight * 4)
            var idx = 0
            for (pixel in pixels) {
                byteArray[idx++] = ((pixel shr 16) and 0xFF).toByte() // R
                byteArray[idx++] = ((pixel shr 8) and 0xFF).toByte()  // G
                byteArray[idx++] = (pixel and 0xFF).toByte()          // B
                byteArray[idx++] = ((pixel shr 24) and 0xFF).toByte() // A
            }

            // Convert to base64 for transfer
            val base64String = android.util.Base64.encodeToString(byteArray, android.util.Base64.NO_WRAP)

            // Create result
            val result = WritableNativeMap().apply {
                putInt("width", targetWidth)
                putInt("height", targetHeight)
                putString("data", base64String)
            }

            // Clean up
            if (resizedBitmap != bitmap) {
                bitmap.recycle()
            }
            resizedBitmap.recycle()

            promise.resolve(result)
        } catch (e: Exception) {
            promise.reject("DECODE_ERROR", "Failed to decode image: ${e.message}", e)
        }
    }
}
