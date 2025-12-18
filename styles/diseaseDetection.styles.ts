import { StyleSheet, Platform } from 'react-native';
import { COLORS, SHADOWS, BORDER_RADIUS, TYPOGRAPHY, SPACING, GLASSMORPHISM } from '../theme';

export const diseaseDetectionStyles = StyleSheet.create({
    // Container
    container: {
        flex: 1,
        backgroundColor: COLORS.background,
    },

    // Glass Header
    header: {
        paddingTop: Platform.OS === 'ios' ? 10 : 20,
        paddingBottom: 24,
        paddingHorizontal: 20,
        borderBottomLeftRadius: BORDER_RADIUS.xxl,
        borderBottomRightRadius: BORDER_RADIUS.xxl,
        ...SHADOWS.large,
    },
    headerTop: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 12,
    },
    backButton: {
        width: 44,
        height: 44,
        borderRadius: 22,
        backgroundColor: 'rgba(255, 255, 255, 0.2)',
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 16,
    },
    headerTitle: {
        ...TYPOGRAPHY.h2,
        color: COLORS.textWhite,
        flex: 1,
    },
    headerSubtitle: {
        ...TYPOGRAPHY.subhead,
        color: 'rgba(255, 255, 255, 0.85)',
        paddingLeft: 60,
    },

    // Content
    content: {
        flex: 1,
        padding: 20,
    },

    // Glass Image Card
    imageCard: {
        backgroundColor: COLORS.surface,
        borderRadius: BORDER_RADIUS.xl,
        height: 280,
        marginBottom: 24,
        overflow: 'hidden',
        borderWidth: 1,
        borderColor: COLORS.border,
        ...SHADOWS.medium,
    },
    previewImage: {
        width: '100%',
        height: '100%',
    },
    imagePlaceholder: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: 'rgba(0, 200, 83, 0.05)',
    },
    placeholderIconContainer: {
        width: 80,
        height: 80,
        borderRadius: 40,
        backgroundColor: 'rgba(0, 200, 83, 0.1)',
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 16,
    },
    placeholderIcon: {
        fontSize: 48,
    },
    placeholderText: {
        ...TYPOGRAPHY.body,
        color: COLORS.textSecondary,
        textAlign: 'center',
        paddingHorizontal: 40,
    },

    // Modern Action Buttons
    actionButtonsContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: 20,
        gap: 12,
    },
    actionButton: {
        flex: 1,
        backgroundColor: COLORS.surface,
        borderRadius: BORDER_RADIUS.lg,
        paddingVertical: 18,
        alignItems: 'center',
        borderWidth: 1,
        borderColor: COLORS.border,
        ...SHADOWS.small,
    },
    actionButtonActive: {
        backgroundColor: 'rgba(0, 200, 83, 0.08)',
        borderColor: COLORS.primary,
    },
    actionButtonIconContainer: {
        width: 48,
        height: 48,
        borderRadius: 24,
        backgroundColor: 'rgba(0, 200, 83, 0.1)',
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 10,
    },
    actionButtonIcon: {
        fontSize: 24,
    },
    actionButtonText: {
        ...TYPOGRAPHY.subhead,
        fontWeight: '600',
        color: COLORS.textPrimary,
    },

    // Gradient Analyze Button
    analyzeButton: {
        borderRadius: BORDER_RADIUS.lg,
        paddingVertical: 18,
        alignItems: 'center',
        marginBottom: 20,
        ...SHADOWS.glow,
    },
    analyzeButtonDisabled: {
        backgroundColor: COLORS.textTertiary,
        shadowOpacity: 0,
    },
    analyzeButtonContent: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    analyzeButtonText: {
        ...TYPOGRAPHY.button,
        color: COLORS.textWhite,
    },

    // Loading State
    loadingContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        paddingVertical: 20,
    },
    loadingText: {
        ...TYPOGRAPHY.body,
        color: COLORS.textSecondary,
        marginLeft: 12,
    },

    // Error State
    errorContainer: {
        backgroundColor: 'rgba(255, 82, 82, 0.1)',
        borderRadius: BORDER_RADIUS.lg,
        paddingHorizontal: 16,
        paddingVertical: 14,
        marginBottom: 16,
        flexDirection: 'row',
        alignItems: 'center',
        borderWidth: 1,
        borderColor: 'rgba(255, 82, 82, 0.3)',
    },
    errorText: {
        ...TYPOGRAPHY.body,
        color: COLORS.error,
        marginLeft: 10,
        flex: 1,
    },

    // Glass Results Card
    resultsCard: {
        backgroundColor: COLORS.surface,
        borderRadius: BORDER_RADIUS.xl,
        padding: 20,
        marginBottom: 20,
        borderWidth: 1,
        borderColor: COLORS.border,
        ...SHADOWS.medium,
    },
    resultsHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 20,
        paddingBottom: 16,
        borderBottomWidth: 1,
        borderBottomColor: COLORS.divider,
    },
    resultsIconContainer: {
        width: 44,
        height: 44,
        borderRadius: 22,
        backgroundColor: 'rgba(0, 200, 83, 0.1)',
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 14,
    },
    resultsIcon: {
        fontSize: 22,
    },
    resultsTitle: {
        ...TYPOGRAPHY.title,
        color: COLORS.textPrimary,
    },

    // Main Result
    mainResult: {
        marginBottom: 20,
    },
    diseaseNameLabel: {
        ...TYPOGRAPHY.captionMedium,
        color: COLORS.textSecondary,
        textTransform: 'uppercase',
        letterSpacing: 1,
        marginBottom: 8,
    },
    diseaseName: {
        ...TYPOGRAPHY.h3,
        color: COLORS.textPrimary,
        marginBottom: 16,
    },

    // Animated Confidence Bar
    confidenceContainer: {
        marginTop: 8,
    },
    confidenceLabel: {
        ...TYPOGRAPHY.footnote,
        color: COLORS.textSecondary,
        marginBottom: 8,
    },
    confidenceBar: {
        height: 8,
        backgroundColor: 'rgba(0, 200, 83, 0.15)',
        borderRadius: 4,
        overflow: 'hidden',
        marginBottom: 8,
    },
    confidenceFill: {
        height: '100%',
        borderRadius: 4,
    },
    confidenceText: {
        ...TYPOGRAPHY.subhead,
        fontWeight: '600',
        color: COLORS.primary,
    },

    // Other Predictions
    otherPredictions: {
        paddingTop: 16,
        borderTopWidth: 1,
        borderTopColor: COLORS.divider,
    },
    otherPredictionsTitle: {
        ...TYPOGRAPHY.subhead,
        fontWeight: '600',
        color: COLORS.textSecondary,
        marginBottom: 14,
    },
    predictionItem: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingVertical: 10,
        borderBottomWidth: 1,
        borderBottomColor: COLORS.divider,
    },
    predictionName: {
        ...TYPOGRAPHY.body,
        color: COLORS.textPrimary,
        flex: 1,
    },
    predictionConfidence: {
        ...TYPOGRAPHY.subhead,
        color: COLORS.textSecondary,
        marginLeft: 12,
    },

    // Glass Tips Card
    tipsCard: {
        backgroundColor: 'rgba(255, 213, 79, 0.1)',
        borderRadius: BORDER_RADIUS.lg,
        padding: 16,
        marginTop: 16,
        borderWidth: 1,
        borderColor: 'rgba(255, 213, 79, 0.3)',
    },
    tipsHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 10,
    },
    tipsIconContainer: {
        width: 32,
        height: 32,
        borderRadius: 16,
        backgroundColor: 'rgba(255, 213, 79, 0.2)',
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 10,
    },
    tipsIcon: {
        fontSize: 16,
    },
    tipsTitle: {
        ...TYPOGRAPHY.subhead,
        fontWeight: '600',
        color: COLORS.accentGold,
    },
    tipsText: {
        ...TYPOGRAPHY.footnote,
        color: COLORS.textSecondary,
        lineHeight: 20,
    },

    // Retry Button
    retryButton: {
        backgroundColor: COLORS.surface,
        borderWidth: 2,
        borderColor: COLORS.primary,
        borderRadius: BORDER_RADIUS.lg,
        paddingVertical: 16,
        alignItems: 'center',
        marginTop: 8,
    },
    retryButtonContent: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    retryButtonText: {
        ...TYPOGRAPHY.button,
        color: COLORS.primary,
    },
});
