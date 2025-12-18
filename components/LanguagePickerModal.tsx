import * as React from 'react';
import { Modal, View, Text, TouchableOpacity, ScrollView, Platform } from 'react-native';
import { AppIcon } from './Icons';
import { BlurView } from '@react-native-community/blur';
import { SupportedLanguage, getLanguageName, getLanguageEmoji } from '../config/onnx.config';
import { homeStyles } from '../styles/home.styles';
import { COLORS } from '../theme';

interface LanguagePickerModalProps {
    visible: boolean;
    selectedLanguage: SupportedLanguage;
    onSelect: (language: SupportedLanguage) => void;
    onClose: () => void;
}

export default function LanguagePickerModal({
    visible,
    selectedLanguage,
    onSelect,
    onClose,
}: LanguagePickerModalProps) {
    const languages: SupportedLanguage[] = ['english', 'hindi', 'tamil', 'telugu', 'kannada'];

    return (
        <Modal
            visible={visible}
            transparent={true}
            animationType="slide"
            onRequestClose={onClose}
        >
            <View style={homeStyles.modalOverlay}>
                {Platform.OS === 'ios' && (
                    <BlurView
                        style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0 }}
                        blurType="dark"
                        blurAmount={10}
                        reducedTransparencyFallbackColor="rgba(0,0,0,0.5)"
                    />
                )}

                <TouchableOpacity
                    style={{ flex: 1 }}
                    activeOpacity={1}
                    onPress={onClose}
                />

                <View style={homeStyles.languagePickerModal}>
                    <View style={homeStyles.modalHandle} />

                    <View style={homeStyles.modalHeader}>
                        <Text style={homeStyles.modalTitle}>Select Language</Text>
                        <TouchableOpacity onPress={onClose}>
                            <AppIcon name="close" size="md" color={COLORS.textPrimary} />
                        </TouchableOpacity>
                    </View>

                    <ScrollView style={homeStyles.languageList} showsVerticalScrollIndicator={false}>
                        {languages.map((lang) => (
                            <TouchableOpacity
                                key={lang}
                                style={[
                                    homeStyles.languageOption,
                                    selectedLanguage === lang && homeStyles.languageOptionSelected,
                                ]}
                                onPress={() => onSelect(lang)}
                                activeOpacity={0.7}
                            >
                                <Text style={homeStyles.languageOptionEmoji}>{getLanguageEmoji(lang)}</Text>
                                <Text
                                    style={[
                                        homeStyles.languageOptionText,
                                        selectedLanguage === lang && homeStyles.languageOptionTextSelected,
                                    ]}
                                >
                                    {getLanguageName(lang)}
                                </Text>
                                {selectedLanguage === lang && (
                                    <AppIcon name="success" size="md" color={COLORS.primary} weight="fill" />
                                )}
                            </TouchableOpacity>
                        ))}
                        <View style={{ height: 40 }} />
                    </ScrollView>
                </View>
            </View>
        </Modal>
    );
}
