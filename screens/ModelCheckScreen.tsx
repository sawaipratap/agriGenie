import * as React from 'react';
import { View, Text, StyleSheet, ActivityIndicator } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { AppIcon } from '../components/Icons';
import { COLORS, GRADIENTS, TYPOGRAPHY } from '../theme';

interface ModelCheckScreenProps {
    navigation: any;
    onDownloadComplete?: () => void;
}

export default function ModelCheckScreen({ navigation, onDownloadComplete }: ModelCheckScreenProps) {
    const [isChecking, setIsChecking] = React.useState(true);
    const [needsDownload, setNeedsDownload] = React.useState(false);

    React.useEffect(() => {
        checkModel();
    }, []);

    const checkModel = async () => {
        try {
            const ModelDownloadService = require('../services/ModelDownloadService').default;
            const ONNXModelDownloadService = require('../services/ONNXModelDownloadService').default;

            const ggufDownloaded = await ModelDownloadService.isModelDownloaded();
            const onnxDownloaded = await ONNXModelDownloadService.isModelDownloaded();

            // Additional check delay to prevent flicker
            await new Promise(resolve => setTimeout(resolve, 800));

            if (ggufDownloaded && onnxDownloaded) {
                // Both models ready
                navigation.replace('Home');
            } else {
                setIsChecking(false);
                setNeedsDownload(true);
            }
        } catch (error) {
            console.error('[ModelCheck] Error:', error);
            setIsChecking(false);
            setNeedsDownload(true);
        }
    };

    const handleDownloadComplete = () => {
        navigation.replace('Home');
    };

    if (isChecking) {
        return (
            <View style={styles.container}>
                <LinearGradient
                    colors={GRADIENTS.header}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 1 }}
                    style={StyleSheet.absoluteFill}
                />
                <View style={styles.content}>
                    <View style={styles.iconContainer}>
                        <AppIcon name="plant" size="hero" color={COLORS.textWhite} />
                    </View>
                    <Text style={styles.title}>Agri-GENIE</Text>
                    <Text style={styles.subtitle}>Preparing your AI assistant...</Text>

                    <View style={styles.loaderContainer}>
                        <ActivityIndicator size="large" color={COLORS.textWhite} />
                    </View>
                </View>
            </View>
        );
    }

    if (needsDownload) {
        const ModelDownloadScreen = require('./ModelDownloadScreen').default;
        return <ModelDownloadScreen onDownloadComplete={handleDownloadComplete} />;
    }

    return null;
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: COLORS.primary,
    },
    content: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    iconContainer: {
        width: 120,
        height: 120,
        borderRadius: 60,
        backgroundColor: 'rgba(255, 255, 255, 0.2)',
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 24,
        borderWidth: 2,
        borderColor: 'rgba(255, 255, 255, 0.3)',
    },
    title: {
        ...TYPOGRAPHY.h1,
        color: COLORS.textWhite,
        marginBottom: 8,
        textShadowColor: 'rgba(0, 0, 0, 0.15)',
        textShadowOffset: { width: 0, height: 2 },
        textShadowRadius: 4,
    },
    subtitle: {
        ...TYPOGRAPHY.body,
        color: 'rgba(255, 255, 255, 0.8)',
        marginTop: 4,
    },
    loaderContainer: {
        marginTop: 40,
    },
});
