/**
 * Design System - iOS26 Liquid Glass Theme
 * 
 * Modern glassmorphism-inspired design tokens for premium UI/UX
 */

import { Platform } from 'react-native';

export const COLORS = {
    // Primary Colors - Vibrant agricultural green
    primary: '#10B981',        // Emerald green
    primaryLight: '#6EE7B7',   // Lighter emerald
    primaryDark: '#059669',    // Dark emerald
    primaryGradientStart: '#34D399',
    primaryGradientEnd: '#059669',

    // Secondary Agricultural Colors
    secondary: '#F59E0B',      // Warm amber (harvest)
    secondaryLight: '#FCD34D', // Light amber
    secondaryDark: '#D97706',  // Deep amber

    // Accent Colors - Nature inspired
    accent: '#0EA5E9',         // Sky blue
    accentTeal: '#14B8A6',     // Teal (water)
    accentGold: '#FBBF24',     // Golden (wheat)
    accentOrange: '#FB923C',   // Orange (sunset)
    accentPurple: '#A78BFA',   // Lavender
    accentPink: '#EC4899',     // Pink (flowers)

    // Background Colors
    background: '#F0FDF4',     // Very light green
    backgroundWarm: '#FFFBEB', // Warm cream
    backgroundDark: '#064E3B', // Dark green
    surface: '#FFFFFF',
    surfaceElevated: '#FAFFFE',

    // Glass Colors - More opaque
    glassLight: 'rgba(255, 255, 255, 0.75)',
    glassMedium: 'rgba(255, 255, 255, 0.85)',
    glassStrong: 'rgba(255, 255, 255, 0.95)',
    glassTinted: 'rgba(16, 185, 129, 0.15)',
    glassTintedStrong: 'rgba(16, 185, 129, 0.25)',
    glassDark: 'rgba(6, 78, 59, 0.75)',

    // Text Colors
    textPrimary: '#064E3B',
    textSecondary: '#047857',
    textTertiary: '#6B7280',
    textWhite: '#FFFFFF',
    textOnGlass: 'rgba(255, 255, 255, 0.98)',

    // Status Colors
    success: '#10B981',
    warning: '#F59E0B',
    error: '#EF4444',
    info: '#0EA5E9',

    // Chat Message Colors
    userMessageBg: '#10B981',
    userMessageGradientStart: '#34D399',
    userMessageGradientEnd: '#059669',
    aiMessageBg: 'rgba(255, 255, 255, 0.90)',
    aiMessageBorder: 'rgba(16, 185, 129, 0.3)',

    // Border & Divider
    border: 'rgba(16, 185, 129, 0.25)',
    borderLight: 'rgba(255, 255, 255, 0.4)',
    borderGold: 'rgba(251, 191, 36, 0.3)',
    divider: 'rgba(0, 0, 0, 0.08)',
};

export const GRADIENTS = {
    primary: ['#34D399', '#10B981', '#059669'],      // Green gradient
    secondary: ['#FCD34D', '#F59E0B', '#D97706'],   // Amber gradient
    primarySubtle: ['#6EE7B7', '#34D399'],
    header: ['#10B981', '#059669', '#047857'],       // Rich green
    headerWarm: ['#F59E0B', '#D97706', '#B45309'],  // Warm header
    headerSunrise: ['#FB923C', '#F59E0B', '#10B981'], // Sunrise: orange to green
    accent: ['#14B8A6', '#0EA5E9'],                  // Teal to blue
    sunset: ['#FB923C', '#F59E0B', '#FBBF24'],      // Orange sunset
    gold: ['#FBBF24', '#F59E0B'],                    // Golden
    nature: ['#10B981', '#14B8A6', '#0EA5E9'],      // Nature: green to blue
    glass: ['rgba(255, 255, 255, 0.85)', 'rgba(255, 255, 255, 0.65)'],
    glassTinted: ['rgba(16, 185, 129, 0.25)', 'rgba(16, 185, 129, 0.1)'],
    mesh: ['#34D399', '#14B8A6', '#0EA5E9', '#6EE7B7'], // Vibrant mesh
};

