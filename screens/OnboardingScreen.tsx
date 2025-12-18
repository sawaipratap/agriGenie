import * as React from 'react';
import { SafeAreaView, StatusBar, ScrollView, Text, TouchableOpacity, View } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { AppIcon } from '../components/Icons';
import { onboardingStyles as styles } from '../styles/onboarding.styles';
import { COLORS, GRADIENTS } from '../theme';

interface OnboardingScreenProps {
    navigation: any;
}

const expertiseCards = [
    {
        id: 1,
        title: 'Crop Advisor',
        icon: 'search' as const,
        description: 'Get expert tips on sowing, irrigation, and fertilizers for your crops.',
    },
    {
        id: 2,
        title: 'Weather Info',
        icon: 'weatherSun' as const,
        description: 'Stay updated on local forecasts to plan farming activities smartly.',
    },
    {
        id: 3,
        title: 'Pest & Disease Detector',
        icon: 'camera' as const,
        description: 'Identify crop issues from symptoms or leaf images and get treatment advice.',
    },
    {
        id: 4,
        title: 'Market Trends',
        icon: 'trend' as const,
        description: 'Track the latest crop prices and selling opportunities nearby.',
    },
];

export default function OnboardingScreen({ navigation }: OnboardingScreenProps) {
    return (
        <SafeAreaView style={styles.onboardingContainer}>
            <StatusBar barStyle="light-content" />
            <LinearGradient
                colors={GRADIENTS.header}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                style={styles.onboardingGradient}
            >
                <ScrollView contentContainerStyle={styles.onboardingScroll}>
                    <Text style={styles.onboardingTitle}>Agri-GENIE.</Text>

                    <TouchableOpacity style={styles.languageButton}>
                        <Text style={styles.languageButtonText}>Select Language</Text>
                        <AppIcon name="arrowRight" size="sm" color={COLORS.textWhite} />
                    </TouchableOpacity>

                    <Text style={styles.expertiseTitle}>Our Expertise</Text>

                    <View style={styles.expertiseGrid}>
                        {expertiseCards.map((card) => (
                            <View key={card.id} style={styles.expertiseCard}>
                                <View style={styles.expertiseIconContainer}>
                                    <AppIcon name={card.icon} size="lg" color={COLORS.textWhite} />
                                </View>
                                <Text style={styles.expertiseCardTitle}>{card.title}</Text>
                                <Text style={styles.expertiseCardDescription}>{card.description}</Text>
                            </View>
                        ))}
                    </View>

                    <TouchableOpacity
                        onPress={() => navigation.navigate('Login')}
                    >
                        <LinearGradient
                            colors={['rgba(255,255,255,0.3)', 'rgba(255,255,255,0.1)']}
                            start={{ x: 0, y: 0 }}
                            end={{ x: 1, y: 0 }}
                            style={styles.onboardingGetStartedButton}
                        >
                            <Text style={styles.onboardingGetStartedButtonText}>GET STARTED</Text>
                        </LinearGradient>
                    </TouchableOpacity>
                </ScrollView>
            </LinearGradient>
        </SafeAreaView>
    );
}
