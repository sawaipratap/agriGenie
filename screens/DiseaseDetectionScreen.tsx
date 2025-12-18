import * as React from 'react';
import {
    SafeAreaView,
    StatusBar,
    ScrollView,
    View,
    Text,
    TouchableOpacity,
    Image,
    ActivityIndicator,
    Alert,
    Platform,
    PermissionsAndroid,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { AppIcon } from '../components/Icons';
import { launchCamera, launchImageLibrary, ImagePickerResponse, Asset } from 'react-native-image-picker';
import { diseaseDetectionStyles as styles } from '../styles/diseaseDetection.styles';
import DiseaseDetectionService, { DiseaseResult } from '../services/DiseaseDetectionService';
import { COLORS, GRADIENTS } from '../theme';

interface DiseaseDetectionScreenProps {
    navigation: any;
}

export default function DiseaseDetectionScreen({ navigation }: DiseaseDetectionScreenProps) {
    const [selectedImage, setSelectedImage] = React.useState<Asset | null>(null);
    const [isAnalyzing, setIsAnalyzing] = React.useState(false);
    const [result, setResult] = React.useState<DiseaseResult | null>(null);
    const [error, setError] = React.useState<string | null>(null);
    const [isModelLoading, setIsModelLoading] = React.useState(false);

    React.useEffect(() => {
        loadModel();
    }, []);

    const loadModel = async () => {
        try {
            setIsModelLoading(true);
            await DiseaseDetectionService.loadModel();
        } catch (err) {
            console.log('[DiseaseDetection] Model will be loaded on first analysis');
        } finally {
            setIsModelLoading(false);
        }
    };

    const requestCameraPermission = async (): Promise<boolean> => {
        if (Platform.OS === 'android') {
            try {
                const granted = await PermissionsAndroid.request(
                    PermissionsAndroid.PERMISSIONS.CAMERA,
                    {
                        title: 'Camera Permission',
                        message: 'AgriGenie needs access to your camera to capture plant images for disease detection.',
                        buttonNeutral: 'Ask Me Later',
                        buttonNegative: 'Cancel',
                        buttonPositive: 'OK',
                    }
                );
                return granted === PermissionsAndroid.RESULTS.GRANTED;
            } catch (err) {
                console.warn(err);
                return false;
            }
        }
        return true;
    };

    const handleCameraCapture = async () => {
        const hasPermission = await requestCameraPermission();
        if (!hasPermission) {
            Alert.alert('Permission Required', 'Camera permission is required to capture plant images.');
            return;
        }

        launchCamera(
            {
                mediaType: 'photo',
                includeBase64: true,
                quality: 0.8,
                maxWidth: 1024,
                maxHeight: 1024,
            },
            (response: ImagePickerResponse) => {
                handleImageResponse(response);
            }
        );
    };

    const handleGalleryPick = () => {
        launchImageLibrary(
            {
                mediaType: 'photo',
                includeBase64: true,
                quality: 0.8,
                maxWidth: 1024,
                maxHeight: 1024,
            },
            (response: ImagePickerResponse) => {
                handleImageResponse(response);
            }
        );
    };

    const handleImageResponse = (response: ImagePickerResponse) => {
        if (response.didCancel) {
            console.log('[DiseaseDetection] User cancelled image picker');
            return;
        }

        if (response.errorCode) {
            console.error('[DiseaseDetection] Image picker error:', response.errorMessage);
            setError(`Failed to select image: ${response.errorMessage}`);
            return;
        }

        if (response.assets && response.assets.length > 0) {
            const asset = response.assets[0];
            setSelectedImage(asset);
            setResult(null);
            setError(null);
        }
    };

    const analyzeImage = async () => {
        if (!selectedImage) {
            Alert.alert('No Image', 'Please capture or select an image first.');
            return;
        }

        if (!selectedImage.uri) {
            Alert.alert('Error', 'Image URI not available.');
            return;
        }

        setIsAnalyzing(true);
        setError(null);
        setResult(null);

        try {
            // Check if model is available first
            const isAvailable = await DiseaseDetectionService.isModelAvailable();
            if (!isAvailable) {
                setResult({
                    diseaseName: 'Model Not Available',
                    confidence: 0,
                    allPredictions: [
                        { name: 'Model files are missing from the app', confidence: 0 },
                        { name: 'Please ensure disease_model.onnx is bundled', confidence: 0 },
                    ],
                });
                return;
            }

            // Import ImageDecoder dynamically
            const ImageDecoder = (await import('../services/ImageDecoder')).default;

            // Decode image to pixel data
            console.log('[DiseaseDetection] Decoding image...');
            const pixelData = await ImageDecoder.decodeImage(selectedImage.uri, 224, 224);

            // Run disease detection
            console.log('[DiseaseDetection] Running inference...');
            const detectionResult = await DiseaseDetectionService.detectDisease(
                pixelData,
                224,
                224
            );

            setResult(detectionResult);
            console.log(`[DiseaseDetection] ✅ Detection complete: ${detectionResult.diseaseName}`);

        } catch (err) {
            console.error('[DiseaseDetection] Analysis error:', err);
            const errorMessage = err instanceof Error ? err.message : 'Analysis failed';
            setError(errorMessage);

            // Show error in results
            setResult({
                diseaseName: 'Analysis Failed',
                confidence: 0,
                allPredictions: [
                    { name: errorMessage, confidence: 0 },
                ],
            });
        } finally {
            setIsAnalyzing(false);
        }
    };

    const resetScreen = () => {
        setSelectedImage(null);
        setResult(null);
        setError(null);
    };

    return (
        <SafeAreaView style={styles.container}>
            <StatusBar barStyle="light-content" backgroundColor={COLORS.primary} />

            {/* Header */}
            <LinearGradient
                colors={GRADIENTS.header}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                style={styles.header}
            >
                <View style={styles.headerTop}>
                    <TouchableOpacity
                        style={styles.backButton}
                        onPress={() => navigation.goBack()}
                    >
                        <AppIcon name="back" size="md" color={COLORS.textWhite} />
                    </TouchableOpacity>
                    <Text style={styles.headerTitle}>Disease Detection</Text>
                </View>
                <Text style={styles.headerSubtitle}>
                    Capture or upload a plant leaf image to detect diseases
                </Text>
            </LinearGradient>

            <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
                {/* Image Preview Card */}
                <View style={styles.imageCard}>
                    {selectedImage ? (
                        <Image
                            source={{ uri: selectedImage.uri }}
                            style={styles.previewImage}
                            resizeMode="cover"
                        />
                    ) : (
                        <View style={styles.imagePlaceholder}>
                            <View style={styles.placeholderIconContainer}>
                                <AppIcon name="plant" size="hero" color={COLORS.primary} />
                            </View>
                            <Text style={styles.placeholderText}>
                                Take a photo or select{'\n'}an image of a plant leaf
                            </Text>
                        </View>
                    )}
                </View>

                {/* Action Buttons */}
                <View style={styles.actionButtonsContainer}>
                    <TouchableOpacity
                        style={styles.actionButton}
                        onPress={handleCameraCapture}
                        disabled={isAnalyzing}
                    >
                        <View style={styles.actionButtonIconContainer}>
                            <AppIcon name="camera" size="md" color={COLORS.primary} />
                        </View>
                        <Text style={styles.actionButtonText}>Camera</Text>
                    </TouchableOpacity>

                    <TouchableOpacity
                        style={styles.actionButton}
                        onPress={handleGalleryPick}
                        disabled={isAnalyzing}
                    >
                        <View style={styles.actionButtonIconContainer}>
                            <AppIcon name="gallery" size="md" color={COLORS.primary} />
                        </View>
                        <Text style={styles.actionButtonText}>Gallery</Text>
                    </TouchableOpacity>
                </View>

                {/* Analyze Button */}
                <TouchableOpacity
                    onPress={analyzeImage}
                    disabled={!selectedImage || isAnalyzing}
                >
                    <LinearGradient
                        colors={(!selectedImage || isAnalyzing) ? ['#CCCCCC', '#AAAAAA'] : GRADIENTS.primary}
                        start={{ x: 0, y: 0 }}
                        end={{ x: 1, y: 0 }}
                        style={[
                            styles.analyzeButton,
                            (!selectedImage || isAnalyzing) && styles.analyzeButtonDisabled,
                        ]}
                    >
                        {isAnalyzing ? (
                            <ActivityIndicator color="#fff" size="small" />
                        ) : (
                            <View style={styles.analyzeButtonContent}>
                                <AppIcon name="search" size="sm" color={COLORS.textWhite} style={{ marginRight: 8 }} />
                                <Text style={styles.analyzeButtonText}>Analyze Image</Text>
                            </View>
                        )}
                    </LinearGradient>
                </TouchableOpacity>

                {/* Loading State */}
                {isAnalyzing && (
                    <View style={styles.loadingContainer}>
                        <ActivityIndicator size="large" color={COLORS.primary} />
                        <Text style={styles.loadingText}>Analyzing image for diseases...</Text>
                    </View>
                )}

                {/* Error State */}
                {error && (
                    <View style={styles.errorContainer}>
                        <AppIcon name="warning" size="md" color={COLORS.error} />
                        <Text style={styles.errorText}>{error}</Text>
                    </View>
                )}

                {/* Results */}
                {result && (
                    <View style={styles.resultsCard}>
                        <View style={styles.resultsHeader}>
                            <View style={styles.resultsIconContainer}>
                                <AppIcon name="search" size="md" color={COLORS.primary} />
                            </View>
                            <Text style={styles.resultsTitle}>Analysis Results</Text>
                        </View>

                        {/* Main Result */}
                        <View style={styles.mainResult}>
                            <Text style={styles.diseaseNameLabel}>Detected Disease</Text>
                            <Text style={styles.diseaseName}>
                                {result.diseaseName.replace(/_/g, ' ')}
                            </Text>

                            {result.confidence > 0 && (
                                <View style={styles.confidenceContainer}>
                                    <Text style={styles.confidenceLabel}>Confidence Level</Text>
                                    <View style={styles.confidenceBar}>
                                        <LinearGradient
                                            colors={GRADIENTS.primary}
                                            start={{ x: 0, y: 0 }}
                                            end={{ x: 1, y: 0 }}
                                            style={[
                                                styles.confidenceFill,
                                                { width: `${result.confidence}%` },
                                            ]}
                                        />
                                    </View>
                                    <Text style={styles.confidenceText}>
                                        {result.confidence.toFixed(1)}%
                                    </Text>
                                </View>
                            )}
                        </View>

                        {/* Other Predictions */}
                        {result.allPredictions.length > 1 && (
                            <View style={styles.otherPredictions}>
                                <Text style={styles.otherPredictionsTitle}>
                                    Other Possible Conditions
                                </Text>
                                {result.allPredictions.slice(1).map((pred, index) => (
                                    <View key={index} style={styles.predictionItem}>
                                        <Text style={styles.predictionName}>
                                            {pred.name.replace(/_/g, ' ')}
                                        </Text>
                                        {pred.confidence > 0 && (
                                            <Text style={styles.predictionConfidence}>
                                                {pred.confidence.toFixed(1)}%
                                            </Text>
                                        )}
                                    </View>
                                ))}
                            </View>
                        )}

                        {/* Tips */}
                        <View style={styles.tipsCard}>
                            <View style={styles.tipsHeader}>
                                <View style={styles.tipsIconContainer}>
                                    <AppIcon name="tip" size="sm" color={COLORS.accentGold} />
                                </View>
                                <Text style={styles.tipsTitle}>Tip</Text>
                            </View>
                            <Text style={styles.tipsText}>
                                For best results, ensure the leaf is well-lit and the affected area is clearly visible in the image.
                            </Text>
                        </View>
                    </View>
                )}

                {/* Retry Button */}
                {(result || error) && (
                    <TouchableOpacity style={styles.retryButton} onPress={resetScreen}>
                        <View style={styles.retryButtonContent}>
                            <AppIcon name="retry" size="sm" color={COLORS.primary} style={{ marginRight: 8 }} />
                            <Text style={styles.retryButtonText}>Analyze Another Image</Text>
                        </View>
                    </TouchableOpacity>
                )}

                {/* Model Loading Indicator */}
                {isModelLoading && (
                    <View style={styles.loadingContainer}>
                        <ActivityIndicator size="small" color={COLORS.primary} />
                        <Text style={styles.loadingText}>Loading disease detection model...</Text>
                    </View>
                )}
            </ScrollView>
        </SafeAreaView>
    );
}
