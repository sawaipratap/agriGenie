/**
 * ModelDownloadScreen - First-run screen for downloading the AI model
 * 
 * Shows download progress with glass UI and modern visualizations
 */

import React, { useState, useEffect } from 'react';
import {
    SafeAreaView,
    View,
    Text,
    StyleSheet,
    TouchableOpacity,
    ActivityIndicator,
    Alert,
    ScrollView,
} from 'react-native';
import NetInfo from '@react-native-community/netinfo';
import LinearGradient from 'react-native-linear-gradient';
import { AppIcon } from '../components/Icons';
import GlassCard from '../components/GlassCard';
import GradientButton from '../components/GradientButton';
import ModelDownloadService, {
    DownloadProgress,
} from '../services/ModelDownloadService';
import ONNXModelDownloadService from '../services/ONNXModelDownloadService';
import { COLORS, GRADIENTS, SHADOWS, BORDER_RADIUS, TYPOGRAPHY, SPACING } from '../theme';

interface ModelDownloadScreenProps {
    onDownloadComplete: () => void;
}

const ModelDownloadScreen: React.FC<ModelDownloadScreenProps> = ({
    onDownloadComplete,
}) => {
    const [isDownloading, setIsDownloading] = useState(false);
    const [ggufProgress, setGgufProgress] = useState<DownloadProgress | null>(null);
    const [onnxProgress, setOnnxProgress] = useState<DownloadProgress | null>(null);
    const [ggufComplete, setGgufComplete] = useState(false);
    const [onnxComplete, setOnnxComplete] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [storageInfo, setStorageInfo] = useState<{
        freeSpace: number;
        hasEnoughSpace: boolean;
    } | null>(null);

    useEffect(() => {
        checkStorage();
    }, []);

    const checkStorage = async () => {
        try {
            const info = await ModelDownloadService.getStorageInfo();
            setStorageInfo({
                freeSpace: info.freeSpace,
                hasEnoughSpace: info.hasEnoughSpace,
            });
        } catch (err) {
            console.error('Error checking storage:', err);
        }
    };

    const formatBytes = (bytes: number): string => {
        if (bytes === 0) return '0 B';
        const k = 1024;
        const sizes = ['B', 'KB', 'MB', 'GB'];
        const i = Math.floor(Math.log(bytes) / Math.log(k));
        return Math.round(bytes / Math.pow(k, i) * 100) / 100 + ' ' + sizes[i];
    };

    const formatSpeed = (bytesPerSecond: number): string => {
        return formatBytes(bytesPerSecond) + '/s';
    };

    const startDownload = async () => {
        const netInfo = await NetInfo.fetch();
        if (!netInfo.isConnected) {
            Alert.alert(
                'No Internet Connection',
                'Please connect to the internet to download the AI model.',
                [{ text: 'OK' }]
            );
            return;
        }

        if (netInfo.type !== 'wifi') {
            Alert.alert(
                'Mobile Data Warning',
                'You are not connected to WiFi. Downloading ~1.5GB will use mobile data. Continue?',
                [
                    { text: 'Cancel', style: 'cancel' },
                    { text: 'Continue', onPress: () => performDownload() },
                ]
            );
            return;
        }

        performDownload();
    };

    const performDownload = async () => {
        setIsDownloading(true);
        setError(null);
        setGgufProgress(null);
        setOnnxProgress(null);
        setGgufComplete(false);
        setOnnxComplete(false);

        try {
            const [ggufResult, onnxResult] = await Promise.allSettled([
                ModelDownloadService.downloadModel((prog) => {
                    setGgufProgress(prog);
                }).then(() => {
                    setGgufComplete(true);
                }),

                ONNXModelDownloadService.downloadModel((prog) => {
                    setOnnxProgress(prog);
                }).then(() => {
                    setOnnxComplete(true);
                }),
            ]);

            if (ggufResult.status === 'fulfilled' && onnxResult.status === 'fulfilled') {
                setIsDownloading(false);
                onDownloadComplete();
            } else {
                const errors: string[] = [];
                if (ggufResult.status === 'rejected') errors.push(`GGUF: ${ggufResult.reason}`);
                if (onnxResult.status === 'rejected') errors.push(`ONNX: ${onnxResult.reason}`);
                throw new Error(errors.join('\n'));
            }
        } catch (err) {
            console.error('Download error:', err);
            setIsDownloading(false);
            setError(err instanceof Error ? err.message : 'Download failed');
        }
    };

    return (
        <SafeAreaView style={styles.container}>
            <LinearGradient
                colors={GRADIENTS.header}
                style={StyleSheet.absoluteFill}
            />

            <ScrollView contentContainerStyle={styles.content}>
                {/* Header */}
                <View style={styles.header}>
                    <View style={styles.iconContainer}>
                        <AppIcon name="plant" size="hero" color={COLORS.primary} />
                    </View>
                    <Text style={styles.title}>Welcome to Agri-GENIE</Text>
                    <Text style={styles.subtitle}>
                        Your AI-powered agricultural assistant
                    </Text>
                </View>

                {/* Info Card */}
                <GlassCard variant="regular" style={styles.infoBox}>
                    <View style={styles.infoHeader}>
                        <AppIcon name="info" size="md" color={COLORS.primary} />
                        <Text style={styles.infoTitle}>One-Time Setup Required</Text>
                    </View>

                    <Text style={styles.infoText}>
                        To work offline, we need to download the AI model to your device.
                    </Text>

                    <View style={styles.statsRow}>
                        <View style={styles.statItem}>
                            <Text style={styles.statLabel}>Total Size</Text>
                            <Text style={styles.statValue}>~1.5 GB</Text>
                            <Text style={styles.statHint}>(GGUF + ONNX)</Text>
                        </View>
                        {storageInfo && (
                            <View style={styles.statDivider} />
                        )}
                        {storageInfo && (
                            <View style={styles.statItem}>
                                <Text style={styles.statLabel}>Free Space</Text>
                                <Text style={[
                                    styles.statValue,
                                    !storageInfo.hasEnoughSpace && styles.statValueWarning
                                ]}>
                                    {formatBytes(storageInfo.freeSpace)}
                                </Text>
                            </View>
                        )}
                    </View>

                    {storageInfo && !storageInfo.hasEnoughSpace && (
                        <View style={styles.warningBox}>
                            <AppIcon name="warning" size="sm" color={COLORS.error} />
                            <Text style={styles.warningText}>
                                Not enough storage space. Please free up space.
                            </Text>
                        </View>
                    )}

                    {!isDownloading && (
                        <View style={styles.wifiHint}>
                            <AppIcon name="weather" size="sm" color={COLORS.textSecondary} />
                            <Text style={styles.wifiHintText}>
                                We recommend using WiFi for this download
                            </Text>
                        </View>
                    )}
                </GlassCard>

                {/* Progress Section */}
                {isDownloading && (ggufProgress || onnxProgress) && (
                    <View style={styles.progressSection}>
                        {/* GGUF Progress */}
                        <GlassCard variant="light" style={styles.progressCard}>
                            <View style={styles.progressHeader}>
                                <Text style={styles.progressTitle}>Chat Model (GGUF)</Text>
                                {ggufComplete ? (
                                    <AppIcon name="success" size="sm" color={COLORS.primary} />
                                ) : (
                                    <Text style={styles.progressPercent}>
                                        {ggufProgress ? ggufProgress.percentage.toFixed(1) : 0}%
                                    </Text>
                                )}
                            </View>

                            {ggufProgress && (
                                <>
                                    <View style={styles.progressBarBg}>
                                        <LinearGradient
                                            colors={GRADIENTS.primary}
                                            start={{ x: 0, y: 0 }}
                                            end={{ x: 1, y: 0 }}
                                            style={[
                                                styles.progressFill,
                                                { width: `${ggufProgress.percentage}%` }
                                            ]}
                                        />
                                    </View>
                                    <View style={styles.progressStats}>
                                        <Text style={styles.progressDetail}>
                                            {formatBytes(ggufProgress.bytesDownloaded)} / {formatBytes(ggufProgress.totalBytes)}
                                        </Text>
                                        <Text style={styles.progressDetail}>
                                            {formatSpeed(ggufProgress.speedBytesPerSecond)}
                                        </Text>
                                    </View>
                                </>
                            )}
                        </GlassCard>

                        {/* ONNX Progress */}
                        <GlassCard variant="light" style={styles.progressCard}>
                            <View style={styles.progressHeader}>
                                <Text style={styles.progressTitle}>Translation Models</Text>
                                {onnxComplete ? (
                                    <AppIcon name="success" size="sm" color={COLORS.info} />
                                ) : (
                                    <Text style={[styles.progressPercent, { color: COLORS.info }]}>
                                        {onnxProgress ? onnxProgress.percentage.toFixed(1) : 0}%
                                    </Text>
                                )}
                            </View>

                            {onnxProgress && (
                                <>
                                    <View style={styles.progressBarBg}>
                                        <LinearGradient
                                            colors={GRADIENTS.accent}
                                            start={{ x: 0, y: 0 }}
                                            end={{ x: 1, y: 0 }}
                                            style={[
                                                styles.progressFill,
                                                { width: `${onnxProgress.percentage}%` }
                                            ]}
                                        />
                                    </View>
                                    <View style={styles.progressStats}>
                                        <Text style={styles.progressDetail}>
                                            {formatBytes(onnxProgress.bytesDownloaded)} / {formatBytes(onnxProgress.totalBytes)}
                                        </Text>
                                        <Text style={styles.progressDetail}>
                                            {formatSpeed(onnxProgress.speedBytesPerSecond)}
                                        </Text>
                                    </View>
                                </>
                            )}
                        </GlassCard>
                    </View>
                )}

                {/* Error Box */}
                {error && (
                    <View style={styles.errorBox}>
                        <AppIcon name="error" size="md" color={COLORS.error} />
                        <Text style={styles.errorText}>{error}</Text>
                    </View>
                )}

                {/* Actions */}
                <View style={styles.actions}>
                    {!isDownloading ? (
                        <GradientButton
                            title={error ? "Retry Download" : "Download Models"}
                            onPress={error ? () => startDownload() : startDownload}
                            disabled={storageInfo ? !storageInfo.hasEnoughSpace : false}
                            icon={
                                <AppIcon
                                    name={error ? "retry" : "download"}
                                    size="sm"
                                    color={COLORS.textWhite}
                                />
                            }
                        />
                    ) : (
                        <View style={styles.downloadingState}>
                            <ActivityIndicator size="small" color={COLORS.primary} />
                            <Text style={styles.downloadingText}>Downloading models...</Text>
                        </View>
                    )}
                </View>
            </ScrollView>
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: COLORS.background,
    },
    content: {
        padding: 24,
        paddingTop: 60,
    },
    header: {
        alignItems: 'center',
        marginBottom: 32,
    },
    iconContainer: {
        width: 100,
        height: 100,
        borderRadius: 50,
        backgroundColor: 'rgba(0, 200, 83, 0.1)',
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 24,
        borderWidth: 1,
        borderColor: 'rgba(0, 200, 83, 0.2)',
        ...SHADOWS.large,
    },
    title: {
        ...TYPOGRAPHY.h2,
        color: COLORS.textPrimary,
        textAlign: 'center',
        marginBottom: 8,
    },
    subtitle: {
        ...TYPOGRAPHY.body,
        color: COLORS.textSecondary,
        textAlign: 'center',
    },
    infoBox: {
        marginBottom: 24,
    },
    infoHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 12,
        gap: 8,
    },
    infoTitle: {
        ...TYPOGRAPHY.title,
        color: COLORS.textPrimary,
        fontSize: 18,
    },
    infoText: {
        ...TYPOGRAPHY.body,
        color: COLORS.textSecondary,
        marginBottom: 20,
    },
    statsRow: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: 'rgba(255, 255, 255, 0.5)',
        borderRadius: BORDER_RADIUS.lg,
        padding: 16,
        marginBottom: 16,
    },
    statItem: {
        alignItems: 'center',
        flex: 1,
    },
    statDivider: {
        width: 1,
        height: 40,
        backgroundColor: COLORS.divider,
        marginHorizontal: 16,
    },
    statLabel: {
        ...TYPOGRAPHY.caption,
        color: COLORS.textTertiary,
        textTransform: 'uppercase',
        letterSpacing: 0.5,
        marginBottom: 4,
    },
    statValue: {
        ...TYPOGRAPHY.h3,
        color: COLORS.primary,
        fontSize: 20,
    },
    statValueWarning: {
        color: COLORS.error,
    },
    statHint: {
        ...TYPOGRAPHY.caption,
        color: COLORS.textTertiary,
        fontSize: 10,
    },
    warningBox: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: 'rgba(255, 82, 82, 0.1)',
        padding: 12,
        borderRadius: BORDER_RADIUS.md,
        gap: 8,
        marginTop: 8,
    },
    warningText: {
        ...TYPOGRAPHY.caption,
        color: COLORS.error,
        flex: 1,
    },
    wifiHint: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 6,
        marginTop: 8,
    },
    wifiHintText: {
        ...TYPOGRAPHY.caption,
        color: COLORS.textSecondary,
        fontStyle: 'italic',
    },
    progressSection: {
        gap: 16,
        marginBottom: 24,
    },
    progressCard: {
        padding: 16,
    },
    progressHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 12,
    },
    progressTitle: {
        ...TYPOGRAPHY.subhead,
        fontWeight: '600',
        color: COLORS.textPrimary,
    },
    progressPercent: {
        ...TYPOGRAPHY.subhead,
        fontWeight: '700',
        color: COLORS.primary,
    },
    progressBarBg: {
        height: 6,
        backgroundColor: COLORS.border,
        borderRadius: 3,
        overflow: 'hidden',
        marginBottom: 8,
    },
    progressFill: {
        height: '100%',
        borderRadius: 3,
    },
    progressStats: {
        flexDirection: 'row',
        justifyContent: 'space-between',
    },
    progressDetail: {
        ...TYPOGRAPHY.caption,
        color: COLORS.textTertiary,
    },
    errorBox: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: 'rgba(255, 82, 82, 0.1)',
        padding: 16,
        borderRadius: BORDER_RADIUS.lg,
        borderWidth: 1,
        borderColor: 'rgba(255, 82, 82, 0.2)',
        marginBottom: 24,
        gap: 12,
    },
    errorText: {
        ...TYPOGRAPHY.body,
        color: COLORS.error,
        flex: 1,
    },
    actions: {
        marginTop: 'auto',
    },
    downloadingState: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 10,
        padding: 16,
    },
    downloadingText: {
        ...TYPOGRAPHY.body,
        color: COLORS.textSecondary,
    },
});

export default ModelDownloadScreen;
