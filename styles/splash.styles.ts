import { StyleSheet, Dimensions, Platform } from 'react-native';
import { COLORS, SHADOWS, BORDER_RADIUS, TYPOGRAPHY, SPACING, GLASSMORPHISM } from '../theme';

const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get('window');

export const splashStyles = StyleSheet.create({
    // Modern iOS26 Splash Container
    splashContainerNew: {
        flex: 1,
    },

    // Animated Gradient Background
    splashGradientBg: {
        flex: 1,
        justifyContent: 'space-between',
        paddingTop: SCREEN_HEIGHT * 0.15,
        paddingBottom: Platform.OS === 'ios' ? 50 : 40,
        paddingHorizontal: 32,
    },

    // Logo Section with Glass Effect
    splashLogoSection: {
        alignItems: 'center',
    },
    splashIconContainer: {
        width: 120,
        height: 120,
        borderRadius: 60,
        backgroundColor: 'rgba(255, 255, 255, 0.2)',
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 28,
        borderWidth: 2,
        borderColor: 'rgba(255, 255, 255, 0.3)',
        ...SHADOWS.large,
    },
    splashIconLarge: {
        fontSize: 56,
    },
    splashTitleNew: {
        ...TYPOGRAPHY.h1,
        fontSize: 42,
        color: COLORS.textWhite,
        marginBottom: 10,
        textShadowColor: 'rgba(0, 0, 0, 0.2)',
        textShadowOffset: { width: 0, height: 3 },
        textShadowRadius: 6,
    },
    splashTagline: {
        ...TYPOGRAPHY.title,
        color: 'rgba(255, 255, 255, 0.9)',
        textAlign: 'center',
    },

    // Bottom Content
    splashBottomContent: {
        alignItems: 'center',
    },
    splashDescriptionNew: {
        ...TYPOGRAPHY.body,
        color: 'rgba(255, 255, 255, 0.85)',
        textAlign: 'center',
        lineHeight: 24,
        marginBottom: 36,
        paddingHorizontal: 8,
    },

    // Modern Glass Get Started Button
    getStartedButtonNew: {
        flexDirection: 'row',
        backgroundColor: 'rgba(255, 255, 255, 0.2)',
        borderRadius: BORDER_RADIUS.xxl,
        paddingVertical: 18,
        paddingHorizontal: 48,
        alignItems: 'center',
        justifyContent: 'center',
        borderWidth: 1.5,
        borderColor: 'rgba(255, 255, 255, 0.4)',
        marginBottom: 24,
        ...SHADOWS.medium,
    },
    getStartedButtonTextNew: {
        ...TYPOGRAPHY.button,
        fontSize: 18,
        color: COLORS.textWhite,
        marginRight: 10,
    },
    getStartedArrow: {
        fontSize: 20,
        color: COLORS.textWhite,
    },

    // Footer
    splashFooter: {
        ...TYPOGRAPHY.footnote,
        color: 'rgba(255, 255, 255, 0.6)',
        textAlign: 'center',
    },

    // Decorative Elements (optional particle effects)
    particleContainer: {
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
    },
    particle: {
        position: 'absolute',
        width: 8,
        height: 8,
        borderRadius: 4,
        backgroundColor: 'rgba(255, 255, 255, 0.3)',
    },
});
