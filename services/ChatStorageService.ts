/**
 * ChatStorageService - Manages persistent storage for chat sessions
 * Uses AsyncStorage to save and retrieve chat history with full messages
 */

import AsyncStorage from '@react-native-async-storage/async-storage';

const CHAT_LIST_KEY = '@agrigenie_chat_list';
const CHAT_MESSAGES_PREFIX = '@agrigenie_chat_messages_';

export interface ChatMessage {
    id: number;
    text: string;
    isUser: boolean;
    isLoading?: boolean;
}

export interface ChatSession {
    id: string;
    title: string;
    timestamp: number;
    language?: string;  // Optional - kept for backwards compatibility with stored chats
    messagesPreview: string;
}

export interface GroupedChats {
    today: ChatSession[];
    week7: ChatSession[];
    month30: ChatSession[];
}

class ChatStorageService {
    /**
     * Save a chat session's metadata
     */
    async saveChat(chat: ChatSession): Promise<void> {
        try {
            const existingChats = await this.getAllChats();
            const chatIndex = existingChats.findIndex((c) => c.id === chat.id);

            if (chatIndex >= 0) {
                existingChats[chatIndex] = chat;
            } else {
                existingChats.unshift(chat); // Add to beginning
            }

            // Keep only last 100 chats
            const trimmedChats = existingChats.slice(0, 100);
            await AsyncStorage.setItem(CHAT_LIST_KEY, JSON.stringify(trimmedChats));
        } catch (error) {
            console.error('Error saving chat:', error);
        }
    }

    /**
     * Save messages for a specific chat
     */
    async saveChatMessages(chatId: string, messages: ChatMessage[]): Promise<void> {
        try {
            // Filter out loading messages before saving
            const messagesToSave = messages.filter((m) => !m.isLoading);
            await AsyncStorage.setItem(
                `${CHAT_MESSAGES_PREFIX}${chatId}`,
                JSON.stringify(messagesToSave)
            );
        } catch (error) {
            console.error('Error saving chat messages:', error);
        }
    }

    /**
     * Get messages for a specific chat
     */
    async getChatMessages(chatId: string): Promise<ChatMessage[]> {
        try {
            const stored = await AsyncStorage.getItem(`${CHAT_MESSAGES_PREFIX}${chatId}`);
            return stored ? JSON.parse(stored) : [];
        } catch (error) {
            console.error('Error getting chat messages:', error);
            return [];
        }
    }

    /**
     * Get all stored chat metadata
     */
    async getAllChats(): Promise<ChatSession[]> {
        try {
            const stored = await AsyncStorage.getItem(CHAT_LIST_KEY);
            return stored ? JSON.parse(stored) : [];
        } catch (error) {
            console.error('Error getting chats:', error);
            return [];
        }
    }

    /**
     * Get chats grouped by time period (today, last 7 days, last 30 days)
     */
    async getRecentChats(): Promise<GroupedChats> {
        const allChats = await this.getAllChats();
        const now = Date.now();
        const oneDay = 24 * 60 * 60 * 1000;
        const sevenDays = 7 * oneDay;
        const thirtyDays = 30 * oneDay;

        const grouped: GroupedChats = {
            today: [],
            week7: [],
            month30: [],
        };

        for (const chat of allChats) {
            const age = now - chat.timestamp;

            if (age < oneDay) {
                grouped.today.push(chat);
            } else if (age < sevenDays) {
                grouped.week7.push(chat);
            } else if (age < thirtyDays) {
                grouped.month30.push(chat);
            }
        }

        return grouped;
    }

    /**
     * Delete a specific chat by ID (including its messages)
     */
    async deleteChat(chatId: string): Promise<void> {
        try {
            const chats = await this.getAllChats();
            const filtered = chats.filter((c) => c.id !== chatId);
            await AsyncStorage.setItem(CHAT_LIST_KEY, JSON.stringify(filtered));
            await AsyncStorage.removeItem(`${CHAT_MESSAGES_PREFIX}${chatId}`);
        } catch (error) {
            console.error('Error deleting chat:', error);
        }
    }

    /**
     * Clear all chat history (including all messages)
     */
    async clearAllChats(): Promise<void> {
        try {
            const allChats = await this.getAllChats();
            // Remove all message storage
            for (const chat of allChats) {
                await AsyncStorage.removeItem(`${CHAT_MESSAGES_PREFIX}${chat.id}`);
            }
            await AsyncStorage.removeItem(CHAT_LIST_KEY);
        } catch (error) {
            console.error('Error clearing chats:', error);
        }
    }

    /**
     * Generate a unique chat ID
     */
    generateChatId(): string {
        return `chat_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
    }
}

export default new ChatStorageService();
