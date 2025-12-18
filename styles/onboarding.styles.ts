import { StyleSheet, Dimensions, Platform } from 'react-native';
import { COLORS, SHADOWS, BORDER_RADIUS, TYPOGRAPHY, SPACING, GLASSMORPHISM } from '../theme';

const { width: SCREEN_WIDTH } = Dimensions.get('window');
const CARD_WIDTH = (SCREEN_WIDTH - 52) / 2;

export const onboardingStyles = StyleSheet.create({
    // Container with gradient support
    onboardingContainer: {
        flex: 1,
        backgroundColor: COLORS.background,
    },
    onboardingGradient: {
        flex: 1,
    },
    onboardingScroll: {
        flexGrow: 1,
        paddingTop: Platform.OS === 'ios' ? 70 : 50,
        paddingHorizontal: 24,
        paddingBottom: 40,
    },

    // Title
    onboardingTitle: {
        ...TYPOGRAPHY.h1,
        fontSize: 38,
        color: COLORS.textWhite,
        marginBottom: 32,
        textShadowColor: 'rgba(0, 0, 0, 0.15)',
        textShadowOffset: { width: 0, height: 2 },
        textShadowRadius: 4,
    },

    // Glass Language Button
    languageButton: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        backgroundColor: 'rgba(255, 255, 255, 0.15)',
        borderRadius: BORDER_RADIUS.lg,
        paddingHorizontal: 20,
        paddingVertical: 16,
        marginBottom: 40,
        borderWidth: 1,
        borderColor: 'rgba(255, 255, 255, 0.25)',
    },
    languageButtonText: {
        ...TYPOGRAPHY.body,
        color: COLORS.textWhite,
        fontWeight: '500',
    },
    languageButtonArrow: {
        fontSize: 20,
        color: COLORS.textWhite,
    },

    // Expertise Section
    expertiseTitle: {
        ...TYPOGRAPHY.h2,
        color: COLORS.textWhite,
        marginBottom: 20,
    },

    // Glass Expertise Cards Grid
    expertiseGrid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        justifyContent: 'space-between',
        marginBottom: 40,
    },
    expertiseCard: {
        width: CARD_WIDTH,
        backgroundColor: 'rgba(255, 255, 255, 0.12)',
        borderRadius: BORDER_RADIUS.xl,
        padding: 20,
        marginBottom: 16,
        borderWidth: 1,
        borderColor: 'rgba(255, 255, 255, 0.2)',
        ...SHADOWS.small,
    },
    expertiseIconContainer: {
        width: 52,
        height: 52,
        borderRadius: 26,
        backgroundColor: 'rgba(255, 255, 255, 0.15)',
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 14,
    },
    expertiseIcon: {
        fontSize: 28,
    },
    expertiseCardTitle: {
        ...TYPOGRAPHY.subhead,
        fontWeight: '600',
        color: COLORS.textWhite,
        marginBottom: 8,
    },
    expertiseCardDescription: {
        ...TYPOGRAPHY.caption,
        color: 'rgba(255, 255, 255, 0.8)',
        lineHeight: 18,
    },

    // Get Started Button
    onboardingGetStartedButton: {
        borderRadius: BORDER_RADIUS.xxl,
        paddingVertical: 18,
        alignItems: 'center',
        ...SHADOWS.glow,
    },
    onboardingGetStartedButtonText: {
        ...TYPOGRAPHY.button,
        fontSize: 17,
        color: COLORS.textWhite,
        letterSpacing: 1,
    },
});
