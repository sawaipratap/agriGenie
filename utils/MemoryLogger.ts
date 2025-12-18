/**
 * Memory logging utility for debugging model loading issues
 */
import DeviceInfo from 'react-native-device-info';

export class MemoryLogger {
    /**
     * Log current memory usage
     */
    static async logMemory(label: string): Promise<void> {
        try {
            // Get total and free RAM
            const totalMemory = await DeviceInfo.getTotalMemory();
            const usedMemory = await DeviceInfo.getUsedMemory();
            const freeMemory = totalMemory - usedMemory;

            const totalMB = (totalMemory / (1024 * 1024)).toFixed(0);
            const usedMB = (usedMemory / (1024 * 1024)).toFixed(0);
            const freeMB = (freeMemory / (1024 * 1024)).toFixed(0);
            const usagePercent = ((usedMemory / totalMemory) * 100).toFixed(1);

            console.log(`[Memory] ${label}:`);
            console.log(`  Total: ${totalMB}MB | Used: ${usedMB}MB | Free: ${freeMB}MB | Usage: ${usagePercent}%`);

            // Warn if memory is critically low
            if (freeMemory < 500 * 1024 * 1024) { // Less than 500MB free
                console.warn(`[Memory] ⚠️ Low memory warning! Only ${freeMB}MB free`);
            }
        } catch (error) {
            console.error('[Memory] Failed to get memory info:', error);
        }
    }

    /**
     * Get memory info as object
     */
    static async getMemoryInfo(): Promise<{
        total: number;
        used: number;
        free: number;
        usagePercent: number;
    }> {
        const totalMemory = await DeviceInfo.getTotalMemory();
        const usedMemory = await DeviceInfo.getUsedMemory();
        const freeMemory = totalMemory - usedMemory;

        return {
            total: totalMemory,
            used: usedMemory,
            free: freeMemory,
            usagePercent: (usedMemory / totalMemory) * 100,
        };
    }
}
