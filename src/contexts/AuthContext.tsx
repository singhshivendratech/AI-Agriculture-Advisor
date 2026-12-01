import React, { createContext, useContext, useEffect, useState } from 'react';
import { onAuthStateChanged, type User } from 'firebase/auth';
import { doc, getDoc, serverTimestamp, setDoc, updateDoc } from 'firebase/firestore';
import {
  auth,
  db,
  handleFirestoreError,
  OperationType,
  signInWithGoogle,
  signOutUser,
} from '../lib/firebase';
import type { Language, UserProfile } from '../types/agriculture';

interface AuthContextValue {
  user: User | null;
  profile: UserProfile | null;
  authReady: boolean;
  signingIn: boolean;
  authError: string | null;
  signIn: () => Promise<void>;
  signOut: () => Promise<void>;
  updatePreferences: (prefs: { preferredLanguage?: Language; defaultState?: string }) => Promise<void>;
}

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [authReady, setAuthReady] = useState(false);
  const [signingIn, setSigningIn] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
      setUser(firebaseUser);
      if (!firebaseUser) {
        setProfile(null);
        setAuthReady(true);
        return;
      }

      const userPath = `users/${firebaseUser.uid}`;
      try {
        const userRef = doc(db, 'users', firebaseUser.uid);
        const snap = await getDoc(userRef);

        if (snap.exists()) {
          const data = snap.data();
          setProfile({
            uid: firebaseUser.uid,
            displayName: String(data.displayName || firebaseUser.displayName || 'Farmer'),
            email: String(data.email || firebaseUser.email || ''),
            preferredLanguage: data.preferredLanguage === 'hi' ? 'hi' : 'en',
            defaultState: typeof data.defaultState === 'string' ? data.defaultState : '',
          });
        } else {
          const newProfile = {
            uid: firebaseUser.uid,
            displayName: (firebaseUser.displayName || 'Farmer').slice(0, 120),
            email: (firebaseUser.email || '').slice(0, 200),
            preferredLanguage: 'en' as Language,
            defaultState: '',
            createdAt: serverTimestamp(),
            updatedAt: serverTimestamp(),
          };
          await setDoc(userRef, newProfile);
          setProfile({
            uid: newProfile.uid,
            displayName: newProfile.displayName,
            email: newProfile.email,
            preferredLanguage: 'en',
            defaultState: '',
          });
        }
      } catch (err) {
        console.error('Failed to sync user profile:', err);
        setProfile({
          uid: firebaseUser.uid,
          displayName: firebaseUser.displayName || 'Farmer',
          email: firebaseUser.email || '',
          preferredLanguage: 'en',
          defaultState: '',
        });
      } finally {
        setAuthReady(true);
      }

      void userPath;
    });

    return () => unsubscribe();
  }, []);

  const signIn = async () => {
    setSigningIn(true);
    setAuthError(null);
    try {
      await signInWithGoogle();
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Sign-in could not be completed.';
      if (!msg.includes('popup-closed-by-user')) {
        setAuthError(msg);
      }
    } finally {
      setSigningIn(false);
    }
  };

  const signOut = async () => {
    setAuthError(null);
    await signOutUser();
  };

  const updatePreferences = async (prefs: { preferredLanguage?: Language; defaultState?: string }) => {
    if (!user) return;
    const userPath = `users/${user.uid}`;
    const userRef = doc(db, 'users', user.uid);
    const nextLang = prefs.preferredLanguage ?? profile?.preferredLanguage ?? 'en';
    const nextState = (prefs.defaultState ?? profile?.defaultState ?? '').trim().slice(0, 100);

    try {
      await updateDoc(userRef, {
        preferredLanguage: nextLang,
        defaultState: nextState,
        updatedAt: serverTimestamp(),
      });
      setProfile((prev) =>
        prev
          ? { ...prev, preferredLanguage: nextLang, defaultState: nextState }
          : {
              uid: user.uid,
              displayName: user.displayName || 'Farmer',
              email: user.email || '',
              preferredLanguage: nextLang,
              defaultState: nextState,
            }
      );
    } catch (err) {
      handleFirestoreError(err, OperationType.UPDATE, userPath);
    }
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        profile,
        authReady,
        signingIn,
        authError,
        signIn,
        signOut,
        updatePreferences,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error('useAuth must be used inside AuthProvider');
  }
  return ctx;
}
