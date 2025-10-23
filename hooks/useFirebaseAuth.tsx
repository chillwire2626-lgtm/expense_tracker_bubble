import React, { createContext, useContext, useEffect, useState, ReactNode } from 'react';
import { auth, firestore } from '../lib/firebase';
import { User, AuthState } from '../types';

interface AuthContextType {
  authState: AuthState;
  login: (email: string, password: string) => Promise<void>;
  register: (email: string, password: string, name?: string) => Promise<void>;
  logout: () => Promise<void>;
  resetPassword: (email: string) => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

interface AuthProviderProps {
  children: ReactNode;
}

export const AuthProvider: React.FC<AuthProviderProps> = ({ children }) => {
  const [authState, setAuthState] = useState<AuthState>({
    user: null,
    isAuthenticated: false,
    isLoading: true,
  });

  useEffect(() => {
    const unsubscribe = auth().onAuthStateChanged(async (firebaseUser) => {
      if (firebaseUser) {
        // User is signed in
        const user: User = {
          id: firebaseUser.uid,
          uid: firebaseUser.uid,
          email: firebaseUser.email || '',
          name: firebaseUser.displayName || undefined,
          displayName: firebaseUser.displayName || undefined,
        };

        // Get additional user data from Firestore if needed
        try {
          const userDoc = await firestore().collection('users').doc(firebaseUser.uid).get();
          if (userDoc.exists()) {
            const userData = userDoc.data();
            user.name = userData?.name || user.name;
          }
        } catch (error) {
          console.error('Error fetching user data:', error);
        }

        setAuthState({
          user,
          isAuthenticated: true,
          isLoading: false,
        });
      } else {
        // User is signed out
        setAuthState({
          user: null,
          isAuthenticated: false,
          isLoading: false,
        });
      }
    });

    return unsubscribe;
  }, []);

  const login = async (email: string, password: string): Promise<void> => {
    try {
      setAuthState(prev => ({ ...prev, isLoading: true }));
      await auth().signInWithEmailAndPassword(email, password);
      // Auth state will be updated by the onAuthStateChanged listener
    } catch (error: any) {
      setAuthState(prev => ({ ...prev, isLoading: false }));
      throw new Error(error.message || 'Login failed');
    }
  };

  const register = async (email: string, password: string, name?: string): Promise<void> => {
    try {
      setAuthState(prev => ({ ...prev, isLoading: true }));
      const userCredential = await auth().createUserWithEmailAndPassword(email, password);
      
      // Update display name
      if (name && userCredential.user) {
        await userCredential.user.updateProfile({
          displayName: name,
        });
      }

      // Create user document in Firestore
      if (userCredential.user) {
        await firestore().collection('users').doc(userCredential.user.uid).set({
          email,
          name: name || '',
          createdAt: firestore.FieldValue.serverTimestamp(),
        });
      }
      
      // Auth state will be updated by the onAuthStateChanged listener
    } catch (error: any) {
      setAuthState(prev => ({ ...prev, isLoading: false }));
      throw new Error(error.message || 'Registration failed');
    }
  };

  const logout = async (): Promise<void> => {
    try {
      await auth().signOut();
      // Auth state will be updated by the onAuthStateChanged listener
    } catch (error: any) {
      throw new Error(error.message || 'Logout failed');
    }
  };

  const resetPassword = async (email: string): Promise<void> => {
    try {
      await auth().sendPasswordResetEmail(email);
    } catch (error: any) {
      throw new Error(error.message || 'Password reset failed');
    }
  };

  const value: AuthContextType = {
    authState,
    login,
    register,
    logout,
    resetPassword,
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};

export const useFirebaseAuth = (): AuthContextType => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useFirebaseAuth must be used within an AuthProvider');
  }
  return context;
};
