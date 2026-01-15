// frontend/src/context/AuthContext.js

import React, { useContext, useState, useEffect } from 'react';
import { onAuthStateChanged } from "firebase/auth";
import { auth } from '../firebase';

const AuthContext = React.createContext();

export function useAuth() {
  return useContext(AuthContext);
}

export function AuthProvider({ children }) {
  const [currentUser, setCurrentUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Yeh listener user ke auth state mein badlav par fire hota hai
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      if (user) {
        // Naya Step: User ka ID token get karein taaki woh refresh ho jaaye
        await user.getIdToken(true); 
      }
      setCurrentUser(user);
      setLoading(false);
    });

    return unsubscribe; // Cleanup the listener
  }, []);

  const value = {
    currentUser,
    loading
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}