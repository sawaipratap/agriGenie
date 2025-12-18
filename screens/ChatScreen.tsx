import * as React from 'react';
import {
    SafeAreaView,
    StatusBar,
    ScrollView,
    View,
    Text,
    TextInput,
    TouchableOpacity,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { AppIcon } from '../components/Icons';
import ModelService from '../services/ModelService';
import ChatStorageService from '../services/ChatStorageService';
import { chatStyles as styles } from '../styles/chat.styles';
import { COLORS, GRADIENTS } from '../theme';

interface ChatScreenProps {
    navigation: any;
    route: any;
}

interface Message {
    id: number;
    text: string;
    isUser: boolean;
    isLoading?: boolean;
}

export default function ChatScreen({ navigation, route }: ChatScreenProps) {
    const question = route?.params?.question || '';
    const existingChatId = route?.params?.chatId;

    // Generate or use existing chat ID
    const chatIdRef = React.useRef<string>(
        existingChatId || ChatStorageService.generateChatId()
    );
    const hasSavedRef = React.useRef<boolean>(!!existingChatId);
    const [isLoadingHistory, setIsLoadingHistory] = React.useState(!!existingChatId);
    const [isFocused, setIsFocused] = React.useState(false);

    const getDefaultMessages = (): Message[] => [
        {
            id: 1,
            text: "Hello! I'm Agri-GENIE, your smart farming assistant 🌱\n\nI help farmers with crop advice, weather updates, pest control tips, and market insights. Think of me as your digital guide to make farming easier and more productive!",
            isUser: false,
        },
        {
            id: 2,
            text: "How can I help you today? Feel free to ask about:\n• Crop health and care\n• Soil management\n• Weather forecasts\n• Pest control\n• Market prices",
            isUser: false,
        },
    ];

    const [inputText, setInputText] = React.useState('');
    const [messages, setMessages] = React.useState<Message[]>(getDefaultMessages());

    // Load existing chat messages on mount
    React.useEffect(() => {
        if (existingChatId) {
            const loadMessages = async () => {
                const storedMessages = await ChatStorageService.getChatMessages(existingChatId);
                if (storedMessages.length > 0) {
                    setMessages(storedMessages);
                }
                setIsLoadingHistory(false);
            };
            loadMessages();
        }
    }, [existingChatId]);

    // Save chat to storage
    const saveChat = React.useCallback(async (userMessageText: string) => {
        if (hasSavedRef.current && existingChatId) {
            await ChatStorageService.saveChat({
                id: chatIdRef.current,
                title: userMessageText.substring(0, 100),
                timestamp: Date.now(),
                messagesPreview: userMessageText.substring(0, 50) + (userMessageText.length > 50 ? '...' : ''),
            });
        } else {
            await ChatStorageService.saveChat({
                id: chatIdRef.current,
                title: userMessageText.substring(0, 100),
                timestamp: Date.now(),
                messagesPreview: userMessageText.substring(0, 50) + (userMessageText.length > 50 ? '...' : ''),
            });
            hasSavedRef.current = true;
        }
    }, [existingChatId]);

    React.useEffect(() => {
        if (question) {
            setMessages((prev) => [
                ...prev,
                { id: Date.now(), text: question, isUser: true },
            ]);
            if (question.trim()) {
                saveChat(question);
            }
        }
    }, [question, saveChat]);

    const handleSendMessage = async () => {
        if (inputText.trim()) {
            const userMessage: Message = {
                id: Date.now(),
                text: inputText,
                isUser: true,
            };

            const updatedMessages = [...messages, userMessage];
            setMessages(updatedMessages);
            const messageText = inputText;
            setInputText('');

            await saveChat(messageText);
            await ChatStorageService.saveChatMessages(chatIdRef.current, updatedMessages);

            const loadingId = Date.now() + 1;
            const loadingMessage = 'Analyzing your question...';

            setMessages((prev) => [
                ...prev,
                { id: loadingId, text: loadingMessage, isUser: false, isLoading: true },
            ]);

            try {
                const conversationHistory = updatedMessages.map(m => ({
                    text: m.text,
                    isUser: m.isUser
                }));

                const response = await ModelService.askWithContext(
                    userMessage.text,
                    conversationHistory
                );

                setMessages((prev) => {
                    const newMessages = prev
                        .filter((m) => m.id !== loadingId)
                        .concat([{ id: Date.now(), text: response, isUser: false }]);
                    ChatStorageService.saveChatMessages(chatIdRef.current, newMessages);
                    return newMessages;
                });
            } catch (error) {
                console.error('Model error:', error);
                setMessages((prev) => {
                    const newMessages = prev
                        .filter((m) => m.id !== loadingId)
                        .concat([
                            {
                                id: Date.now(),
                                text: 'Sorry, I encountered an error. Please try again.',
                                isUser: false,
                            },
                        ]);
                    ChatStorageService.saveChatMessages(chatIdRef.current, newMessages);
                    return newMessages;
                });
            }
        }
    };

    return (
        <SafeAreaView style={styles.chatContainer}>
            <StatusBar barStyle="dark-content" backgroundColor={COLORS.surface} />

            {/* Modern Header */}
            <View style={styles.chatHeader}>
                <TouchableOpacity
                    style={styles.chatBackButton}
                    onPress={() => navigation.goBack()}
                >
                    <AppIcon name="back" size="md" color={COLORS.primary} />
                </TouchableOpacity>
                <View style={styles.chatHeaderTitle}>
                    <Text style={styles.chatHeaderText}>Agri-GENIE</Text>
                    <Text style={styles.chatHeaderLanguage}>🇺🇸 English</Text>
                </View>
                <View style={styles.chatHeaderSpacer} />
            </View>

            {/* Messages Area */}
            <ScrollView
                style={styles.chatMessagesContainer}
                contentContainerStyle={styles.chatMessagesContent}
                showsVerticalScrollIndicator={false}
            >
                {messages.map((message) => (
                    <View
                        key={message.id}
                        style={[
                            styles.messageWrapper,
                            message.isUser ? styles.userMessageWrapper : styles.aiMessageWrapper,
                        ]}
                    >
                        {/* AI Avatar */}
                        {!message.isUser && (
                            <View style={styles.aiAvatar}>
                                <AppIcon name="robot" size="sm" color={COLORS.primary} />
                            </View>
                        )}

                        {/* Message Bubble */}
                        {message.isUser ? (
                            <LinearGradient
                                colors={GRADIENTS.primary}
                                start={{ x: 0, y: 0 }}
                                end={{ x: 1, y: 0 }}
                                style={[styles.messageBubbleNew, styles.userMessageBubble]}
                            >
                                <Text style={[styles.messageTextNew, styles.userMessageTextNew]}>
                                    {message.text}
                                </Text>
                            </LinearGradient>
                        ) : (
                            <View style={[styles.messageBubbleNew, styles.aiMessageBubble]}>
                                <Text style={[styles.messageTextNew, styles.aiMessageTextNew]}>
                                    {message.text}
                                </Text>
                            </View>
                        )}

                        {/* User Avatar */}
                        {message.isUser && (
                            <LinearGradient
                                colors={GRADIENTS.primary}
                                style={styles.userAvatar}
                            >
                                <AppIcon name="user" size="sm" color={COLORS.textWhite} />
                            </LinearGradient>
                        )}
                    </View>
                ))}
            </ScrollView>

            {/* Modern Glass Input Bar */}
            <View style={styles.chatInputContainerNew}>
                <View style={[
                    styles.chatInputWrapper,
                    isFocused && styles.chatInputWrapperFocused
                ]}>
                    <TextInput
                        style={styles.chatInputFieldNew}
                        placeholder="Ask about crops, weather, or farming..."
                        placeholderTextColor={COLORS.textTertiary}
                        value={inputText}
                        onChangeText={setInputText}
                        onFocus={() => setIsFocused(true)}
                        onBlur={() => setIsFocused(false)}
                        multiline
                        maxLength={500}
                    />
                    <TouchableOpacity
                        style={styles.chatSendButtonNew}
                        onPress={handleSendMessage}
                        disabled={!inputText.trim()}
                    >
                        <LinearGradient
                            colors={inputText.trim() ? GRADIENTS.primary : ['#CCCCCC', '#AAAAAA']}
                            style={[
                                styles.sendButtonCircle,
                                !inputText.trim() && styles.sendButtonDisabled
                            ]}
                        >
                            <AppIcon name="send" size="sm" color={COLORS.textWhite} />
                        </LinearGradient>
                    </TouchableOpacity>
                </View>
            </View>
        </SafeAreaView>
    );
}
