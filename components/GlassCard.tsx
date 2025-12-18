/**
 * GlassCard - iOS26 Liquid Glass Card Component
 * 
 * Enhanced glassmorphism with visible effects on both iOS and Android
 */

import React from 'react';
import { View, StyleSheet, ViewStyle, StyleProp, Platform } from 'react-native';
import { BlurView } from '@react-native-community/blur';
import LinearGradient from 'react-native-linear-gradient';
import { COLORS, SHADOWS, BORDER_RADIUS, GLASSMORPHISM, BLUR_CONFIG } from '../theme';

interface GlassCardProps {
    children: React.ReactNode;
    style?: StyleProp<ViewStyle>;
    variant?: 'ultraLight' | 'light' | 'regular' | 'medium' | 'strong' | 'dark' | 'darkStrong';
    blur?: 'ultraLight' | 'light' | 'regular' | 'prominent' | 'dark' | 'chromeMaterial';
    shadow?: 'none' | 'small' | 'medium' | 'large' | 'glow';
    borderRadius?: keyof typeof BORDER_RADIUS;
    noPadding?: boolean;
}

const GlassCard: React.FC<GlassCardProps> = ({
    children,
    style,
    variant = 'regular',
    blur = 'regular',
    shadow = 'medium',
    borderRadius = 'xl',
    noPadding = false,
}) => {
    const glassStyle = GLASSMORPHISM[variant];
    const blurConfig = BLUR_CONFIG[blur];
    const radius = BORDER_RADIUS[borderRadius];

    // Try blur on both platforms
    const isBlurSupported = Platform.OS === 'ios';

    if (isBlurSupported) {
        return (
            <View
                style={[
                    styles.container,
                    SHADOWS[shadow],
                    { borderRadius: radius },
                    !noPadding && styles.padding,
                    style,
                ]}
            >
                <BlurView
                    style={[
                        StyleSheet.absoluteFill,
                        { borderRadius: radius, overflow: 'hidden' },
                    ]}
                    blurType={blurConfig.blurType}
                    blurAmount={blurConfig.blurAmount}
                    reducedTransparencyFallbackColor={COLORS.surface}
                />
                <View
                    style={[
                        StyleSheet.absoluteFill,
                        {
                            backgroundColor: glassStyle.backgroundColor,
                            borderRadius: radius,
                            borderWidth: glassStyle.borderWidth * 2,
                            borderColor: glassStyle.borderColor,
                        },
                    ]}
                />
                <View style={styles.content}>{children}</View>
            </View>
        );
    }

    // Enhanced Android fallback with gradient background
    const isDark = variant.includes('dark');

    return (
        <View
            style={[
                styles.container,
                SHADOWS[shadow],
                { borderRadius: radius },
                !noPadding && styles.padding,
                style,
            ]}
        >
            {/* Gradient background layer for depth */}
            <LinearGradient
                colors={
                    isDark
                        ? ['rgba(15, 45, 25, 0.95)', 'rgba(10, 31, 18, 0.98)']
                        : ['rgba(255, 255, 255, 0.95)', 'rgba(245, 255, 250, 0.98)']
                }
                style={[StyleSheet.absoluteFill, { borderRadius: radius }]}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
            />

            {/* Glass overlay layer */}
            <View
                style={[
                    StyleSheet.absoluteFill,
                    {
                        backgroundColor: glassStyle.backgroundColor,
                        borderRadius: radius,
                        borderWidth: glassStyle.borderWidth * 2.5,
                        borderColor: glassStyle.borderColor,
                    },
                ]}
            />

            {/* Subtle inner glow */}
            <View
                style={[
                    StyleSheet.absoluteFill,
                    {
                        borderRadius: radius,
                        borderWidth: 1,
                        borderColor: isDark
                            ? 'rgba(255, 255, 255, 0.15)'
                            : 'rgba(0, 200, 83, 0.2)',
                    },
                ]}
            />

            <View style={styles.content}>{children}</View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        overflow: 'hidden',
    },
    content: {
        zIndex: 1,
    },
    padding: {
        padding: 16,
    },
});

export default GlassCard;
