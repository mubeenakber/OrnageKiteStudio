import React, { createContext, useContext, useEffect, useState } from 'react';
import {
  onAuthStateChanged,
  signInWithPopup,
  signOut,
  User,
} from 'firebase/auth';
import {
  collection,
  doc,
  getDoc,
  onSnapshot,
  orderBy,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
  where,
} from 'firebase/firestore';
import {
  auth,
  db,
  googleAuthProvider,
  handleFirestoreError,
  OperationType,
} from '../lib/firebase';

export const ADMIN_EMAIL = 'khanmati865@gmail.com';

export interface UserProfileData {
  uid: string;
  displayName: string;
  photoURL?: string;
  preferredCurrency: 'PKR' | 'USD';
  savedPackageIds?: string[];
}

export interface PersistedUserSubmission {
  id: string;
  uid: string;
  type: 'package_finder' | 'package-finder' | 'client-onboarding' | 'client_onboarding';
  stage: 'launch' | 'grow' | 'outsource' | 'audit';
  disciplines: string[];
  timeline?: string;
  budgetRange?: string;
  name: string;
  email: string;
  company?: string;
  brief?: string;
  recommendedPackage?: string;
  estimatedBudget?: string;
  turnaround?: string;
  status: 'new' | 'contacted' | 'scoped' | 'in_progress';
  createdAt?: any;
  updatedAt?: any;
}

interface AuthContextValue {
  user: User | null;
  authReady: boolean;
  isSigningIn: boolean;
  isAdminUser: boolean;
  userProfile: UserProfileData | null;
  userSubmissions: PersistedUserSubmission[];
  signInWithGoogle: () => Promise<User | null>;
  signOutUser: () => Promise<void>;
  updatePreferredCurrency: (currency: 'PKR' | 'USD') => Promise<void>;
  toggleSavedPackage: (packageId: string) => Promise<void>;
  saveSubmissionToFirestore: (payload: {
    id?: string;
    type: 'package_finder' | 'package-finder' | 'client-onboarding' | 'client_onboarding';
    stage: 'launch' | 'grow' | 'outsource' | 'audit';
    disciplines?: string[];
    timeline?: string;
    budgetRange?: string;
    name: string;
    email: string;
    company?: string;
    brief?: string;
    recommendedPackage?: string;
    estimatedBudget?: string;
    turnaround?: string;
  }) => Promise<void>;
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

// In-memory ID token storage (never localStorage)
let currentInMemoryIdToken: string | null = null;

export function getInMemoryIdToken(): string | null {
  return currentInMemoryIdToken;
}

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [authReady, setAuthReady] = useState(false);
  const [isSigningIn, setIsSigningIn] = useState(false);
  const [userProfile, setUserProfile] = useState<UserProfileData | null>(null);
  const [userSubmissions, setUserSubmissions] = useState<PersistedUserSubmission[]>([]);

  const isAdminUser = Boolean(
    user && user.emailVerified && user.email === ADMIN_EMAIL
  );

  useEffect(() => {
    let unsubProfile: (() => void) | null = null;
    let unsubSubmissions: (() => void) | null = null;

    const unsubscribeAuth = onAuthStateChanged(auth, async (firebaseUser) => {
      if (unsubProfile) {
        unsubProfile();
        unsubProfile = null;
      }
      if (unsubSubmissions) {
        unsubSubmissions();
        unsubSubmissions = null;
      }

      setUser(firebaseUser);

      if (!firebaseUser) {
        currentInMemoryIdToken = null;
        setUserProfile(null);
        setUserSubmissions([]);
        setAuthReady(true);
        return;
      }

      try {
        currentInMemoryIdToken = await firebaseUser.getIdToken();
      } catch (err) {
        console.error('Failed to retrieve Firebase ID token:', err);
        currentInMemoryIdToken = null;
      }

      const userDocPath = `users/${firebaseUser.uid}`;
      const privateDocPath = `users/${firebaseUser.uid}/private/info`;

      // Ensure user profile & isolated private PII documents exist cleanly
      if (firebaseUser.emailVerified) {
        try {
          const userRef = doc(db, 'users', firebaseUser.uid);
          const snap = await getDoc(userRef);
          if (!snap.exists()) {
            const safeName = (firebaseUser.displayName || 'Studio Client').trim().slice(0, 120) || 'Studio Client';
            const profilePayload: Record<string, any> = {
              uid: firebaseUser.uid,
              displayName: safeName,
              preferredCurrency: 'PKR',
              savedPackageIds: [],
              createdAt: serverTimestamp(),
              updatedAt: serverTimestamp(),
            };
            if (firebaseUser.photoURL) {
              profilePayload.photoURL = firebaseUser.photoURL.slice(0, 500);
            }
            await setDoc(userRef, profilePayload);
          }

          const privateRef = doc(db, 'users', firebaseUser.uid, 'private', 'info');
          const privateSnap = await getDoc(privateRef);
          if (!privateSnap.exists()) {
            await setDoc(privateRef, {
              uid: firebaseUser.uid,
              email: (firebaseUser.email || 'client@orangekite.studio').slice(0, 254),
              createdAt: serverTimestamp(),
              updatedAt: serverTimestamp(),
            });
          }
        } catch (error) {
          handleFirestoreError(error, OperationType.WRITE, userDocPath);
        }
      }

      // Attach onSnapshot listener only after auth is resolved and user is authenticated
      unsubProfile = onSnapshot(
        doc(db, 'users', firebaseUser.uid),
        (snapshot) => {
          if (snapshot.exists()) {
            const data = snapshot.data();
            setUserProfile({
              uid: data.uid,
              displayName: data.displayName,
              photoURL: data.photoURL,
              preferredCurrency: data.preferredCurrency === 'USD' ? 'USD' : 'PKR',
              savedPackageIds: Array.isArray(data.savedPackageIds) ? data.savedPackageIds : [],
            });
          }
        },
        (error) => {
          handleFirestoreError(error, OperationType.GET, userDocPath);
        }
      );

      const submissionsPath = `users/${firebaseUser.uid}/submissions`;
      const submissionsQuery = query(
        collection(db, submissionsPath),
        where('uid', '==', firebaseUser.uid),
        orderBy('createdAt', 'desc')
      );

      unsubSubmissions = onSnapshot(
        submissionsQuery,
        (snapshot) => {
          const items: PersistedUserSubmission[] = snapshot.docs.map((d) => ({
            ...(d.data() as PersistedUserSubmission),
            id: d.id,
          }));
          setUserSubmissions(items);
        },
        (error) => {
          handleFirestoreError(error, OperationType.LIST, submissionsPath);
        }
      );

      setAuthReady(true);
    });

    return () => {
      unsubscribeAuth();
      if (unsubProfile) unsubProfile();
      if (unsubSubmissions) unsubSubmissions();
    };
  }, []);

