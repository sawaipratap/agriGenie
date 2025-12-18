/**
 * Weather Tool Service
 * 
 * Detects weather-related queries and fetches appropriate weather context for LLM
 */

import WeatherService, { WeatherData } from './WeatherService';
import LocationPreferenceService from './LocationPreferenceService';

class WeatherToolService {
    // Keywords that indicate weather-related queries
    private readonly weatherKeywords = [
        'weather', 'temperature', 'rain', 'raining', 'forecast', 'climate',
        'humid', 'humidity', 'wind', 'windy', 'sunny', 'cloudy', 'cold', 'hot',
        'warm', 'cool', 'season', 'monsoon', 'drought', 'frost', 'hail',
        'storm', 'thunderstorm', 'heatwave', 'precipitation', 'snow',
        // Farming-related weather terms
        'water crops', 'watering', 'irrigation', 'harvest', 'harvesting',
        'plant', 'planting', 'sow', 'sowing'
    ];

    /**
     * Check if query needs weather data
     */
    needsWeatherData(query: string): boolean {
        const lowerQuery = query.toLowerCase();
        return this.weatherKeywords.some(keyword => lowerQuery.includes(keyword));
    }

    /**
     * Extract location from query using simple patterns
     * Returns {city, state} or null if no location found
     */
    extractLocation(query: string): { city: string; state: string } | null {
        const lowerQuery = query.toLowerCase();

        // Common patterns: "in Delhi", "at Mumbai", "Delhi weather", "weather in Bangalore"
        const patterns = [
            /(?:in|at)\s+([a-z\s]+?)(?:\s|,|$)/i,  // "in Delhi", "at Mumbai"
            /([a-z\s]+?)\s+weather/i,               // "Delhi weather"
            /weather\s+(?:in|at|of)\s+([a-z\s]+)/i  // "weather in Delhi"
        ];

        for (const pattern of patterns) {
            const match = lowerQuery.match(pattern);
            if (match && match[1]) {
                const locationStr = match[1].trim();

                // Try to match against known Indian cities
                // This is a simple implementation - could be enhanced with fuzzy matching
                return this.matchKnownLocation(locationStr);
            }
        }

        return null;
    }

    /**
     * Match extracted location string against known Indian locations
     */
    private matchKnownLocation(locationStr: string): { city: string; state: string } | null {
        // Import here to avoid circular dependency
        const { INDIAN_STATES_CITIES } = require('../data/indianLocations.data');

        // Normalize location string
        const normalized = locationStr.toLowerCase().trim();

        // Search through all states and cities
        for (const stateData of INDIAN_STATES_CITIES) {
            // Check if it's a state name
            if (stateData.state.toLowerCase() === normalized) {
                // Return capital/major city of that state
                return { city: stateData.cities[0], state: stateData.state };
            }

            // Check if it's a city in this state
            for (const city of stateData.cities) {
                if (city.toLowerCase() === normalized) {
                    return { city, state: stateData.state };
                }
            }
        }

        return null;
    }

    /**
     * Get weather context for LLM
     * Uses location from query, GPS, or last saved location
     */
    async getWeatherContext(query?: string): Promise<string | null> {
        try {
            let weatherData: WeatherData | null = null;

            // Strategy 1: Extract location from query
            if (query) {
                const extractedLocation = this.extractLocation(query);
                if (extractedLocation) {
                    console.log('[WeatherTool] Extracted location from query:', extractedLocation);
                    weatherData = await WeatherService.getWeatherByCityName(
                        extractedLocation.city,
                        extractedLocation.state
                    );
                    // Save for future use
                    await LocationPreferenceService.saveLastLocation(
                        extractedLocation.city,
                        extractedLocation.state
                    );
                }
            }

            // Strategy 2: Try GPS location if no location in query
            if (!weatherData) {
                try {
                    console.log('[WeatherTool] Trying GPS location...');
                    const location = await WeatherService.getCurrentLocation();
                    weatherData = await WeatherService.getWeatherByCoordinates(
                        location.latitude,
                        location.longitude
                    );
                } catch (gpsError) {
                    console.log('[WeatherTool] GPS failed, trying last saved location');
                }
            }

            // Strategy 3: Use last saved location
            if (!weatherData) {
                const lastLocation = await LocationPreferenceService.getLastLocation();
                if (lastLocation) {
                    console.log('[WeatherTool] Using last saved location:', lastLocation);
                    weatherData = await WeatherService.getWeatherByCityName(
                        lastLocation.city,
                        lastLocation.state
                    );
                }
            }

            // Format for LLM if we got data
            if (weatherData) {
                return WeatherService.formatWeatherForLLM(weatherData);
            }

            console.log('[WeatherTool] Could not fetch weather data');
            return null;
        } catch (error) {
            console.error('[WeatherTool] Error fetching weather context:', error);
            return null;
        }
    }

    /**
     * Get weather context with timeout (for parallel fetching)
     * Returns null if fetch takes too long
     */
    async getWeatherContextWithTimeout(query?: string, timeoutMs: number = 3000): Promise<string | null> {
        try {
            const weatherPromise = this.getWeatherContext(query);
            const timeoutPromise = new Promise<null>((resolve) =>
                setTimeout(() => resolve(null), timeoutMs)
            );

            const result = await Promise.race([weatherPromise, timeoutPromise]);
            return result;
        } catch (error) {
            console.error('[WeatherTool] Error in timeout fetch:', error);
            return null;
        }
    }
}

export default new WeatherToolService();
