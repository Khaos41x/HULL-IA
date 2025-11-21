'use client';
import { useEffect, useState } from 'react';
import { onAuthStateChanged, type User } from 'firebase/auth';
import { useAuth } from '../provider';
import { doc, setDoc, getDoc, serverTimestamp } from 'firebase/firestore';
import { useFirestore } from '..';

export function useUser() {
  const [user, setUser] = useState<User | null>(null);
  const auth = useAuth();
  const firestore = useFirestore();

  useEffect(() => {
    if (!auth || !firestore) return;

    const unsubscribe = onAuthStateChanged(auth, async (authUser) => {
      if (authUser) {
        const userRef = doc(firestore, 'users', authUser.uid);
        const userSnap = await getDoc(userRef);
        if (!userSnap.exists()) {
          // This case is for initial creation via Google or other providers
          // Email/password creation is handled on the signup form
          await setDoc(userRef, {
            uid: authUser.uid,
            email: authUser.email,
            displayName: authUser.displayName,
            photoURL: authUser.photoURL,
            createdAt: serverTimestamp(),
            lastLogin: serverTimestamp(),
            authProvider: authUser.providerData[0]?.providerId || 'password',
          }, { merge: true });
        } else {
          // Update last login time for existing users
          await setDoc(userRef, { lastLogin: serverTimestamp() }, { merge: true });
        }
        setUser(authUser);
      } else {
        setUser(null);
      }
    });

    return () => unsubscribe();
  }, [auth, firestore]);

  return user;
}
