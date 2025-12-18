import auth, { FirebaseAuthTypes } from '@react-native-firebase/auth';
import { getFirebaseErrorMessage } from '../config/firebase.config';

export interface AuthUser {
    uid: string;
    email: string | null;
    displayName: string | null;
    photoURL: string | null;
    emailVerified: boolean;
}

export interface AuthResult {
    success: boolean;
    user?: AuthUser;
    error?: string;
}

/**
 * Authentication Service
 * Handles all Firebase authentication operations
 */
class AuthService {
    /**
     * Convert Firebase user to our AuthUser type
     */
    private formatUser(firebaseUser: FirebaseAuthTypes.User): AuthUser {
        return {
            uid: firebaseUser.uid,
            email: firebaseUser.email,
            displayName: firebaseUser.displayName,
            photoURL: firebaseUser.photoURL,
            emailVerified: firebaseUser.emailVerified,
        };
    }

    /**
     * Get current authenticated user
     */
    getCurrentUser(): AuthUser | null {
        const currentUser = auth().currentUser;
        return currentUser ? this.formatUser(currentUser) : null;
    }

    /**
     * Sign up with email and password
     */
    async signUp(
        email: string,
        password: string,
        displayName?: string
    ): Promise<AuthResult> {
        try {
            const userCredential = await auth().createUserWithEmailAndPassword(
                email.trim(),
                password
            );

            // Update display name if provided
            if (displayName && userCredential.user) {
                await userCredential.user.updateProfile({
                    displayName: displayName.trim(),
                });
            }

            // Send email verification
            await userCredential.user?.sendEmailVerification();

            return {
                success: true,
                user: this.formatUser(userCredential.user),
            };
        } catch (error: any) {
            console.error('SignUp Error:', error);
            return {
                success: false,
                error: getFirebaseErrorMessage(error.code),
            };
        }
    }

    /**
     * Sign in with email and password
     */
    async signIn(email: string, password: string): Promise<AuthResult> {
        try {
            const userCredential = await auth().signInWithEmailAndPassword(
                email.trim(),
                password
            );

            return {
                success: true,
                user: this.formatUser(userCredential.user),
            };
        } catch (error: any) {
            console.error('SignIn Error:', error);
            return {
                success: false,
                error: getFirebaseErrorMessage(error.code),
            };
        }
    }

    /**
     * Sign out
     */
    async signOut(): Promise<AuthResult> {
        try {
            await auth().signOut();
            return { success: true };
        } catch (error: any) {
            console.error('SignOut Error:', error);
            return {
                success: false,
                error: 'Failed to sign out. Please try again.',
            };
        }
    }

    /**
     * Send password reset email
     */
    async resetPassword(email: string): Promise<AuthResult> {
        try {
            await auth().sendPasswordResetEmail(email.trim());
            return {
                success: true,
            };
        } catch (error: any) {
            console.error('Password Reset Error:', error);
            return {
                success: false,
                error: getFirebaseErrorMessage(error.code),
            };
        }
    }

    /**
     * Update user profile
     */
    async updateProfile(updates: {
        displayName?: string;
        photoURL?: string;
    }): Promise<AuthResult> {
        try {
            const currentUser = auth().currentUser;
            if (!currentUser) {
                return {
                    success: false,
                    error: 'No user is currently signed in.',
                };
            }

            await currentUser.updateProfile(updates);
            return {
                success: true,
                user: this.formatUser(currentUser),
            };
        } catch (error: any) {
            console.error('Update Profile Error:', error);
            return {
                success: false,
                error: 'Failed to update profile. Please try again.',
            };
        }
    }

    /**
     * Listen to authentication state changes
     */
    onAuthStateChanged(
        callback: (user: AuthUser | null) => void
    ): () => void {
        return auth().onAuthStateChanged((firebaseUser) => {
            if (firebaseUser) {
                callback(this.formatUser(firebaseUser));
            } else {
                callback(null);
            }
        });
    }

    /**
     * Send email verification
     */
    async sendEmailVerification(): Promise<AuthResult> {
        try {
            const currentUser = auth().currentUser;
            if (!currentUser) {
                return {
                    success: false,
                    error: 'No user is currently signed in.',
                };
            }

            await currentUser.sendEmailVerification();
            return {
                success: true,
            };
        } catch (error: any) {
            console.error('Send Email Verification Error:', error);
            return {
                success: false,
                error: 'Failed to send verification email. Please try again.',
            };
        }
    }
}

export default new AuthService();
