import { StyleSheet, Platform } from 'react-native';
import { COLORS, GRADIENTS, SHADOWS, BORDER_RADIUS, TYPOGRAPHY, SPACING, GLASSMORPHISM } from '../theme';

export const homeStyles = StyleSheet.create({
    // Modern iOS26 Design
    homeContainerNew: {
        flex: 1,
        backgroundColor: COLORS.background,
    },

    // Glass Header with gradient support
    homeHeaderNew: {
        paddingTop: Platform.OS === 'ios' ? 10 : 20,
        paddingBottom: 35,
        paddingHorizontal: 20,
        borderBottomLeftRadius: BORDER_RADIUS.xxl,
        borderBottomRightRadius: BORDER_RADIUS.xxl,
        ...SHADOWS.large,
    },
    homeHeaderGradient: {
        paddingTop: Platform.OS === 'ios' ? 10 : 20,
        paddingBottom: 35,
        paddingHorizontal: 20,
        borderBottomLeftRadius: BORDER_RADIUS.xxl,
        borderBottomRightRadius: BORDER_RADIUS.xxl,
    },
    homeHeaderTop: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 24,
    },
    homeMenuButton: {
        width: 44,
        height: 44,
        borderRadius: 22,
        backgroundColor: 'rgba(255, 255, 255, 0.2)',
        justifyContent: 'center',
        alignItems: 'center',
        ...SHADOWS.small,
    },
    homeMenuIcon: {
        fontSize: 24,
        color: COLORS.textWhite,
    },
    homeHeaderContent: {
        alignItems: 'center',
    },
    homeWelcome: {
        ...TYPOGRAPHY.subhead,
        color: 'rgba(255, 255, 255, 0.85)',
        marginBottom: 6,
    },
    homeTitle: {
        ...TYPOGRAPHY.h1,
        color: COLORS.textWhite,
        marginBottom: 4,
        textShadowColor: 'rgba(0, 0, 0, 0.15)',
        textShadowOffset: { width: 0, height: 2 },
        textShadowRadius: 4,
    },
    homeSubtitle: {
        ...TYPOGRAPHY.callout,
        color: 'rgba(255, 255, 255, 0.8)',
    },
    homeScrollNew: {
        flex: 1,
    },
    homeScrollContentNew: {
        padding: 20,
        paddingTop: 24,
    },

    // Glass New Chat Card
    newChatCard: {
        backgroundColor: COLORS.surface,
        borderRadius: BORDER_RADIUS.xl,
        padding: 20,
        marginBottom: 28,
        borderWidth: 1,
        borderColor: COLORS.border,
        ...SHADOWS.medium,
    },
    newChatHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 18,
    },
    newChatIconContainer: {
        width: 48,
        height: 48,
        borderRadius: 24,
        backgroundColor: 'rgba(0, 200, 83, 0.12)',
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 14,
    },
    newChatIcon: {
        fontSize: 28,
    },
    newChatTextContainer: {
        flex: 1,
    },
    newChatTitle: {
        ...TYPOGRAPHY.title,
        color: COLORS.textPrimary,
        marginBottom: 4,
    },
    newChatSubtitle: {
        ...TYPOGRAPHY.footnote,
        color: COLORS.textSecondary,
    },
    newChatActionButton: {
        flexDirection: 'row',
        borderRadius: BORDER_RADIUS.lg,
        paddingVertical: 16,
        paddingHorizontal: 24,
        alignItems: 'center',
        justifyContent: 'center',
        ...SHADOWS.glow,
    },
    newChatActionIcon: {
        marginRight: 10,
    },
    newChatActionText: {
        ...TYPOGRAPHY.button,
        color: COLORS.textWhite,
    },

    // Quick Actions Grid
    quickActionsSection: {
        marginBottom: 28,
    },
    sectionTitleNew: {
        ...TYPOGRAPHY.h3,
        color: COLORS.textPrimary,
        marginBottom: 16,
    },
    quickActionsGrid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        justifyContent: 'space-between',
        gap: 12,
    },
    quickActionCard: {
        width: '48%',
        backgroundColor: COLORS.surface,
        borderRadius: BORDER_RADIUS.lg,
        paddingVertical: 20,
        paddingHorizontal: 16,
        alignItems: 'center',
        borderWidth: 1,
        borderColor: COLORS.border,
        ...SHADOWS.small,
    },
    quickActionCardActive: {
        backgroundColor: 'rgba(0, 200, 83, 0.08)',
        borderColor: COLORS.primary,
    },
    quickActionIconContainer: {
        width: 52,
        height: 52,
        borderRadius: 26,
        backgroundColor: 'rgba(0, 200, 83, 0.1)',
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 12,
    },
    quickActionIcon: {
        fontSize: 28,
    },
    quickActionText: {
        ...TYPOGRAPHY.subhead,
        fontWeight: '500',
        color: COLORS.textPrimary,
        textAlign: 'center',
    },

    // History Section
    historySection: {
        marginBottom: 20,
    },
    historySectionHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 16,
    },
    seeMoreTextNew: {
        ...TYPOGRAPHY.subhead,
        color: COLORS.primary,
        fontWeight: '500',
    },
    timeFrameTitleNew: {
        ...TYPOGRAPHY.captionMedium,
        color: COLORS.textSecondary,
        marginTop: 16,
        marginBottom: 12,
        textTransform: 'uppercase',
        letterSpacing: 1,
    },
    chatHistoryItemNew: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: COLORS.surface,
        borderRadius: BORDER_RADIUS.lg,
        padding: 16,
        marginBottom: 10,
        borderWidth: 1,
        borderColor: COLORS.border,
        ...SHADOWS.small,
    },
    chatIconContainer: {
        width: 44,
        height: 44,
        borderRadius: 22,
        backgroundColor: 'rgba(0, 200, 83, 0.1)',
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 14,
    },
    chatHistoryIconNew: {
        fontSize: 22,
    },
    chatHistoryTextNew: {
        flex: 1,
        ...TYPOGRAPHY.body,
        color: COLORS.textPrimary,
    },
    chatArrow: {
        fontSize: 18,
        color: COLORS.primary,
        marginLeft: 8,
    },

    // Language Selector Styles
    languageSelectorButton: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: COLORS.surface,
        paddingHorizontal: 18,
        paddingVertical: 14,
        borderRadius: BORDER_RADIUS.lg,
        marginBottom: 12,
        borderWidth: 1,
        borderColor: COLORS.border,
    },
    languageEmoji: {
        fontSize: 28,
        marginRight: 14,
    },
    languageSelectorText: {
        flex: 1,
        ...TYPOGRAPHY.body,
        fontWeight: '500',
        color: COLORS.textPrimary,
    },

    // Language Picker Modal Styles
    modalOverlay: {
        flex: 1,
        backgroundColor: 'rgba(0, 0, 0, 0.5)',
        justifyContent: 'flex-end',
    },
    languagePickerModal: {
        backgroundColor: COLORS.surface,
        borderTopLeftRadius: BORDER_RADIUS.xxl,
        borderTopRightRadius: BORDER_RADIUS.xxl,
        paddingTop: 12,
        paddingBottom: 40,
        maxHeight: '70%',
    },
    modalHandle: {
        width: 36,
        height: 5,
        borderRadius: 2.5,
        backgroundColor: COLORS.border,
        alignSelf: 'center',
        marginBottom: 16,
    },
    modalHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingHorizontal: 20,
        paddingBottom: 16,
        borderBottomWidth: 1,
        borderBottomColor: COLORS.divider,
    },
    modalTitle: {
        ...TYPOGRAPHY.title,
        color: COLORS.textPrimary,
    },
    languageList: {
        paddingTop: 8,
    },
    languageOption: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: 20,
        paddingVertical: 16,
        borderBottomWidth: 1,
        borderBottomColor: COLORS.divider,
    },
    languageOptionSelected: {
        backgroundColor: 'rgba(0, 200, 83, 0.08)',
    },
    languageOptionEmoji: {
        fontSize: 28,
        marginRight: 16,
    },
    languageOptionText: {
        flex: 1,
        ...TYPOGRAPHY.body,
        color: COLORS.textPrimary,
    },
    languageOptionTextSelected: {
        fontWeight: '600',
        color: COLORS.primary,
    },

    // Old Design Compatibility (kept for fallback)
    homeContainer: {
        flex: 1,
        backgroundColor: '#2C2C2C',
    },
    homeHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: 15,
        backgroundColor: '#2C2C2C',
    },
    homeHeaderTitle: {
        fontSize: 20,
        fontWeight: 'bold',
        color: '#fff',
    },
    menuButton: {
        padding: 5,
    },
    menuIcon: {
        fontSize: 24,
        color: '#fff',
    },
    homeScroll: {
        flex: 1,
    },
    homeScrollContent: {
        padding: 20,
    },
    newChatsSection: {
        marginBottom: 30,
    },
    sectionTitle: {
        fontSize: 20,
        fontWeight: 'bold',
        color: '#fff',
        marginBottom: 15,
    },
    createNewChatButton: {
        backgroundColor: '#4CAF50',
        paddingVertical: 15,
        borderRadius: 8,
        alignItems: 'center',
    },
    createNewChatButtonText: {
        color: '#fff',
        fontSize: 16,
        fontWeight: '600',
    },
    chatsHistorySection: {
        marginTop: 20,
    },
    sectionHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 15,
    },
    seeMoreText: {
        color: '#fff',
        fontSize: 14,
    },
    timeFrameTitle: {
        fontSize: 16,
        fontWeight: '600',
        color: '#fff',
        marginTop: 20,
        marginBottom: 10,
    },
    chatHistoryItem: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#3C3C3C',
        borderRadius: 8,
        padding: 15,
        marginBottom: 10,
    },
    chatHistoryIcon: {
        fontSize: 20,
        marginRight: 15,
    },
    chatHistoryText: {
        flex: 1,
        color: '#fff',
        fontSize: 14,
    },
    chatHistoryIndicator: {
        width: 10,
        height: 10,
        borderRadius: 5,
        backgroundColor: '#4CAF50',
        marginLeft: 10,
    },
});
