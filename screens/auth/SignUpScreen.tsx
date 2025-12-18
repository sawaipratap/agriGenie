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
    validateName,
    validatePasswordMatch,
} from '../../utils/ValidationUtils';

interface SignUpScreenProps {
    navigation: any;
}

export default function SignUpScreen({ navigation }: SignUpScreenProps) {
    const { signUp } = useAuth();
    const [name, setName] = React.useState('');
    const [email, setEmail] = React.useState('');
    const [password, setPassword] = React.useState('');
    const [confirmPassword, setConfirmPassword] = React.useState('');
    const [nameError, setNameError] = React.useState('');
    const [emailError, setEmailError] = React.useState('');
    const [passwordError, setPasswordError] = React.useState('');
    const [confirmPasswordError, setConfirmPasswordError] = React.useState('');
    const [loading, setLoading] = React.useState(false);

    const handleSignUp = async () => {
        // Reset errors
        setNameError('');
        setEmailError('');
        setPasswordError('');
        setConfirmPasswordError('');

        // Validate inputs
        const nameValidation = validateName(name);
        const emailValidation = validateEmail(email);
        const passwordValidation = validatePassword(password);
        const passwordMatchValidation = validatePasswordMatch(password, confirmPassword);

        let hasError = false;

        if (!nameValidation.isValid) {
            setNameError(nameValidation.error || '');
            hasError = true;
        }

        if (!emailValidation.isValid) {
            setEmailError(emailValidation.error || '');
            hasError = true;
        }

        if (!passwordValidation.isValid) {
            setPasswordError(passwordValidation.error || '');
            hasError = true;
        }

        if (!passwordMatchValidation.isValid) {
            setConfirmPasswordError(passwordMatchValidation.error || '');
            hasError = true;
        }

        if (hasError) return;

        setLoading(true);
        const result = await signUp(email, password, name);
        setLoading(false);

        if (result.success) {
            Alert.alert(
                'Account Created!',
                'Your account has been created successfully. Please check your email to verify your account.',
                [
                    {
                        text: 'OK',
                        onPress: () => navigation.replace('ModelCheck'),
                    },
                ]
            );
        } else {
            Alert.alert('Sign Up Failed', result.error || 'An error occurred');
        }
    };

    return (
        <SafeAreaView style={styles.loginContainerNew}>
            <StatusBar barStyle="light-content" backgroundColor="#2E7D32" />

            {/* Header Section */}
            <View style={styles.loginHeaderNew}>
                <Text style={styles.loginTitleNew}>Create Account</Text>
                <Text style={styles.loginSubtitleNew}>Join Agri-GENIE today</Text>
            </View>

            <ScrollView
                style={styles.loginScrollNew}
                contentContainerStyle={styles.loginScrollContentNew}
                showsVerticalScrollIndicator={false}
            >
                {/* Social SignUp */}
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
                    <Text style={styles.separatorTextNew}>or sign up with email</Text>
                    <View style={styles.separatorLineNew} />
                </View>

                {/* Name Input */}
                <View style={styles.inputContainerNew}>
                    <Text style={styles.inputLabel}>Full Name</Text>
                    <View style={[styles.inputWrapper, nameError ? commonStyles.inputError : null]}>
                        <Icon name="account-outline" size={20} color="#666" style={styles.inputIconPro} />
                        <TextInput
                            style={styles.inputFieldNew}
                            placeholder="Enter your full name"
                            placeholderTextColor="#999"
                            value={name}
                            onChangeText={(text) => {
                                setName(text);
                                setNameError('');
                            }}
                            autoCapitalize="words"
                            editable={!loading}
                        />
                    </View>
                    {nameError ? <Text style={commonStyles.errorText}>{nameError}</Text> : null}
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
                            placeholder="Create a password"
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

                {/* Confirm Password Input */}
                <View style={styles.inputContainerNew}>
                    <Text style={styles.inputLabel}>Confirm Password</Text>
                    <View style={[styles.inputWrapper, confirmPasswordError ? commonStyles.inputError : null]}>
                        <Icon name="lock-check-outline" size={20} color="#666" style={styles.inputIconPro} />
                        <TextInput
                            style={styles.inputFieldNew}
                            placeholder="Confirm your password"
                            placeholderTextColor="#999"
                            value={confirmPassword}
                            onChangeText={(text) => {
                                setConfirmPassword(text);
                                setConfirmPasswordError('');
                            }}
                            secureTextEntry
                            editable={!loading}
                        />
                    </View>
                    {confirmPasswordError ? <Text style={commonStyles.errorText}>{confirmPasswordError}</Text> : null}
                </View>

                {/* Sign Up Button */}
                <TouchableOpacity
                    style={[styles.loginButtonNew, loading && commonStyles.loginButtonDisabled]}
                    onPress={handleSignUp}
                    activeOpacity={0.8}
                    disabled={loading}
                >
                    {loading ? (
                        <ActivityIndicator color="#fff" />
                    ) : (
                        <Text style={styles.loginButtonTextNew}>Create Account</Text>
                    )}
                </TouchableOpacity>

                {/* Login Link */}
                <View style={styles.signUpLinkContainerNew}>
                    <Text style={styles.signUpPromptText}>Already have an account? </Text>
                    <TouchableOpacity
                        onPress={() => navigation.navigate('Login')}
                        disabled={loading}
                    >
                        <Text style={styles.signUpLinkTextNew}>Login</Text>
                    </TouchableOpacity>
                </View>
            </ScrollView>
        </SafeAreaView>
    );
}
