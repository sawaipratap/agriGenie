/**
 * GradientButton - Modern Button with Gradient Background
 * 
 * A reusable button component with gradient, shadow, and press effect
 */

import React from 'react';
import {
    TouchableOpacity,
    Text,
    StyleSheet,
    ViewStyle,
    TextStyle,
    StyleProp,
    ActivityIndicator,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { COLORS, SHADOWS, BORDER_RADIUS, TYPOGRAPHY, GRADIENTS } from '../theme';

interface GradientButtonProps {
    title: string;
    onPress: () => void;
    style?: StyleProp<ViewStyle>;
    textStyle?: StyleProp<TextStyle>;
    gradient?: string[];
    disabled?: boolean;
    loading?: boolean;
    icon?: React.ReactNode;
}

const GradientButton: React.FC<GradientButtonProps> = ({
    title,
    onPress,
    style,
    textStyle,
    gradient = GRADIENTS.primary,
    disabled = false,
    loading = false,
    icon,
}) => {
    return (
        <TouchableOpacity
            onPress={onPress}
            disabled={disabled || loading}
            activeOpacity={0.8}
            style={[styles.container, style, (disabled || loading) && styles.disabled]}
        >
            <LinearGradient
                colors={disabled ? ['#CCCCCC', '#999999'] : gradient}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 0 }}
                style={[styles.gradient, !disabled && SHADOWS.glow]}
            >
                {loading ? (
                    <ActivityIndicator color={COLORS.textWhite} size="small" />
                ) : (
                    <>
                        {icon}
                        <Text style={[styles.text, icon ? styles.textWithIcon : null, textStyle]}>
                            {title}
                        </Text>
                    </>
                )}
            </LinearGradient>
        </TouchableOpacity>
    );
};

const styles = StyleSheet.create({
    container: {
        borderRadius: BORDER_RADIUS.xl,
        overflow: 'visible', // Visible for shadow
    },
    disabled: {
        opacity: 0.8,
    },
    gradient: {
        flexDirection: 'row',
        paddingVertical: 18,
        paddingHorizontal: 28,
        alignItems: 'center',
        justifyContent: 'center',
        borderRadius: BORDER_RADIUS.xl,
    },
    text: {
        ...TYPOGRAPHY.button,
        color: COLORS.textWhite,
        letterSpacing: 0.5,
    },
    textWithIcon: {
        marginLeft: 10,
    },
});

export default GradientButton;
