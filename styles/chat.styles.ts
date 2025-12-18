import { StyleSheet, Platform } from 'react-native';
import { COLORS, SHADOWS, BORDER_RADIUS, TYPOGRAPHY, SPACING, GLASSMORPHISM } from '../theme';

export const chatStyles = StyleSheet.create({
    // Modern iOS26 Design
    chatContainer: {
        flex: 1,
        backgroundColor: COLORS.background,
    },

    // Glass Header
    chatHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingHorizontal: 16,
        paddingTop: Platform.OS === 'ios' ? 8 : 12,
        paddingBottom: 12,
        backgroundColor: COLORS.surface,
        borderBottomWidth: 1,
        borderBottomColor: COLORS.border,
        ...SHADOWS.small,
    },
    chatBackButton: {
        width: 40,
        height: 40,
        borderRadius: 20,
        backgroundColor: 'rgba(0, 200, 83, 0.1)',
        justifyContent: 'center',
        alignItems: 'center',
    },
    chatBackIcon: {
        fontSize: 24,
        color: COLORS.primary,
        fontWeight: 'bold',
    },
    chatHeaderCenter: {
        flex: 1,
        alignItems: 'center',
    },
    chatHeaderTitle: {
        flex: 1,
        alignItems: 'center',
    },
    chatHeaderText: {
        ...TYPOGRAPHY.title,
        color: COLORS.primary,
    },
    chatHeaderLanguage: {
        ...TYPOGRAPHY.caption,
        color: COLORS.textSecondary,
        marginTop: 2,
    },
    chatHeaderSpacer: {
        width: 40,
    },
    chatHeaderSubtitle: {
        ...TYPOGRAPHY.caption,
        color: COLORS.textSecondary,
        marginTop: 2,
    },
    chatMenuButton: {
        padding: 8,
    },
    chatMenuIcon: {
        fontSize: 24,
        color: COLORS.primary,
    },
    chatMessagesContainer: {
        flex: 1,
    },
    chatMessagesContent: {
        padding: 16,
        paddingBottom: 24,
    },

    // Modern Message System
    messageWrapper: {
        flexDirection: 'row',
        marginBottom: 16,
        alignItems: 'flex-end',
    },
    userMessageWrapper: {
        justifyContent: 'flex-end',
    },
    aiMessageWrapper: {
        justifyContent: 'flex-start',
    },

    // Glass Avatars
    aiAvatar: {
        width: 36,
        height: 36,
        borderRadius: 18,
        backgroundColor: 'rgba(0, 200, 83, 0.12)',
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 10,
        borderWidth: 1,
        borderColor: 'rgba(0, 200, 83, 0.2)',
    },
    aiAvatarText: {
        fontSize: 18,
    },
    userAvatar: {
        width: 36,
        height: 36,
        borderRadius: 18,
        backgroundColor: COLORS.primary,
        justifyContent: 'center',
        alignItems: 'center',
        marginLeft: 10,
        ...SHADOWS.small,
    },
    userAvatarText: {
        fontSize: 18,
    },

    // Modern Message Bubbles
    messageBubbleNew: {
        maxWidth: '75%',
        paddingHorizontal: 16,
        paddingVertical: 12,
        borderRadius: BORDER_RADIUS.xl,
    },
    userMessageBubble: {
        borderBottomRightRadius: 6,
        ...SHADOWS.glow,
    },
    aiMessageBubble: {
        backgroundColor: COLORS.surface,
        borderBottomLeftRadius: 6,
        borderWidth: 1,
        borderColor: COLORS.border,
        ...SHADOWS.small,
    },
    messageTextNew: {
        ...TYPOGRAPHY.body,
    },
    userMessageTextNew: {
        color: COLORS.textWhite,
    },
    aiMessageTextNew: {
        color: COLORS.textPrimary,
    },

    // Frosted Glass Input Bar
    chatInputContainerNew: {
        paddingHorizontal: 16,
        paddingVertical: 14,
        paddingBottom: Platform.OS === 'ios' ? 28 : 14,
        backgroundColor: COLORS.surface,
        borderTopWidth: 1,
        borderTopColor: COLORS.border,
        ...SHADOWS.medium,
    },
    chatInputWrapper: {
        flexDirection: 'row',
        alignItems: 'flex-end',
        backgroundColor: COLORS.background,
        borderRadius: BORDER_RADIUS.xxl,
        paddingHorizontal: 18,
        paddingVertical: 8,
        borderWidth: 1.5,
        borderColor: COLORS.border,
    },
    chatInputWrapperFocused: {
        borderColor: COLORS.primary,
        backgroundColor: COLORS.surface,
    },
    chatInputFieldNew: {
        flex: 1,
        ...TYPOGRAPHY.body,
        color: COLORS.textPrimary,
        maxHeight: 100,
        paddingVertical: 10,
    },
    chatSendButtonNew: {
        marginLeft: 10,
        marginBottom: 4,
    },
    sendButtonCircle: {
        width: 44,
        height: 44,
        borderRadius: 22,
        justifyContent: 'center',
        alignItems: 'center',
        ...SHADOWS.glow,
    },
    sendButtonDisabled: {
        backgroundColor: COLORS.textTertiary,
        shadowColor: 'transparent',
        shadowOpacity: 0,
    },
    chatSendIconNew: {
        fontSize: 20,
    },

    // Loading indicator
    loadingContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: 16,
        paddingVertical: 12,
    },
    loadingDot: {
        width: 8,
        height: 8,
        borderRadius: 4,
        backgroundColor: COLORS.primary,
        marginHorizontal: 3,
    },

    // Old styles (kept for compatibility)
    messageBubble: {
        maxWidth: '80%',
        padding: 12,
        borderRadius: 12,
        marginBottom: 10,
    },
    userMessage: {
        backgroundColor: '#3C3C3C',
        alignSelf: 'flex-end',
    },
    aiMessage: {
        backgroundColor: '#4CAF50',
        alignSelf: 'flex-start',
    },
    messageText: {
        fontSize: 14,
        lineHeight: 20,
    },
    userMessageText: {
        color: '#fff',
    },
    aiMessageText: {
        color: '#fff',
    },
    chatInputContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#3C3C3C',
        padding: 10,
        paddingHorizontal: 15,
    },
    chatInputField: {
        flex: 1,
        backgroundColor: '#2C2C2C',
        borderRadius: 20,
        paddingHorizontal: 15,
        paddingVertical: 10,
        color: '#fff',
        fontSize: 14,
        maxHeight: 100,
    },
    chatInputIconButton: {
        marginLeft: 10,
        padding: 5,
    },
    chatInputIcon: {
        fontSize: 24,
    },
    chatSendButton: {
        marginLeft: 10,
        padding: 5,
    },
    chatSendIcon: {
        fontSize: 20,
    },
});
