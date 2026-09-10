import { useEffect, useState } from 'react';
import { onAuthStateChanged, User as FirebaseUser } from 'firebase/auth';
import { doc, getDoc, updateDoc, setDoc } from 'firebase/firestore';
import { auth, db } from '../firebase/config';
import { User, Role } from '../types';

export function useAuth() {
  const [user, setUser] = useState<User | null>(null);
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);
  const [isLoading, setIsLoading] = useState<boolean>(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (firebaseUser: FirebaseUser | null) => {
      if (firebaseUser) {
        try {
          const docRef = doc(db, 'users', firebaseUser.uid);
          const docSnap = await getDoc(docRef);
          
          if (docSnap.exists()) {
            const userData = docSnap.data();
            let userRole = (userData.role as string)?.toUpperCase() as Role || 'USER';
            
            // Auto-promote special user to ADMIN
            if ((firebaseUser.email?.toLowerCase() === 'suyogganjave44@gmail.com' || firebaseUser.email?.toLowerCase() === 'admin12@gmail.com') && userRole !== 'ADMIN') {
              userRole = 'ADMIN';
              await updateDoc(docRef, { role: 'ADMIN' });
            }
            
            setUser({
              uid: firebaseUser.uid,
              name: userData.name || firebaseUser.displayName || 'User',
              email: firebaseUser.email || '',
              role: userRole,
              location: userData.location || ''
            });
            setIsAuthenticated(true);
          } else {
            // Fallback for guest or new user without doc
            let fallbackRole = 'USER';
            if (firebaseUser.email?.toLowerCase() === 'suyogganjave44@gmail.com' || firebaseUser.email?.toLowerCase() === 'admin12@gmail.com') {
              fallbackRole = 'ADMIN';
              // Optionally create the doc here
              try {
                
                await setDoc(docRef, {
                  uid: firebaseUser.uid,
                  name: firebaseUser.displayName || 'Admin',
                  email: firebaseUser.email,
                  role: 'ADMIN',
                  createdAt: new Date().toISOString(),
                  location: ''
                });
              } catch(e) { console.log(e); }
            }
            
            setUser({
              uid: firebaseUser.uid,
              name: firebaseUser.displayName || 'Guest User',
              email: firebaseUser.email || '',
              role: fallbackRole as Role,
              location: ''
            });
            setIsAuthenticated(true);
          }
        } catch (error) {
          console.error("Error fetching user data:", error);
          setUser(null);
          setIsAuthenticated(false);
        }
      } else {
        setUser(null);
        setIsAuthenticated(false);
      }
      setIsLoading(false);
    });

    return () => unsubscribe();
  }, []);

  const logout = () => {
    auth.signOut();
  };

  // For compatibility with the guest login in SplashScreen
  const login = (mockUser: User) => {
    setUser(mockUser);
    setIsAuthenticated(true);
  };

  return { user, isAuthenticated, isLoading, logout, login };
}
