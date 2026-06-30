import React, { createContext, useContext, useState, useEffect } from 'react';
import { collection, getDocs, addDoc } from 'firebase/firestore';
import { db } from '../firebase';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Check if session exists in localStorage
    const savedSession = localStorage.getItem('parasight_session');
    if (savedSession) {
      setUser(JSON.parse(savedSession));
    }
    setLoading(false);
  }, []);

  const login = async (email, password) => {
    try {
      // Fetch all users from Firestore and filter client‑side to avoid composite indexes
      const snapshot = await getDocs(collection(db, 'users'));
      const users = snapshot.docs.map((doc) => doc.data());
      const matched = users.find((u) => u.email === email && u.password === password);
      if (matched) {
        const userData = { email: matched.email, role: matched.role || 'User', name: matched.name || '' };
        localStorage.setItem('parasight_session', JSON.stringify(userData));
        setUser(userData);
        return userData;
      } else {
        throw new Error('INVALID CREDENTIALS: Email or password is incorrect');
      }
    } catch (err) {
      throw err;
    }
  };

  // Register a new user and store in Firestore
  const register = async (email, password, name = '') => {
    try {
      // Simple existence check to prevent duplicate emails
      const snapshot = await getDocs(collection(db, 'users'));
      const exists = snapshot.docs.some((doc) => doc.data().email === email);
      if (exists) {
        throw new Error('User already exists with this email');
      }
      const newUser = { email, password, name, role: 'User' };
      await addDoc(collection(db, 'users'), newUser);
      // Auto‑login after registration
      await login(email, password);
      return newUser;
    } catch (err) {
      throw err;
    }
  };

  const logout = () => {
    localStorage.removeItem('parasight_session');
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, register, isAuthenticated: !!user, loading }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
