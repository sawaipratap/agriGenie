/**
 * Location Preference Service
 * 
 * Manages user's preferred/last used location for weather queries
 */

import AsyncStorage from '@react-native-async-storage/async-storage';

const LOCATION_KEY = '@agrigenie_last_location';

export interface SavedLocation {
    city: string;
    state: string;
    timestamp: number;
}

class LocationPreferenceService {
    /**
     * Save user's last used location
     */
    async saveLastLocation(city: string, state: string): Promise<void> {
        try {
            const location: SavedLocation = {
                city,
                state,
                timestamp: Date.now(),
            };
            await AsyncStorage.setItem(LOCATION_KEY, JSON.stringify(location));
            console.log('[LocationPref] Saved location:', city, state);
        } catch (error) {
            console.error('[LocationPref] Failed to save location:', error);
        }
    }

    /**
     * Get user's last used location
     */
    async getLastLocation(): Promise<SavedLocation | null> {
        try {
            const data = await AsyncStorage.getItem(LOCATION_KEY);
            if (data) {
                const location: SavedLocation = JSON.parse(data);
                console.log('[LocationPref] Retrieved location:', location.city, location.state);
                return location;
            }
            return null;
        } catch (error) {
            console.error('[LocationPref] Failed to get location:', error);
            return null;
        }
    }

    /**
     * Clear saved location
     */
    async clearLocation(): Promise<void> {
        try {
            await AsyncStorage.removeItem(LOCATION_KEY);
            console.log('[LocationPref] Cleared saved location');
        } catch (error) {
            console.error('[LocationPref] Failed to clear location:', error);
        }
    }
}

export default new LocationPreferenceService();
