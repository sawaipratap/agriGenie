/**
 * SideMenu - Modern Animated Slide-out Drawer
 * Features smooth spring animations, glass effects, and Phosphor icons
 */

import * as React from 'react';
import {
    View,
    Text,
    TouchableOpacity,
    Animated,
    Dimensions,
    TouchableWithoutFeedback,
    ScrollView,
    StyleSheet,
    Platform,
} from 'react-native';
import { AppIcon } from './Icons';
import { GroupedChats, ChatSession } from '../services/ChatStorageService';
import { COLORS, SHADOWS, BORDER_RADIUS, TYPOGRAPHY, GLASSMORPHISM } from '../theme';

const { width: SCREEN_WIDTH } = Dimensions.get('window');
const MENU_WIDTH = SCREEN_WIDTH * 0.82;

interface SideMenuProps {
    visible: boolean;
    onClose: () => void;
    chats: GroupedChats;
    onChatSelect: (chat: ChatSession) => void;
    onClearHistory?: () => void;
}

export default function SideMenu({
    visible,
    onClose,
    chats,
    onChatSelect,
    onClearHistory,
}: SideMenuProps) {
    const slideAnim = React.useRef(new Animated.Value(-MENU_WIDTH)).current;
    const fadeAnim = React.useRef(new Animated.Value(0)).current;

    React.useEffect(() => {
        if (visible) {
            Animated.parallel([
                Animated.spring(slideAnim, {
                    toValue: 0,
                    useNativeDriver: true,
                    tension: 65,
                    friction: 11,
                }),
                Animated.timing(fadeAnim, {
                    toValue: 1,
                    duration: 200,
                    useNativeDriver: true,
                }),
            ]).start();
        } else {
            Animated.parallel([
                Animated.timing(slideAnim, {
                    toValue: -MENU_WIDTH,
                    duration: 250,
                    useNativeDriver: true,
                }),
                Animated.timing(fadeAnim, {
                    toValue: 0,
                    duration: 200,
                    useNativeDriver: true,
                }),
            ]).start();
        }
    }, [visible, slideAnim, fadeAnim]);

    const renderChatItem = (chat: ChatSession, index: number) => (
        <TouchableOpacity
            key={chat.id}
            style={styles.chatItem}
            onPress={() => {
                onChatSelect(chat);
                onClose();
            }}
            activeOpacity={0.7}
        >
            <View style={styles.chatIconContainer}>
                <AppIcon name="chat" size="sm" color={COLORS.primary} />
            </View>
            <View style={styles.chatContent}>
                <Text style={styles.chatTitle} numberOfLines={2}>
                    {chat.title}
                </Text>
                <Text style={styles.chatPreview} numberOfLines={1}>
                    {chat.messagesPreview}
                </Text>
            </View>
            <AppIcon name="chevronRight" size="sm" color={COLORS.textTertiary} />
        </TouchableOpacity>
    );

    const renderSection = (title: string, chatList: ChatSession[]) => {
        if (chatList.length === 0) return null;

        return (
            <View style={styles.section}>
                <Text style={styles.sectionTitle}>{title}</Text>
                {chatList.map((chat, index) => renderChatItem(chat, index))}
            </View>
        );
    };

    const hasChats = chats.today.length > 0 || chats.week7.length > 0 || chats.month30.length > 0;

    if (!visible) {
        return null;
    }

    return (
        <View style={styles.container} pointerEvents={visible ? 'auto' : 'none'}>
            {/* Backdrop with fade animation */}
            <TouchableWithoutFeedback onPress={onClose}>
                <Animated.View
                    style={[
                        styles.backdrop,
                        { opacity: fadeAnim },
                    ]}
                />
            </TouchableWithoutFeedback>

            {/* Menu with slide animation */}
            <Animated.View
                style={[
                    styles.menu,
                    { transform: [{ translateX: slideAnim }] },
                ]}
            >
                {/* Header */}
                <View style={styles.header}>
                    <View style={styles.headerContent}>
                        <View style={styles.headerIconContainer}>
                            <AppIcon name="plant" size="lg" color={COLORS.primary} />
                        </View>
                        <Text style={styles.headerTitle}>Chat History</Text>
                    </View>
                    <TouchableOpacity style={styles.closeButton} onPress={onClose}>
                        <AppIcon name="close" size="md" color={COLORS.textSecondary} />
                    </TouchableOpacity>
                </View>

                {/* Chat list */}
                <ScrollView
                    style={styles.chatList}
                    contentContainerStyle={styles.chatListContent}
                    showsVerticalScrollIndicator={false}
                >
                    {hasChats ? (
                        <>
                            {renderSection('Today', chats.today)}
                            {renderSection('Last 7 Days', chats.week7)}
                            {renderSection('Last 30 Days', chats.month30)}
                        </>
                    ) : (
                        <View style={styles.emptyState}>
                            <View style={styles.emptyIconContainer}>
                                <AppIcon name="chats" size="hero" color={COLORS.textTertiary} />
                            </View>
                            <Text style={styles.emptyTitle}>No chats yet</Text>
                            <Text style={styles.emptySubtitle}>
                                Start a conversation and it will appear here
                            </Text>
                        </View>
                    )}
                </ScrollView>

                {/* Footer with clear button */}
                {hasChats && onClearHistory && (
                    <View style={styles.footer}>
                        <TouchableOpacity
                            style={styles.clearButton}
                            onPress={onClearHistory}
                            activeOpacity={0.7}
                        >
                            <AppIcon name="delete" size="sm" color={COLORS.error} />
                            <Text style={styles.clearButtonText}>Clear History</Text>
                        </TouchableOpacity>
                    </View>
                )}
            </Animated.View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        ...StyleSheet.absoluteFillObject,
        zIndex: 1000,
    },
    backdrop: {
        ...StyleSheet.absoluteFillObject,
        backgroundColor: 'rgba(0, 0, 0, 0.5)',
    },
    menu: {
        position: 'absolute',
        left: 0,
        top: 0,
        bottom: 0,
        width: MENU_WIDTH,
        backgroundColor: COLORS.surface,
        ...SHADOWS.large,
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingTop: Platform.OS === 'ios' ? 60 : 50,
        paddingHorizontal: 20,
        paddingBottom: 20,
        backgroundColor: COLORS.background,
        borderBottomWidth: 1,
        borderBottomColor: COLORS.border,
    },
    headerContent: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    headerIconContainer: {
        width: 44,
        height: 44,
        borderRadius: 22,
        backgroundColor: 'rgba(0, 200, 83, 0.1)',
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 14,
    },
    headerTitle: {
        ...TYPOGRAPHY.title,
        color: COLORS.textPrimary,
    },
    closeButton: {
        width: 40,
        height: 40,
        borderRadius: 20,
        backgroundColor: COLORS.background,
        justifyContent: 'center',
        alignItems: 'center',
    },
    chatList: {
        flex: 1,
    },
    chatListContent: {
        paddingVertical: 16,
    },
    section: {
        marginBottom: 24,
    },
    sectionTitle: {
        ...TYPOGRAPHY.captionMedium,
        color: COLORS.textTertiary,
        textTransform: 'uppercase',
        letterSpacing: 1,
        paddingHorizontal: 20,
        marginBottom: 12,
    },
    chatItem: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingVertical: 14,
        paddingHorizontal: 20,
        backgroundColor: COLORS.surface,
    },
    chatIconContainer: {
        width: 44,
        height: 44,
        borderRadius: 22,
        backgroundColor: 'rgba(0, 200, 83, 0.08)',
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 14,
    },
    chatContent: {
        flex: 1,
        marginRight: 8,
    },
    chatTitle: {
        ...TYPOGRAPHY.subhead,
        fontWeight: '500',
        color: COLORS.textPrimary,
        marginBottom: 3,
    },
    chatPreview: {
        ...TYPOGRAPHY.caption,
        color: COLORS.textTertiary,
    },
    emptyState: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
        paddingTop: 80,
        paddingHorizontal: 40,
    },
    emptyIconContainer: {
        width: 80,
        height: 80,
        borderRadius: 40,
        backgroundColor: 'rgba(0, 200, 83, 0.08)',
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 20,
    },
    emptyTitle: {
        ...TYPOGRAPHY.title,
        color: COLORS.textPrimary,
        marginBottom: 8,
    },
    emptySubtitle: {
        ...TYPOGRAPHY.body,
        color: COLORS.textSecondary,
        textAlign: 'center',
        lineHeight: 22,
    },
    footer: {
        paddingVertical: 16,
        paddingHorizontal: 20,
        borderTopWidth: 1,
        borderTopColor: COLORS.border,
    },
    clearButton: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        paddingVertical: 14,
        backgroundColor: 'rgba(255, 82, 82, 0.08)',
        borderRadius: BORDER_RADIUS.lg,
        borderWidth: 1,
        borderColor: 'rgba(255, 82, 82, 0.2)',
    },
    clearButtonText: {
        ...TYPOGRAPHY.subhead,
        color: COLORS.error,
        marginLeft: 8,
        fontWeight: '500',
    },
});
