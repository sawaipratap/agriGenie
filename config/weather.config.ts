/**
 * Weather API Configuration
 * 
 * OpenWeatherMap API settings
 */

export const WEATHER_CONFIG = {
    API_KEY: '46430c589a3bc35c9f00703f171f60c6',
    BASE_URL: 'https://api.openweathermap.org/data/2.5/weather',
    GEOCODING_URL: 'https://api.openweathermap.org/geo/1.0/direct',
    UNITS: 'metric', // celsius, m/s for wind
    TIMEOUT: 10000, // 10 seconds
};

export default WEATHER_CONFIG;
