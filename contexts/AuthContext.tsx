import React, { createContext, useState, useEffect, useContext } from 'react';
import AuthService, { AuthUser, AuthResult } from '../services/AuthService';

interface AuthContextType {
    user: AuthUser | null;
    loading: boolean;
    signUp: (email: string, password: string, displayName?: string) => Promise<AuthResult>;
    signIn: (email: string, password: string) => Promise<AuthResult>;
    signOut: () => Promise<AuthResult>;
    resetPassword: (email: string) => Promise<AuthResult>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [user, setUser] = useState<AuthUser | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        // Subscribe to authentication state changes
        const unsubscribe = AuthService.onAuthStateChanged((authUser) => {
            setUser(authUser);
            setLoading(false);
        });

        // Cleanup subscription on unmount
        return unsubscribe;
    }, []);

    const signUp = async (
        email: string,
        password: string,
        displayName?: string
    ): Promise<AuthResult> => {
        const result = await AuthService.signUp(email, password, displayName);
        if (result.success && result.user) {
            setUser(result.user);
        }
        return result;
    };

    const signIn = async (email: string, password: string): Promise<AuthResult> => {
        const result = await AuthService.signIn(email, password);
        if (result.success && result.user) {
            setUser(result.user);
        }
        return result;
    };

    const signOut = async (): Promise<AuthResult> => {
        const result = await AuthService.signOut();
        if (result.success) {
            setUser(null);
        }
        return result;
    };

    const resetPassword = async (email: string): Promise<AuthResult> => {
        return await AuthService.resetPassword(email);
    };

    const value = {
        user,
        loading,
        signUp,
        signIn,
        signOut,
        resetPassword,
    };

    return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

/**
 * Hook to use authentication context
 */
export const useAuth = (): AuthContextType => {
    const context = useContext(AuthContext);
    if (context === undefined) {
        throw new Error('useAuth must be used within an AuthProvider');
    }
    return context;
};