  const signInWithGoogle = async (): Promise<User | null> => {
    setIsSigningIn(true);
    try {
      const result = await signInWithPopup(auth, googleAuthProvider);
      currentInMemoryIdToken = await result.user.getIdToken();
      return result.user;
    } catch (error) {
      console.error('Google Sign-In failed:', error);
      return null;
    } finally {
      setIsSigningIn(false);
    }
  };

  const signOutUser = async () => {
    try {
      await signOut(auth);
      currentInMemoryIdToken = null;
      setUserProfile(null);
      setUserSubmissions([]);
    } catch (error) {
      console.error('Sign out error:', error);
    }
  };

  const updatePreferredCurrency = async (currency: 'PKR' | 'USD') => {
    if (!user || !user.emailVerified) return;
    const path = `users/${user.uid}`;
    try {
      await updateDoc(doc(db, 'users', user.uid), {
        preferredCurrency: currency,
        updatedAt: serverTimestamp(),
      });
    } catch (error) {
      handleFirestoreError(error, OperationType.UPDATE, path);
    }
  };

  const toggleSavedPackage = async (packageId: string) => {
    if (!user || !user.emailVerified) return;
    const path = `users/${user.uid}`;
    const existing = userProfile?.savedPackageIds || [];
    const exists = existing.includes(packageId);
    const updated = exists
      ? existing.filter((id) => id !== packageId)
      : [...existing, packageId].slice(0, 10);

    try {
      await updateDoc(doc(db, 'users', user.uid), {
        savedPackageIds: updated,
        updatedAt: serverTimestamp(),
      });
    } catch (error) {
      handleFirestoreError(error, OperationType.UPDATE, path);
    }
  };

  const saveSubmissionToFirestore: AuthContextValue['saveSubmissionToFirestore'] = async (
    payload
  ) => {
    if (!user || !user.emailVerified) return;
    const cleanId = (payload.id || `sub_${Date.now()}`)
      .replace(/[^a-zA-Z0-9_\-]/g, '_')
      .slice(0, 128);
    const path = `users/${user.uid}/submissions/${cleanId}`;

    const sanitizedDisciplines = (payload.disciplines || [])
      .slice(0, 10)
      .map((d) => String(d).slice(0, 120));

    const docData: Record<string, any> = {
      id: cleanId,
      uid: user.uid,
      type: payload.type,
      stage: payload.stage || 'launch',
      disciplines: sanitizedDisciplines,
      timeline: (payload.timeline || 'Standard').slice(0, 120),
      budgetRange: (payload.budgetRange || 'Retained Scope').slice(0, 120),
      name: (payload.name || user.displayName || 'Studio Client').trim().slice(0, 120) || 'Studio Client',
      email: (payload.email || user.email || 'client@orangekite.studio').trim().slice(0, 254),
      company: (payload.company || '').trim().slice(0, 160),
      brief: (payload.brief || '').trim().slice(0, 4000),
      recommendedPackage: (payload.recommendedPackage || 'Custom Scoping').slice(0, 240),
      estimatedBudget: (payload.estimatedBudget || 'Custom Quote').slice(0, 120),
      turnaround: (payload.turnaround || '4 - 6 Weeks').slice(0, 120),
      status: 'new',
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    };

    try {
      await setDoc(doc(db, 'users', user.uid, 'submissions', cleanId), docData);
    } catch (error) {
      handleFirestoreError(error, OperationType.CREATE, path);
    }
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        authReady,
        isSigningIn,
        isAdminUser,
        userProfile,
        userSubmissions,
        signInWithGoogle,
        signOutUser,
        updatePreferredCurrency,
        toggleSavedPackage,
        saveSubmissionToFirestore,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return ctx;
}
