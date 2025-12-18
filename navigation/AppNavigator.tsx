import * as React from 'react';
import { View, Text, ActivityIndicator } from 'react-native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { useAuth } from '../contexts/AuthContext';
import { RootStackParamList } from './types';

// Import screens
import SplashScreen from '../screens/SplashScreen';
import LoginScreen from '../screens/auth/LoginScreen';
import SignUpScreen from '../screens/auth/SignUpScreen';
import ModelCheckScreen from '../screens/ModelCheckScreen';
import HomeScreen from '../screens/HomeScreen';
import ChatScreen from '../screens/ChatScreen';
import DiseaseDetectionScreen from '../screens/DiseaseDetectionScreen';
import WeatherScreen from '../screens/WeatherScreen';

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function AppNavigator() {
    const { user, loading } = useAuth();

    // 🔧 TESTING MODE: Bypass authentication
    const BYPASS_AUTH = true; // Set to false to re-enable authentication

    if (loading && !BYPASS_AUTH) {
        // Show loading screen while checking auth state
        return (
            <View style={{ flex: 1, backgroundColor: '#2E7D32', justifyContent: 'center', alignItems: 'center' }}>
                <Text style={{ fontSize: 64, marginBottom: 20 }}>🌾</Text>
                <Text style={{ fontSize: 32, fontWeight: 'bold', color: '#fff', marginBottom: 10 }}>Agri-GENIE</Text>
                <ActivityIndicator color="#fff" size="large" style={{ marginTop: 20 }} />
            </View>
        );
    }

    return (
        <Stack.Navigator
            initialRouteName={BYPASS_AUTH ? 'ModelCheck' : (user ? 'ModelCheck' : 'Splash')}
            screenOptions={{ headerShown: false }}
        >
            {!user && !BYPASS_AUTH ? (
                // Auth Stack - for non-authenticated users
                <>
                    <Stack.Screen name="Splash" component={SplashScreen} />
                    <Stack.Screen name="Login" component={LoginScreen} />
                    <Stack.Screen name="SignUp" component={SignUpScreen} />
                </>
            ) : (
                // App Stack - for authenticated users (or testing mode)
                <>
                    <Stack.Screen name="ModelCheck" component={ModelCheckScreen} />
                    <Stack.Screen name="Home" component={HomeScreen} />
                    <Stack.Screen name="Chat" component={ChatScreen} />
                    <Stack.Screen name="DiseaseDetection" component={DiseaseDetectionScreen} />
                    <Stack.Screen name="Weather" component={WeatherScreen} />
                </>
            )}
        </Stack.Navigator>
    );
}
