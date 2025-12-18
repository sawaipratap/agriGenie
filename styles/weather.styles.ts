/**
 * Weather Screen Styles
 * 
 * Glassmorphic design for weather feature
 */

import { StyleSheet, Dimensions } from 'react-native';
import { COLORS, GRADIENTS, SPACING, BORDER_RADIUS, SHADOWS, TYPOGRAPHY, GLASSMORPHISM } from '../theme';

const { width } = Dimensions.get('window');

export const weatherStyles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: COLORS.background,
    },
    header: {
        paddingTop: SPACING.xl,
        paddingHorizontal: SPACING.lg,
        paddingBottom: SPACING.lg,
    },
    headerTop: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        marginBottom: SPACING.md,
    },
    backButton: {
        width: 40,
        height: 40,
        borderRadius: BORDER_RADIUS.md,
        alignItems: 'center',
        justifyContent: 'center',
        ...GLASSMORPHISM.light,
    },
    headerTitle: {
        ...TYPOGRAPHY.h2,
        color: COLORS.textPrimary,
        marginTop: SPACING.sm,
    },
    scrollContainer: {
        flex: 1,
    },
    scrollContent: {
        padding: SPACING.lg,
        paddingTop: SPACING.md,
    },

    // Search Section
    searchSection: {
        marginBottom: SPACING.lg,
    },
    searchCard: {
        ...GLASSMORPHISM.regular,
        borderRadius: BORDER_RADIUS.xl,
        padding: SPACING.md,
        ...SHADOWS.small,
    },
    searchLabel: {
        ...TYPOGRAPHY.subhead,
        color: COLORS.textSecondary,
        marginBottom: SPACING.sm,
    },
    searchInputContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: SPACING.sm,
    },
    pickerRow: {
        flexDirection: 'row',
        gap: SPACING.sm,
    },
    pickerContainer: {
        flex: 1,
    },
    pickerButton: {
        ...TYPOGRAPHY.body,
        color: COLORS.textPrimary,
        backgroundColor: COLORS.surface,
        borderRadius: BORDER_RADIUS.md,
        paddingHorizontal: SPACING.md,
        paddingVertical: SPACING.md,
        borderWidth: 1.5,
        borderColor: COLORS.border,
        minHeight: 44,
    },
    pickerButtonText: {
        ...TYPOGRAPHY.body,
        color: COLORS.textPrimary,
    },
    pickerPlaceholder: {
        ...TYPOGRAPHY.body,
        color: COLORS.textTertiary,
    },
    searchInput: {
        flex: 1,
        ...TYPOGRAPHY.body,
        color: COLORS.textPrimary,
        backgroundColor: COLORS.surface,
        borderRadius: BORDER_RADIUS.md,
        paddingHorizontal: SPACING.md,
        paddingVertical: SPACING.sm,
        borderWidth: 1.5,
        borderColor: COLORS.border,
    },
    searchButton: {
        width: 44,
        height: 44,
        borderRadius: BORDER_RADIUS.md,
        alignItems: 'center',
        justifyContent: 'center',
        overflow: 'hidden',
    },
    autoLocationButton: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        gap: SPACING.sm,
        marginTop: SPACING.sm,
        paddingVertical: SPACING.sm,
        paddingHorizontal: SPACING.md,
        borderRadius: BORDER_RADIUS.md,
        ...GLASSMORPHISM.ultraLight,
    },
    autoLocationText: {
        ...TYPOGRAPHY.subhead,
        color: COLORS.primary,
        fontWeight: '600',
    },

    // Loading State
    loadingContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        padding: SPACING.xl,
    },
    loadingCard: {
        ...GLASSMORPHISM.regular,
        borderRadius: BORDER_RADIUS.xl,
        padding: SPACING.xxl,
        alignItems: 'center',
        ...SHADOWS.medium,
        minWidth: width * 0.7,
    },
    loadingText: {
        ...TYPOGRAPHY.body,
        color: COLORS.textSecondary,
        marginTop: SPACING.md,
        textAlign: 'center',
    },

    // Error State
    errorCard: {
        ...GLASSMORPHISM.regular,
        borderRadius: BORDER_RADIUS.xl,
        padding: SPACING.xl,
        alignItems: 'center',
        ...SHADOWS.small,
        borderColor: COLORS.error,
        borderWidth: 2,
    },
    errorIcon: {
        marginBottom: SPACING.md,
    },
    errorTitle: {
        ...TYPOGRAPHY.title,
        color: COLORS.error,
        marginBottom: SPACING.sm,
        textAlign: 'center',
    },
    errorMessage: {
        ...TYPOGRAPHY.callout,
        color: COLORS.textSecondary,
        textAlign: 'center',
        marginBottom: SPACING.lg,
    },
    retryButton: {
        paddingVertical: SPACING.sm,
        paddingHorizontal: SPACING.xl,
        borderRadius: BORDER_RADIUS.md,
        overflow: 'hidden',
    },
    retryButtonText: {
        ...TYPOGRAPHY.button,
        color: COLORS.textWhite,
    },

    // Weather Data Display
    weatherContainer: {
        gap: SPACING.md,
    },

    // Main Weather Card
    mainWeatherCard: {
        ...GLASSMORPHISM.medium,
        borderRadius: BORDER_RADIUS.xxl,
        padding: SPACING.xl,
        ...SHADOWS.medium,
        alignItems: 'center',
    },
    locationName: {
        ...TYPOGRAPHY.h3,
        color: COLORS.textPrimary,
        marginBottom: SPACING.xs,
    },
    weatherDescription: {
        ...TYPOGRAPHY.callout,
        color: COLORS.textSecondary,
        textTransform: 'capitalize',
        marginBottom: SPACING.lg,
    },
    temperatureContainer: {
        flexDirection: 'row',
        alignItems: 'flex-start',
        marginBottom: SPACING.md,
    },
    temperature: {
        ...TYPOGRAPHY.h1,
        fontSize: 72,
        fontWeight: '700',
        color: COLORS.primary,
        lineHeight: 80,
    },
    temperatureUnit: {
        ...TYPOGRAPHY.h2,
        color: COLORS.textSecondary,
        marginTop: SPACING.md,
    },
    feelsLike: {
        ...TYPOGRAPHY.subhead,
        color: COLORS.textTertiary,
    },

    // Weather Details Grid
    detailsGrid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: SPACING.md,
    },
    detailCard: {
        ...GLASSMORPHISM.regular,
        borderRadius: BORDER_RADIUS.lg,
        padding: SPACING.md,
        flex: 1,
        minWidth: (width - SPACING.lg * 3) / 2,
        ...SHADOWS.small,
    },
    detailHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: SPACING.sm,
        marginBottom: SPACING.sm,
    },
    detailLabel: {
        ...TYPOGRAPHY.footnote,
        color: COLORS.textTertiary,
        textTransform: 'uppercase',
        letterSpacing: 0.5,
    },
    detailValue: {
        ...TYPOGRAPHY.h3,
        color: COLORS.textPrimary,
    },
    detailUnit: {
        ...TYPOGRAPHY.callout,
        color: COLORS.textSecondary,
    },

    // Sun Times Card
    sunTimesCard: {
        ...GLASSMORPHISM.regular,
        borderRadius: BORDER_RADIUS.xl,
        padding: SPACING.lg,
        ...SHADOWS.small,
    },
    sunTimesRow: {
        flexDirection: 'row',
        justifyContent: 'space-around',
    },
    sunTimeItem: {
        alignItems: 'center',
        gap: SPACING.sm,
    },
    sunTimeLabel: {
        ...TYPOGRAPHY.footnote,
        color: COLORS.textTertiary,
        textTransform: 'uppercase',
        letterSpacing: 0.5,
    },
    sunTimeValue: {
        ...TYPOGRAPHY.title,
        color: COLORS.textPrimary,
    },

    // Last Updated
    lastUpdated: {
        ...TYPOGRAPHY.caption,
        color: COLORS.textTertiary,
        textAlign: 'center',
        marginTop: SPACING.md,
    },
});

export default weatherStyles;
