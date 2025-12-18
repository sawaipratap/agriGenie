/**
 * Firebase Configuration
 * 
 * IMPORTANT: Replace these placeholder values with your actual Firebase project credentials
 * 
 * To get your Firebase config:
 * 1. Go to https://console.firebase.google.com/
 * 2. Create a new project or select existing one
 * 3. Add an Android app and iOS app to your project
 * 4. Download the config files:
 *    - google-services.json (Android) -> place in android/app/
 *    - GoogleService-Info.plist (iOS) -> place in ios/
 * 5. Copy the Firebase config from the Firebase console and paste below
 */

export const firebaseConfig = {
    // WEB CONFIGURATION (Optional - if you need web support)
    // You can find this in Firebase Console -> Project Settings -> General -> Your apps -> Web app
    apiKey: "YOUR_API_KEY",
    authDomain: "YOUR_PROJECT_ID.firebaseapp.com",
    projectId: "YOUR_PROJECT_ID",
    storageBucket: "YOUR_PROJECT_ID.appspot.com",
    messagingSenderId: "YOUR_MESSAGING_SENDER_ID",
    appId: "YOUR_APP_ID",

    // Optional: Measurement ID for Google Analytics
    measurementId: "YOUR_MEASUREMENT_ID"
};

/**
 * Firebase authentication error messages
 * Convert Firebase error codes to user-friendly messages
 */
export const getFirebaseErrorMessage = (errorCode: string): string => {
    switch (errorCode) {
        case 'auth/email-already-in-use':
            return 'This email is already registered. Please login instead.';
        case 'auth/invalid-email':
            return 'Invalid email address.';
        case 'auth/operation-not-allowed':
            return 'Email/password sign-in is not enabled. Please contact support.';
        case 'auth/weak-password':
            return 'Password is too weak. Please use a stronger password.';
        case 'auth/user-disabled':
            return 'This account has been disabled. Please contact support.';
        case 'auth/user-not-found':
            return 'No account found with this email.';
        case 'auth/wrong-password':
            return 'Incorrect password. Please try again.';
        case 'auth/invalid-credential':
            return 'Invalid email or password.';
        case 'auth/network-request-failed':
            return 'Network error. Please check your internet connection.';
        case 'auth/too-many-requests':
            return 'Too many failed attempts. Please try again later.';
        default:
            return 'An error occurred. Please try again.';
    }
};