export const TYPOGRAPHY = {
    h1: {
        fontFamily: Platform.OS === 'ios' ? 'SF Pro Display' : 'Roboto',
        fontSize: 34,
        fontWeight: '700' as const,
        lineHeight: 41,
        letterSpacing: -0.5,
    },
    h2: {
        fontFamily: Platform.OS === 'ios' ? 'SF Pro Display' : 'Roboto',
        fontSize: 28,
        fontWeight: '600' as const,
        lineHeight: 34,
        letterSpacing: -0.3,
    },
    h3: {
        fontFamily: Platform.OS === 'ios' ? 'SF Pro Display' : 'Roboto',
        fontSize: 22,
        fontWeight: '600' as const,
        lineHeight: 28,
        letterSpacing: -0.2,
    },
    title: {
        fontFamily: Platform.OS === 'ios' ? 'SF Pro Text' : 'Roboto',
        fontSize: 20,
        fontWeight: '600' as const,
        lineHeight: 25,
        letterSpacing: 0.15,
    },
    body: {
        fontFamily: Platform.OS === 'ios' ? 'SF Pro Text' : 'Roboto',
        fontSize: 17,
        fontWeight: '400' as const,
        lineHeight: 24,
        letterSpacing: -0.2,
    },
    bodyMedium: {
        fontFamily: Platform.OS === 'ios' ? 'SF Pro Text' : 'Roboto',
        fontSize: 17,
        fontWeight: '500' as const,
        lineHeight: 24,
        letterSpacing: -0.2,
    },
    callout: {
        fontFamily: Platform.OS === 'ios' ? 'SF Pro Text' : 'Roboto',
        fontSize: 16,
        fontWeight: '400' as const,
        lineHeight: 22,
        letterSpacing: -0.1,
    },
    subhead: {
        fontFamily: Platform.OS === 'ios' ? 'SF Pro Text' : 'Roboto',
        fontSize: 15,
        fontWeight: '400' as const,
        lineHeight: 20,
        letterSpacing: -0.08,
    },
    footnote: {
        fontFamily: Platform.OS === 'ios' ? 'SF Pro Text' : 'Roboto',
        fontSize: 13,
        fontWeight: '400' as const,
        lineHeight: 18,
        letterSpacing: -0.05,
    },
    caption: {
        fontFamily: Platform.OS === 'ios' ? 'SF Pro Text' : 'Roboto',
        fontSize: 12,
        fontWeight: '400' as const,
        lineHeight: 16,
        letterSpacing: 0,
    },
    captionMedium: {
        fontFamily: Platform.OS === 'ios' ? 'SF Pro Text' : 'Roboto',
        fontSize: 12,
        fontWeight: '500' as const,
        lineHeight: 16,
        letterSpacing: 0.1,
    },
    button: {
        fontFamily: Platform.OS === 'ios' ? 'SF Pro Text' : 'Roboto',
        fontSize: 17,
        fontWeight: '600' as const,
        lineHeight: 22,
        letterSpacing: 0.5,
    },
};

export const SPACING = {
    xs: 4,
    sm: 8,
    md: 16,
    lg: 24,
    xl: 32,
    xxl: 48,
    xxxl: 64,
};

export const BORDER_RADIUS = {
    sm: 8,
    md: 12,
    lg: 16,
    xl: 20,
    xxl: 28,
    pill: 999,
    circle: 9999,
};

