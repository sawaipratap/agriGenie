/**
 * Weather Screen
 * 
 * Displays current weather data with GPS auto-location and state-city picker
 */

import * as React from 'react';
import {
    View,
    Text,
    SafeAreaView,
    ScrollView,
    TouchableOpacity,
    ActivityIndicator,
    StatusBar,
    Alert,
    Modal,
    FlatList,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { AppIcon } from '../components/Icons';
import WeatherService, { WeatherData } from '../services/WeatherService';
import { weatherStyles as styles } from '../styles/weather.styles';
import { COLORS, GRADIENTS } from '../theme';
import { getStateNames, getCitiesForState } from '../data/indianLocations.data';

interface WeatherScreenProps {
    navigation: any;
}

export default function WeatherScreen({ navigation }: WeatherScreenProps) {
    const [loading, setLoading] = React.useState(true);
    const [weatherData, setWeatherData] = React.useState<WeatherData | null>(null);
    const [error, setError] = React.useState<string | null>(null);
    const [isSearching, setIsSearching] = React.useState(false);

    // State and City selection
    const [selectedState, setSelectedState] = React.useState<string | null>(null);
    const [selectedCity, setSelectedCity] = React.useState<string | null>(null);
    const [showStatePicker, setShowStatePicker] = React.useState(false);
    const [showCityPicker, setShowCityPicker] = React.useState(false);

    const states = getStateNames();
    const cities = selectedState ? getCitiesForState(selectedState) : [];

    // Auto-fetch weather on mount using GPS
    React.useEffect(() => {
        fetchWeatherByGPS();
    }, []);

    /**
     * Fetch weather using GPS location
     */
    const fetchWeatherByGPS = async () => {
        try {
            setLoading(true);
            setError(null);

            const location = await WeatherService.getCurrentLocation();
            const data = await WeatherService.getWeatherByCoordinates(
                location.latitude,
                location.longitude
            );

            setWeatherData(data);
        } catch (err: any) {
            console.error('GPS weather error:', err);
            const errorMessage = err.message || 'Unable to fetch weather. Please try selecting a location manually.';
            setError(errorMessage);
        } finally {
            setLoading(false);
        }
    };

    /**
     * Search weather by selected state and city
     */
    const searchWeatherByLocation = async () => {
        if (!selectedState || !selectedCity) {
            Alert.alert('Select Location', 'Please select both state and city.');
            return;
        }

        try {
            setIsSearching(true);
            setError(null);

            const data = await WeatherService.getWeatherByCityName(selectedCity, selectedState);
            setWeatherData(data);
        } catch (err: any) {
            console.error('Location search error:', err);
            setError(err.message || 'Failed to fetch weather data.');
        } finally {
            setIsSearching(false);
        }
    };

    /**
     * Handle state selection
     */
    const handleStateSelect = (state: string) => {
        setSelectedState(state);
        setSelectedCity(null); // Reset city when state changes
        setShowStatePicker(false);
    };

    /**
     * Handle city selection
     */
    const handleCitySelect = (city: string) => {
        setSelectedCity(city);
        setShowCityPicker(false);
    };

    /**
     * Format timestamp to time string
     */
    const formatTime = (timestamp: number): string => {
        const date = new Date(timestamp * 1000);
        return date.toLocaleTimeString('en-US', {
            hour: '2-digit',
            minute: '2-digit',
        });
    };

    /**
     * Get wind direction from degrees
     */
    const getWindDirection = (degrees: number): string => {
        const directions = ['N', 'NE', 'E', 'SE', 'S', 'SW', 'W', 'NW'];
        const index = Math.round(degrees / 45) % 8;
        return directions[index];
    };

    /**
     * Render picker modal
     */
    const renderPickerModal = (
        visible: boolean,
        onClose: () => void,
        items: string[],
        onSelect: (item: string) => void,
        title: string
    ) => (
        <Modal
            visible={visible}
            transparent
            animationType="slide"
            onRequestClose={onClose}
        >
            <TouchableOpacity
                style={{
                    flex: 1,
                    backgroundColor: 'rgba(0,0,0,0.5)',
                    justifyContent: 'flex-end',
                }}
                activeOpacity={1}
                onPress={onClose}
            >
                <View
                    style={{
                        backgroundColor: COLORS.surface,
                        borderTopLeftRadius: 20,
                        borderTopRightRadius: 20,
                        maxHeight: '60%',
                    }}
                    onStartShouldSetResponder={() => true}
                >
                    <View style={{ padding: 16, borderBottomWidth: 1, borderBottomColor: COLORS.border }}>
                        <Text style={{ fontSize: 18, fontWeight: '600', color: COLORS.textPrimary }}>
                            {title}
                        </Text>
                    </View>
                    <FlatList
                        data={items}
                        keyExtractor={(item) => item}
                        renderItem={({ item }) => (
                            <TouchableOpacity
                                style={{
                                    padding: 16,
                                    borderBottomWidth: 1,
                                    borderBottomColor: COLORS.divider,
                                }}
                                onPress={() => onSelect(item)}
                            >
                                <Text style={{ fontSize: 16, color: COLORS.textPrimary }}>
                                    {item}
                                </Text>
                            </TouchableOpacity>
                        )}
                    />
                </View>
            </TouchableOpacity>
        </Modal>
    );

    /**
     * Render loading state
     */
    const renderLoading = () => (
        <View style={styles.loadingContainer}>
            <View style={styles.loadingCard}>
                <ActivityIndicator size="large" color={COLORS.primary} />
                <Text style={styles.loadingText}>
                    {isSearching ? 'Searching...' : 'Getting your location...'}
                </Text>
            </View>
        </View>
    );

    /**
     * Render error state
     */
    const renderError = () => (
        <View style={styles.loadingContainer}>
            <View style={styles.errorCard}>
                <AppIcon name="warning" size="xl" color={COLORS.error} style={styles.errorIcon} />
                <Text style={styles.errorTitle}>Unable to Load Weather</Text>
                <Text style={styles.errorMessage}>{error}</Text>
                <TouchableOpacity onPress={fetchWeatherByGPS} activeOpacity={0.8}>
                    <LinearGradient
                        colors={GRADIENTS.primary}
                        start={{ x: 0, y: 0 }}
                        end={{ x: 1, y: 0 }}
                        style={styles.retryButton}
                    >
                        <Text style={styles.retryButtonText}>Retry with GPS</Text>
                    </LinearGradient>
                </TouchableOpacity>
            </View>
        </View>
    );

    /**
     * Render weather data
     */
    const renderWeather = () => {
        if (!weatherData) return null;

        return (
            <View style={styles.weatherContainer}>
                {/* Main Weather Card */}
                <View style={styles.mainWeatherCard}>
                    <Text style={styles.locationName}>{weatherData.location}</Text>
                    <Text style={styles.weatherDescription}>{weatherData.description}</Text>

                    <View style={styles.temperatureContainer}>
                        <Text style={styles.temperature}>{weatherData.temperature}</Text>
                        <Text style={styles.temperatureUnit}>°C</Text>
                    </View>

                    <Text style={styles.feelsLike}>
                        Feels like {weatherData.feelsLike}°C
                    </Text>
                </View>

                {/* Weather Details Grid */}
                <View style={styles.detailsGrid}>
                    {/* Humidity */}
                    <View style={styles.detailCard}>
                        <View style={styles.detailHeader}>
                            <AppIcon name="humidity" size="sm" color={COLORS.accent} />
                            <Text style={styles.detailLabel}>Humidity</Text>
                        </View>
                        <Text style={styles.detailValue}>{weatherData.humidity}%</Text>
                    </View>

                    {/* Wind */}
                    <View style={styles.detailCard}>
                        <View style={styles.detailHeader}>
                            <AppIcon name="wind" size="sm" color={COLORS.accent} />
                            <Text style={styles.detailLabel}>Wind</Text>
                        </View>
                        <Text style={styles.detailValue}>
                            {weatherData.windSpeed.toFixed(1)}
                            <Text style={styles.detailUnit}> m/s</Text>
                        </Text>
                        <Text style={styles.detailUnit}>
                            {getWindDirection(weatherData.windDirection)}
                        </Text>
                    </View>

                    {/* Pressure */}
                    <View style={styles.detailCard}>
                        <View style={styles.detailHeader}>
                            <AppIcon name="pressure" size="sm" color={COLORS.accent} />
                            <Text style={styles.detailLabel}>Pressure</Text>
                        </View>
                        <Text style={styles.detailValue}>
                            {weatherData.pressure}
                            <Text style={styles.detailUnit}> hPa</Text>
                        </Text>
                    </View>

                    {/* Visibility */}
                    <View style={styles.detailCard}>
                        <View style={styles.detailHeader}>
                            <AppIcon name="info" size="sm" color={COLORS.accent} />
                            <Text style={styles.detailLabel}>Visibility</Text>
                        </View>
                        <Text style={styles.detailValue}>
                            {(weatherData.visibility / 1000).toFixed(1)}
                            <Text style={styles.detailUnit}> km</Text>
                        </Text>
                    </View>
                </View>

                {/* Sun Times */}
                <View style={styles.sunTimesCard}>
                    <View style={styles.sunTimesRow}>
                        <View style={styles.sunTimeItem}>
                            <AppIcon name="weatherSun" size="lg" color={COLORS.secondary} />
                            <Text style={styles.sunTimeLabel}>Sunrise</Text>
                            <Text style={styles.sunTimeValue}>
                                {formatTime(weatherData.sunrise)}
                            </Text>
                        </View>
                        <View style={styles.sunTimeItem}>
                            <AppIcon name="weather" size="lg" color={COLORS.accent} />
                            <Text style={styles.sunTimeLabel}>Sunset</Text>
                            <Text style={styles.sunTimeValue}>
                                {formatTime(weatherData.sunset)}
                            </Text>
                        </View>
                    </View>
                </View>

                <Text style={styles.lastUpdated}>
                    Last updated: {new Date().toLocaleTimeString()}
                </Text>
            </View>
        );
    };

    return (
        <SafeAreaView style={styles.container}>
            <StatusBar barStyle="dark-content" backgroundColor={COLORS.background} />

            {/* Header */}
            <LinearGradient
                colors={GRADIENTS.header}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                style={styles.header}
            >
                <View style={styles.headerTop}>
                    <TouchableOpacity
                        style={styles.backButton}
                        onPress={() => navigation.goBack()}
                    >
                        <AppIcon name="back" size="md" color={COLORS.textWhite} />
                    </TouchableOpacity>
                    <TouchableOpacity
                        style={styles.backButton}
                        onPress={fetchWeatherByGPS}
                        disabled={loading}
                    >
                        <AppIcon name="location" size="md" color={COLORS.textWhite} />
                    </TouchableOpacity>
                </View>
                <Text style={[styles.headerTitle, { color: COLORS.textWhite }]}>Weather</Text>
            </LinearGradient>

            {/* Location Selection Section */}
            <View style={styles.searchSection}>
                <View style={styles.searchCard}>
                    <Text style={styles.searchLabel}>Select Location</Text>

                    {/* State and City Picker Row */}
                    <View style={styles.pickerRow}>
                        {/* State Picker */}
                        <View style={styles.pickerContainer}>
                            <TouchableOpacity
                                style={styles.pickerButton}
                                onPress={() => setShowStatePicker(true)}
                            >
                                <Text style={selectedState ? styles.pickerButtonText : styles.pickerPlaceholder}>
                                    {selectedState || 'Select State'}
                                </Text>
                            </TouchableOpacity>
                        </View>

                        {/* City Picker */}
                        <View style={styles.pickerContainer}>
                            <TouchableOpacity
                                style={styles.pickerButton}
                                onPress={() => selectedState && setShowCityPicker(true)}
                                disabled={!selectedState}
                            >
                                <Text style={selectedCity ? styles.pickerButtonText : styles.pickerPlaceholder}>
                                    {selectedCity || 'Select City'}
                                </Text>
                            </TouchableOpacity>
                        </View>
                    </View>

                    {/* Search Button */}
                    <TouchableOpacity
                        onPress={searchWeatherByLocation}
                        disabled={isSearching || !selectedState || !selectedCity}
                        activeOpacity={0.8}
                        style={{ marginTop: 12 }}
                    >
                        <LinearGradient
                            colors={GRADIENTS.primary}
                            start={{ x: 0, y: 0 }}
                            end={{ x: 1, y: 0 }}
                            style={styles.searchButton}
                        >
                            {isSearching ? (
                                <ActivityIndicator color={COLORS.textWhite} size="small" />
                            ) : (
                                <Text style={styles.retryButtonText}>Get Weather</Text>
                            )}
                        </LinearGradient>
                    </TouchableOpacity>
                </View>
            </View>

            {/* Picker Modals */}
            {renderPickerModal(
                showStatePicker,
                () => setShowStatePicker(false),
                states,
                handleStateSelect,
                'Select State'
            )}
            {renderPickerModal(
                showCityPicker,
                () => setShowCityPicker(false),
                cities,
                handleCitySelect,
                'Select City'
            )}

            {/* Content */}
            <ScrollView
                style={styles.scrollContainer}
                contentContainerStyle={styles.scrollContent}
                showsVerticalScrollIndicator={false}
            >
                {loading && !weatherData ? renderLoading() :
                    error && !weatherData ? renderError() :
                        renderWeather()}
            </ScrollView>
        </SafeAreaView>
    );
}
