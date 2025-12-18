import * as React from 'react';
import { SafeAreaView, StatusBar, View, Text, TouchableOpacity } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { AppIcon } from '../components/Icons';
import { splashStyles as styles } from '../styles/splash.styles';
import { COLORS, GRADIENTS } from '../theme';

interface SplashScreenProps {
    navigation: any;
}

export default function SplashScreen({ navigation }: SplashScreenProps) {
    return (
        <SafeAreaView style={styles.splashContainerNew}>
            <StatusBar barStyle="light-content" backgroundColor={COLORS.primary} />

            {/* Gradient Background */}
            <LinearGradient
                colors={GRADIENTS.header}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                style={styles.splashGradientBg}
            >
                {/* Logo Section */}
                <View style={styles.splashLogoSection}>
                    <View style={styles.splashIconContainer}>
                        <AppIcon name="plant" size="hero" color={COLORS.textWhite} />
                    </View>
                    <Text style={styles.splashTitleNew}>Agri-GENIE</Text>
                    <Text style={styles.splashTagline}>AI-Powered Farming Assistant</Text>
                </View>

                {/* Bottom Content */}
                <View style={styles.splashBottomContent}>
                    <Text style={styles.splashDescriptionNew}>
                        Smart farming at your fingertips. Get expert advice on crops, weather, pests, and market prices powered by AI.
                    </Text>

                    <TouchableOpacity
                        style={styles.getStartedButtonNew}
                        onPress={() => navigation.navigate('Login')}
                        activeOpacity={0.9}
                    >
                        <Text style={styles.getStartedButtonTextNew}>Get Started</Text>
                        <AppIcon name="arrowRight" size="sm" color={COLORS.textWhite} />
                    </TouchableOpacity>

                    <Text style={styles.splashFooter}>Empowering farmers with technology</Text>
                </View>
            </LinearGradient>
        </SafeAreaView>
    );
}
