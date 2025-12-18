import React, { createContext, useState, useEffect, useContext } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { SupportedLanguage } from '../config/onnx.config';

const LANGUAGE_STORAGE_KEY = '@agrigenie_selected_language';

interface LanguageContextType {
    selectedLanguage: SupportedLanguage;
    setLanguage: (language: SupportedLanguage) => Promise<void>;
    loading: boolean;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [selectedLanguage, setSelectedLanguage] = useState<SupportedLanguage>('english');
    const [loading, setLoading] = useState(true);

    // Load saved language preference on mount
    useEffect(() => {
        loadLanguagePreference();
    }, []);

    const loadLanguagePreference = async () => {
        try {
            const savedLanguage = await AsyncStorage.getItem(LANGUAGE_STORAGE_KEY);
            if (savedLanguage && isValidLanguage(savedLanguage)) {
                setSelectedLanguage(savedLanguage as SupportedLanguage);
            }
        } catch (error) {
            console.error('[LanguageContext] Error loading language preference:', error);
        } finally {
            setLoading(false);
        }
    };

    const setLanguage = async (language: SupportedLanguage) => {
        try {
            setSelectedLanguage(language);
            await AsyncStorage.setItem(LANGUAGE_STORAGE_KEY, language);
            console.log('[LanguageContext] Language set to:', language);
        } catch (error) {
            console.error('[LanguageContext] Error saving language preference:', error);
            throw error;
        }
    };

    const value = {
        selectedLanguage,
        setLanguage,
        loading,
    };

    return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
};

/**
 * Hook to use language context
 */
export const useLanguage = (): LanguageContextType => {
    const context = useContext(LanguageContext);
    if (context === undefined) {
        throw new Error('useLanguage must be used within a LanguageProvider');
    }
    return context;
};

// Helper function to validate language
function isValidLanguage(lang: string): boolean {
    const validLanguages: SupportedLanguage[] = ['english', 'hindi', 'tamil', 'telugu', 'kannada'];
    return validLanguages.includes(lang as SupportedLanguage);
}