export const SHADOWS = {
    none: {
        shadowColor: 'transparent',
        shadowOffset: { width: 0, height: 0 },
        shadowOpacity: 0,
        shadowRadius: 0,
        elevation: 0,
    },
    small: {
        shadowColor: '#00A843',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.08,
        shadowRadius: 8,
        elevation: 2,
    },
    medium: {
        shadowColor: '#00A843',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.12,
        shadowRadius: 16,
        elevation: 4,
    },
    large: {
        shadowColor: '#00A843',
        shadowOffset: { width: 0, height: 8 },
        shadowOpacity: 0.16,
        shadowRadius: 24,
        elevation: 8,
    },
    glow: {
        shadowColor: '#00E676',
        shadowOffset: { width: 0, height: 0 },
        shadowOpacity: 0.4,
        shadowRadius: 20,
        elevation: 6,
    },
    innerLight: {
        // For inner glow effect on glass
        shadowColor: '#FFFFFF',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.5,
        shadowRadius: 0,
        elevation: 0,
    },
};

// iOS26-style Glassmorphism presets - Maximum visibility
export const GLASSMORPHISM = {
    ultraLight: {
        backgroundColor: 'rgba(255, 255, 255, 0.75)',
        borderWidth: 2,
        borderColor: 'rgba(16, 185, 129, 0.35)',
    },
    light: {
        backgroundColor: 'rgba(255, 255, 255, 0.80)',
        borderWidth: 2,
        borderColor: 'rgba(16, 185, 129, 0.40)',
    },
    regular: {
        backgroundColor: 'rgba(255, 255, 255, 0.85)',
        borderWidth: 2.5,
        borderColor: 'rgba(16, 185, 129, 0.45)',
    },
    medium: {
        backgroundColor: 'rgba(255, 255, 255, 0.90)',
        borderWidth: 2.5,
        borderColor: 'rgba(16, 185, 129, 0.50)',
    },
    strong: {
        backgroundColor: 'rgba(255, 255, 255, 0.95)',
        borderWidth: 3,
        borderColor: 'rgba(16, 185, 129, 0.60)',
    },
    dark: {
        backgroundColor: 'rgba(6, 78, 59, 0.85)',
        borderWidth: 2,
        borderColor: 'rgba(52, 211, 153, 0.40)',
    },
    darkStrong: {
        backgroundColor: 'rgba(6, 78, 59, 0.95)',
        borderWidth: 2.5,
        borderColor: 'rgba(52, 211, 153, 0.50)',
    },
};

// Blur configurations for @react-native-community/blur
export const BLUR_CONFIG = {
    ultraLight: {
        blurType: 'light' as const,
        blurAmount: 15,
    },
    light: {
        blurType: 'light' as const,
        blurAmount: 20,
    },
    regular: {
        blurType: 'light' as const,
        blurAmount: 30,
    },
    prominent: {
        blurType: 'xlight' as const,
        blurAmount: 40,
    },
    dark: {
        blurType: 'dark' as const,
        blurAmount: 25,
    },
    chromeMaterial: {
        blurType: 'chromeMaterialLight' as const,
        blurAmount: 20,
    },
};

export const ANIMATION = {
    timing: {
        instant: 100,
        fast: 200,
        normal: 300,
        slow: 500,
        verySlow: 800,
    },
    spring: {
        gentle: {
            tension: 40,
            friction: 7,
        },
        default: {
            tension: 65,
            friction: 11,
        },
        bouncy: {
            tension: 100,
            friction: 8,
        },
        stiff: {
            tension: 200,
            friction: 20,
        },
    },
};

// Icon sizes for Phosphor icons
export const ICON_SIZES = {
    xs: 16,
    sm: 20,
    md: 24,
    lg: 28,
    xl: 32,
    xxl: 40,
    hero: 56,
};

// Export default theme object
export const theme = {
    colors: COLORS,
    gradients: GRADIENTS,
    typography: TYPOGRAPHY,
    spacing: SPACING,
    borderRadius: BORDER_RADIUS,
    shadows: SHADOWS,
    glassmorphism: GLASSMORPHISM,
    blurConfig: BLUR_CONFIG,
    animation: ANIMATION,
    iconSizes: ICON_SIZES,
};

export type Theme = typeof theme;

export default theme;
