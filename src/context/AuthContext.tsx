import AsyncStorage from '@react-native-async-storage/async-storage';
import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { AuthActionResult, AuthUser, RegisteredUser } from '../types/auth';

type AuthContextValue = {
  user: AuthUser | null;
  loading: boolean;
  login: (email: string, password: string) => Promise<AuthActionResult>;
  signup: (name: string, email: string, password: string) => Promise<AuthActionResult>;
  logout: () => Promise<void>;
};

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

const STORAGE_KEYS = {
  user: 'auth_user',
  users: 'auth_users',
};

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [users, setUsers] = useState<RegisteredUser[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const bootstrap = async () => {
      try {
        const [storedUser, storedUsers] = await Promise.all([
          AsyncStorage.getItem(STORAGE_KEYS.user),
          AsyncStorage.getItem(STORAGE_KEYS.users),
        ]);

        if (storedUser) {
          setUser(JSON.parse(storedUser));
        }

        if (storedUsers) {
          setUsers(JSON.parse(storedUsers));
        }
      } finally {
        setLoading(false);
      }
    };

    bootstrap();
  }, []);

  const login = async (email: string, password: string): Promise<AuthActionResult> => {
    const normalizedEmail = email.trim().toLowerCase();
    const foundUser = users.find(
      (existingUser) =>
        existingUser.email.toLowerCase() === normalizedEmail && existingUser.password === password
    );

    if (!foundUser) {
      return { success: false, error: 'Incorrect credentials.' };
    }

    const safeUser: AuthUser = { name: foundUser.name, email: foundUser.email };
    setUser(safeUser);
    await AsyncStorage.setItem(STORAGE_KEYS.user, JSON.stringify(safeUser));
    return { success: true };
  };

  const signup = async (name: string, email: string, password: string): Promise<AuthActionResult> => {
    const normalizedEmail = email.trim().toLowerCase();
    const alreadyExists = users.some(
      (existingUser) => existingUser.email.toLowerCase() === normalizedEmail
    );

    if (alreadyExists) {
      return { success: false, error: 'An account with this email already exists.' };
    }

    const newRecord: RegisteredUser = {
      name: name.trim(),
      email: normalizedEmail,
      password,
    };

    const updatedUsers = [...users, newRecord];
    setUsers(updatedUsers);
    await AsyncStorage.setItem(STORAGE_KEYS.users, JSON.stringify(updatedUsers));

    const safeUser: AuthUser = { name: newRecord.name, email: newRecord.email };
    setUser(safeUser);
    await AsyncStorage.setItem(STORAGE_KEYS.user, JSON.stringify(safeUser));

    return { success: true };
  };

  const logout = async () => {
    setUser(null);
    await AsyncStorage.removeItem(STORAGE_KEYS.user);
  };

  const value = useMemo(
    () => ({
      user,
      loading,
      login,
      signup,
      logout,
    }),
    [user, loading, users]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider.');
  }
  return context;
}
