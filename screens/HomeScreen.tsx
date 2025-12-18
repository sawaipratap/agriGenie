import * as React from 'react';
import {
    SafeAreaView,
    StatusBar,
    ScrollView,
    View,
    Text,
    TouchableOpacity,
    Alert,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { useAuth } from '../contexts/AuthContext';
import { AppIcon } from '../components/Icons';
import SideMenu from '../components/SideMenu';
import ChatStorageService, { GroupedChats, ChatSession } from '../services/ChatStorageService';
import { homeStyles as styles } from '../styles/home.styles';
import { COLORS, GRADIENTS } from '../theme';

interface HomeScreenProps {
    navigation: any;
}

export default function HomeScreen({ navigation }: HomeScreenProps) {
    const { user, signOut } = useAuth();
    const [showSideMenu, setShowSideMenu] = React.useState(false);
    const [recentChats, setRecentChats] = React.useState<GroupedChats>({
        today: [],
        week7: [],
        month30: [],
    });

    // Load recent chats on mount and when screen is focused
    React.useEffect(() => {
        loadRecentChats();
    }, []);

    // Reload chats when screen comes into focus
    React.useEffect(() => {
        const unsubscribe = navigation.addListener('focus', () => {
            loadRecentChats();
        });
        return unsubscribe;
    }, [navigation]);

    const loadRecentChats = async () => {
        const chats = await ChatStorageService.getRecentChats();
        setRecentChats(chats);
    };

    const handleLogout = () => {
        Alert.alert(
            'Logout',
            'Are you sure you want to logout?',
            [
                { text: 'Cancel', style: 'cancel' },
                {
                    text: 'Logout',
                    style: 'destructive',
                    onPress: async () => {
                        await signOut();
                    },
                },
            ]
        );
    };

    const handleChatSelect = (chat: ChatSession) => {
        navigation.navigate('Chat', {
            chatId: chat.id,
            question: '',
        });
    };

    const handleClearHistory = () => {
        Alert.alert(
            'Clear History',
            'Are you sure you want to clear all chat history?',
            [
                { text: 'Cancel', style: 'cancel' },
                {
                    text: 'Clear',
                    style: 'destructive',
                    onPress: async () => {
                        await ChatStorageService.clearAllChats();
                        setRecentChats({ today: [], week7: [], month30: [] });
                    },
                },
            ]
        );
    };

    return (
        <SafeAreaView style={styles.homeContainerNew}>
            <StatusBar barStyle="light-content" backgroundColor={COLORS.primary} />

            {/* Side Menu */}
            <SideMenu
                visible={showSideMenu}
                onClose={() => setShowSideMenu(false)}
                chats={recentChats}
                onChatSelect={handleChatSelect}
                onClearHistory={handleClearHistory}
            />

            {/* Modern Gradient Header */}
            <LinearGradient
                colors={GRADIENTS.header}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                style={styles.homeHeaderNew}
            >
                <View style={styles.homeHeaderTop}>
                    <TouchableOpacity
                        style={styles.homeMenuButton}
                        onPress={() => setShowSideMenu(true)}
                    >
                        <AppIcon name="menu" size="md" color={COLORS.textWhite} />
                    </TouchableOpacity>
                    <TouchableOpacity style={styles.homeMenuButton} onPress={handleLogout}>
                        <AppIcon name="logout" size="md" color={COLORS.textWhite} />
                    </TouchableOpacity>
                </View>
                <View style={styles.homeHeaderContent}>
                    <Text style={styles.homeWelcome}>Welcome back{user?.displayName ? `, ${user.displayName}` : ''}!</Text>
                    <Text style={styles.homeTitle}>Agri-GENIE</Text>
                    <Text style={styles.homeSubtitle}>Your AI Farming Assistant</Text>
                </View>
            </LinearGradient>

            <ScrollView
                style={styles.homeScrollNew}
                contentContainerStyle={styles.homeScrollContentNew}
                showsVerticalScrollIndicator={false}
            >
                {/* New Chat Card */}
                <View style={styles.newChatCard}>
                    <View style={styles.newChatHeader}>
                        <View style={styles.newChatIconContainer}>
                            <AppIcon name="sparkle" size="lg" color={COLORS.primary} />
                        </View>
                        <View style={styles.newChatTextContainer}>
                            <Text style={styles.newChatTitle}>Start a New Conversation</Text>
                            <Text style={styles.newChatSubtitle}>Ask about crops, weather, or farming tips</Text>
                        </View>
                    </View>

                    <TouchableOpacity
                        onPress={() => navigation.navigate('Chat', { question: '' })}
                        activeOpacity={0.8}
                    >
                        <LinearGradient
                            colors={GRADIENTS.primary}
                            start={{ x: 0, y: 0 }}
                            end={{ x: 1, y: 0 }}
                            style={styles.newChatActionButton}
                        >
                            <AppIcon name="chat" size="md" color={COLORS.textWhite} style={styles.newChatActionIcon} />
                            <Text style={styles.newChatActionText}>New Chat</Text>
                        </LinearGradient>
                    </TouchableOpacity>
                </View>

                {/* Quick Actions */}
                <View style={styles.quickActionsSection}>
                    <Text style={styles.sectionTitleNew}>Quick Actions</Text>
                    <View style={styles.quickActionsGrid}>
                        <TouchableOpacity style={styles.quickActionCard}>
                            <View style={styles.quickActionIconContainer}>
                                <AppIcon name="crop" size="lg" color={COLORS.primary} />
                            </View>
                            <Text style={styles.quickActionText}>Crop Info</Text>
                        </TouchableOpacity>
                        <TouchableOpacity
                            style={styles.quickActionCard}
                            onPress={() => navigation.navigate('Weather')}
                        >
                            <View style={styles.quickActionIconContainer}>
                                <AppIcon name="weatherSun" size="lg" color={COLORS.primary} />
                            </View>
                            <Text style={styles.quickActionText}>Weather</Text>
                        </TouchableOpacity>
                        <TouchableOpacity
                            style={styles.quickActionCard}
                            onPress={() => navigation.navigate('DiseaseDetection')}
                        >
                            <View style={styles.quickActionIconContainer}>
                                <AppIcon name="disease" size="lg" color={COLORS.primary} />
                            </View>
                            <Text style={styles.quickActionText}>Disease Detection</Text>
                        </TouchableOpacity>
                        <TouchableOpacity style={styles.quickActionCard}>
                            <View style={styles.quickActionIconContainer}>
                                <AppIcon name="trend" size="lg" color={COLORS.primary} />
                            </View>
                            <Text style={styles.quickActionText}>Market</Text>
                        </TouchableOpacity>
                    </View>
                </View>
            </ScrollView>
        </SafeAreaView>
    );
}
