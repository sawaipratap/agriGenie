/**
 * Weather Service
 * 
 * Handles weather data fetching from OpenWeatherMap API
 * Supports GPS-based location and city name search
 */

import Geolocation from '@react-native-community/geolocation';
import { PermissionsAndroid, Platform } from 'react-native';
import WEATHER_CONFIG from '../config/weather.config';

export interface WeatherData {
    location: string;
    temperature: number;
    feelsLike: number;
    humidity: number;
    pressure: number;
    windSpeed: number;
    windDirection: number;
    description: string;
    icon: string;
    main: string; // e.g., "Clear", "Clouds", "Rain"
    visibility: number;
    sunrise: number;
    sunset: number;
    coordinates: {
        lat: number;
        lon: number;
    };
}

export interface LocationError {
    code: number;
    message: string;
}

class WeatherService {
    /**
     * Request location permission (Android only, iOS handles via Info.plist)
     */
    private async requestLocationPermission(): Promise<boolean> {
        if (Platform.OS === 'android') {
            try {
                const granted = await PermissionsAndroid.request(
                    PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION,
                    {
                        title: 'Location Permission',
                        message: 'AgriGenie needs access to your location to show weather data',
                        buttonNeutral: 'Ask Me Later',
                        buttonNegative: 'Cancel',
                        buttonPositive: 'OK',
                    }
                );
                return granted === PermissionsAndroid.RESULTS.GRANTED;
            } catch (err) {
                console.error('Permission request error:', err);
                return false;
            }
        }
        return true; // iOS permissions handled via Info.plist
    }

    /**
     * Get current GPS location
     */
    async getCurrentLocation(): Promise<{ latitude: number; longitude: number }> {
        const hasPermission = await this.requestLocationPermission();

        if (!hasPermission) {
            throw {
                code: 1,
                message: 'Location permission denied. Please enable location access in settings.',
            } as LocationError;
        }

        return new Promise((resolve, reject) => {
            Geolocation.getCurrentPosition(
                (position) => {
                    resolve({
                        latitude: position.coords.latitude,
                        longitude: position.coords.longitude,
                    });
                },
                (error) => {
                    console.error('Geolocation error:', error);
                    reject({
                        code: error.code,
                        message: this.getLocationErrorMessage(error.code),
                    } as LocationError);
                },
                {
                    enableHighAccuracy: true,
                    timeout: 15000,
                    maximumAge: 10000,
                }
            );
        });
    }

    /**
     * Get user-friendly error message for location errors
     */
    private getLocationErrorMessage(code: number): string {
        switch (code) {
            case 1:
                return 'Location permission denied. Please enable location access.';
            case 2:
                return 'Location unavailable. Please check your GPS settings.';
            case 3:
                return 'Location request timeout. Please try again.';
            default:
                return 'Unable to get your location. Please try manual search.';
        }
    }

    /**
     * Fetch weather data by coordinates
     */
    async getWeatherByCoordinates(lat: number, lon: number): Promise<WeatherData> {
        try {
            const url = `${WEATHER_CONFIG.BASE_URL}?lat=${lat}&lon=${lon}&appid=${WEATHER_CONFIG.API_KEY}&units=${WEATHER_CONFIG.UNITS}`;

            const controller = new AbortController();
            const timeoutId = setTimeout(() => controller.abort(), WEATHER_CONFIG.TIMEOUT);

            const response = await fetch(url, {
                signal: controller.signal,
            });

            clearTimeout(timeoutId);

            if (!response.ok) {
                throw new Error(`Weather API error: ${response.status} ${response.statusText}`);
            }

            const data = await response.json();
            return this.formatWeatherData(data);
        } catch (error: any) {
            console.error('Weather fetch error:', error);
            if (error.name === 'AbortError') {
                throw new Error('Request timeout. Please check your internet connection.');
            }
            throw new Error(error.message || 'Failed to fetch weather data. Please try again.');
        }
    }

    /**
     * Fetch weather data by city and state name (for Indian locations)
     */
    async getWeatherByCityName(city: string, state?: string): Promise<WeatherData> {
        try {
            // Format: "City, State, IN" for accurate Indian location results
            const locationQuery = state
                ? `${city}, ${state}, IN`
                : city;

            const url = `${WEATHER_CONFIG.BASE_URL}?q=${encodeURIComponent(locationQuery)}&appid=${WEATHER_CONFIG.API_KEY}&units=${WEATHER_CONFIG.UNITS}`;

            const controller = new AbortController();
            const timeoutId = setTimeout(() => controller.abort(), WEATHER_CONFIG.TIMEOUT);

            const response = await fetch(url, {
                signal: controller.signal,
            });

            clearTimeout(timeoutId);

            if (response.status === 404) {
                throw new Error(`Location "${locationQuery}" not found. Please check your selection and try again.`);
            }

            if (!response.ok) {
                throw new Error(`Weather API error: ${response.status} ${response.statusText}`);
            }

            const data = await response.json();
            return this.formatWeatherData(data);
        } catch (error: any) {
            console.error('Weather fetch error:', error);
            if (error.name === 'AbortError') {
                throw new Error('Request timeout. Please check your internet connection.');
            }
            throw new Error(error.message || 'Failed to fetch weather data. Please try again.');
        }
    }

    /**
     * Format weather API response to WeatherData
     */
    private formatWeatherData(data: any): WeatherData {
        return {
            location: data.name,
            temperature: Math.round(data.main.temp),
            feelsLike: Math.round(data.main.feels_like),
            humidity: data.main.humidity,
            pressure: data.main.pressure,
            windSpeed: data.wind.speed,
            windDirection: data.wind.deg,
            description: data.weather[0].description,
            icon: data.weather[0].icon,
            main: data.weather[0].main,
            visibility: data.visibility,
            sunrise: data.sys.sunrise,
            sunset: data.sys.sunset,
            coordinates: {
                lat: data.coord.lat,
                lon: data.coord.lon,
            },
        };
    }

    /**
     * Format weather data as natural language for LLM context
     */
    formatWeatherForLLM(data: WeatherData): string {
        const time = new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });

        return `Current weather in ${data.location} (as of ${time}):
- Temperature: ${data.temperature}°C (feels like ${data.feelsLike}°C)
- Conditions: ${data.description}
- Humidity: ${data.humidity}%
- Wind: ${data.windSpeed.toFixed(1)} m/s
- Pressure: ${data.pressure} hPa
- Visibility: ${(data.visibility / 1000).toFixed(1)} km`;
    }

    /**
     * Get weather icon name based on OpenWeatherMap icon code
     */
    getWeatherIconName(iconCode: string): string {
        const iconMap: { [key: string]: string } = {
            '01d': 'weatherSun',      // clear sky day
            '01n': 'weather',          // clear sky night
            '02d': 'weatherSun',       // few clouds day
            '02n': 'weather',          // few clouds night
            '03d': 'weather',          // scattered clouds
            '03n': 'weather',
            '04d': 'weather',          // broken clouds
            '04n': 'weather',
            '09d': 'weather',          // shower rain
            '09n': 'weather',
            '10d': 'weather',          // rain
            '10n': 'weather',
            '11d': 'weather',          // thunderstorm
            '11n': 'weather',
            '13d': 'weather',          // snow
            '13n': 'weather',
            '50d': 'weather',          // mist
            '50n': 'weather',
        };
        return iconMap[iconCode] || 'weather';
    }
}

export default new WeatherService();
