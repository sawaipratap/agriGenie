import { StyleSheet } from 'react-native';
import { COLORS, SHADOWS, TYPOGRAPHY, BORDER_RADIUS } from '../theme';

export const commonStyles = StyleSheet.create({
    // Error and validation styles
    inputError: {
        borderColor: COLORS.error,
        borderWidth: 1.5,
    },
    errorText: {
        ...TYPOGRAPHY.caption,
        color: COLORS.error,
        marginTop: 4,
        marginLeft: 4,
    },
    loginButtonDisabled: {
        opacity: 0.6,
        backgroundColor: COLORS.textTertiary,
    },

    // Container styles
    container: {
        flex: 1,
        backgroundColor: COLORS.background,
    },
    centeredContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: COLORS.background,
    },

    // Glass overlay
    modalOverlay: {
        flex: 1,
        backgroundColor: 'rgba(0, 0, 0, 0.5)',
        justifyContent: 'flex-end',
    },
});

// Re-export theme constants for legacy compatibility
export const colors = {
    primary: COLORS.primary,
    primaryDark: COLORS.primaryDark,
    primaryLight: COLORS.primaryLight,
    lightGreen: COLORS.primaryLight,
    lightBackground: COLORS.background,
    white: COLORS.textWhite,
    darkGray: COLORS.textPrimary,
    mediumGray: COLORS.textSecondary,
    lightGray: COLORS.textTertiary,
    veryLightGray: COLORS.border,
    black: '#000000',
    errorRed: COLORS.error,
    transparent: 'transparent',
};

export const shadows = SHADOWS;
