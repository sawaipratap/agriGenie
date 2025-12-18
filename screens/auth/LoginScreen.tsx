import * as React from 'react';
import {
    SafeAreaView,
    StatusBar,
    ScrollView,
    View,
    Text,
    TextInput,
    TouchableOpacity,
    Image,
    ActivityIndicator,
    Alert,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { useAuth } from '../../contexts/AuthContext';
import { authStyles as styles } from '../../styles/auth.styles';
import { commonStyles } from '../../styles/common.styles';
import {
    validateEmail,
    validatePassword,
} from '../../utils/ValidationUtils';

interface LoginScreenProps {
    navigation: any;
}

export default function LoginScreen({ navigation }: LoginScreenProps) {
    const { signIn } = useAuth();
    const [email, setEmail] = React.useState('');
    const [password, setPassword] = React.useState('');
    const [emailError, setEmailError] = React.useState('');
    const [passwordError, setPasswordError] = React.useState('');
    const [loading, setLoading] = React.useState(false);

    const handleLogin = async () => {
        // Reset errors
        setEmailError('');
        setPasswordError('');

        // Validate inputs
        const emailValidation = validateEmail(email);
        const passwordValidation = validatePassword(password);

        if (!emailValidation.isValid) {
            setEmailError(emailValidation.error || '');
            return;
        }

        if (!passwordValidation.isValid) {
            setPasswordError(passwordValidation.error || '');
            return;
        }

        setLoading(true);
        const result = await signIn(email, password);
        setLoading(false);

        if (result.success) {
            // Navigation will be handled automatically by the auth state change
            navigation.replace('ModelCheck');
        } else {
            Alert.alert('Login Failed', result.error || 'An error occurred');
        }
    };

    const handleForgotPassword = async () => {
        const emailValidation = validateEmail(email);
        if (!emailValidation.isValid) {
            Alert.alert('Invalid Email', 'Please enter a valid email address');
            return;
        }

        Alert.alert(
            'Reset Password',
            `Send password reset email to ${email}?`,
            [
                { text: 'Cancel', style: 'cancel' },
                {
                    text: 'Send',
                    onPress: async () => {
                        Alert.alert(
                            'Email Sent',
                            'If an account exists with this email, you will receive a password reset link.'
                        );
                    },
                },
            ]
        );
    };

    return (
        <SafeAreaView style={styles.loginContainerNew}>
            <StatusBar barStyle="light-content" backgroundColor="#2E7D32" />

            {/* Header Section */}
            <View style={styles.loginHeaderNew}>
                <Text style={styles.loginTitleNew}>Welcome Back!</Text>
                <Text style={styles.loginSubtitleNew}>Login to your account</Text>
            </View>

            <ScrollView
                style={styles.loginScrollNew}
                contentContainerStyle={styles.loginScrollContentNew}
                showsVerticalScrollIndicator={false}
            >
                {/* Social Login */}
                <View style={styles.socialLoginContainerNew}>
                    <TouchableOpacity style={styles.socialButtonNew} activeOpacity={0.7}>
                        <Image source={require('../../assets/images/google_logo.png')} style={styles.socialLogo} />
                    </TouchableOpacity>
                    <TouchableOpacity style={styles.socialButtonNew} activeOpacity={0.7}>
                        <Image source={require('../../assets/images/apple_logo.png')} style={styles.socialLogo} />
                    </TouchableOpacity>
                </View>

                <View style={styles.separatorContainerNew}>
                    <View style={styles.separatorLineNew} />
                    <Text style={styles.separatorTextNew}>or login with email</Text>
                    <View style={styles.separatorLineNew} />
                </View>

                {/* Email Input */}
                <View style={styles.inputContainerNew}>
                    <Text style={styles.inputLabel}>Email Address</Text>
                    <View style={[styles.inputWrapper, emailError ? commonStyles.inputError : null]}>
                        <Icon name="email-outline" size={20} color="#666" style={styles.inputIconPro} />
                        <TextInput
                            style={styles.inputFieldNew}
                            placeholder="Enter your email"
                            placeholderTextColor="#999"
                            value={email}
                            onChangeText={(text) => {
                                setEmail(text);
                                setEmailError('');
                            }}
                            keyboardType="email-address"
                            autoCapitalize="none"
                            editable={!loading}
                        />
                    </View>
                    {emailError ? <Text style={commonStyles.errorText}>{emailError}</Text> : null}
                </View>

                {/* Password Input */}
                <View style={styles.inputContainerNew}>
                    <Text style={styles.inputLabel}>Password</Text>
                    <View style={[styles.inputWrapper, passwordError ? commonStyles.inputError : null]}>
                        <Icon name="lock-outline" size={20} color="#666" style={styles.inputIconPro} />
                        <TextInput
                            style={styles.inputFieldNew}
                            placeholder="Enter your password"
                            placeholderTextColor="#999"
                            value={password}
                            onChangeText={(text) => {
                                setPassword(text);
                                setPasswordError('');
                            }}
                            secureTextEntry
                            editable={!loading}
                        />
                    </View>
                    {passwordError ? <Text style={commonStyles.errorText}>{passwordError}</Text> : null}
                </View>

                <TouchableOpacity
                    style={styles.forgotPasswordButtonNew}
                    onPress={handleForgotPassword}
                    disabled={loading}
                >
                    <Text style={styles.forgotPasswordTextNew}>Forgot Password?</Text>
                </TouchableOpacity>

                {/* Login Button */}
                <TouchableOpacity
                    style={[styles.loginButtonNew, loading && commonStyles.loginButtonDisabled]}
                    onPress={handleLogin}
                    activeOpacity={0.8}
                    disabled={loading}
                >
                    {loading ? (
                        <ActivityIndicator color="#fff" />
                    ) : (
                        <Text style={styles.loginButtonTextNew}>Login</Text>
                    )}
                </TouchableOpacity>

                {/* Sign Up Link */}
                <View style={styles.signUpLinkContainerNew}>
                    <Text style={styles.signUpPromptText}>Don't have an account? </Text>
                    <TouchableOpacity
                        onPress={() => navigation.navigate('SignUp')}
                        disabled={loading}
                    >
                        <Text style={styles.signUpLinkTextNew}>Sign Up</Text>
                    </TouchableOpacity>
                </View>
            </ScrollView>
        </SafeAreaView>
    );
}
