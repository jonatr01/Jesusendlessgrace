"use client";

import React, { createContext, useContext, useState, useEffect } from "react";

// Define the User Profile interface
export interface UserProfile {
    name: string;
    email: string;
    xp: number;
    streak: number;
    gems: number;
    hearts: number;
    maxHearts: number;
    completedLessons: string[]; // IDs of completed lessons
}

interface AuthContextType {
    user: UserProfile | null;
    isLoading: boolean;
    login: (email: string) => void;
    logout: () => void;
    updateUser: (updates: Partial<UserProfile>) => void;
    refillHearts: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

const DEFAULT_USER: UserProfile = {
    name: "Disciple",
    email: "",
    xp: 0,
    streak: 0,
    gems: 0,
    hearts: 5,
    maxHearts: 5,
    completedLessons: [],
};

// Key for localStorage
const STORAGE_KEY = "jeg_user_v1";

export function AuthProvider({ children }: { children: React.ReactNode }) {
    const [user, setUser] = useState<UserProfile | null>(null);
    const [isLoading, setIsLoading] = useState(true);

    // Load from storage on mount
    useEffect(() => {
        const stored = localStorage.getItem(STORAGE_KEY);
        // Defer state update to next tick to avoid cascading render warning
        setTimeout(() => {
            if (stored) {
                try {
                    setUser(JSON.parse(stored));
                } catch (e) {
                    console.error("Failed to parse user data", e);
                }
            }
            setIsLoading(false);
        }, 0);
    }, []);

    // Save to storage on change
    useEffect(() => {
        if (user) {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(user));
        }
    }, [user]);

    const login = (email: string) => {
        // Determine a name from email if needed, or default
        const name = email.split("@")[0] || "Disciple";

        // Simulate API delay
        setTimeout(() => {
            // If retrieving existing user mock or creating new
            const newUser = { ...DEFAULT_USER, email, name, streak: 1, hearts: 5 };
            setUser(newUser);
        }, 500);
    };

    const logout = () => {
        setUser(null);
        localStorage.removeItem(STORAGE_KEY);
    };

    const updateUser = (updates: Partial<UserProfile>) => {
        setUser((prev) => (prev ? { ...prev, ...updates } : null));
    };

    const refillHearts = () => {
        updateUser({ hearts: 5 });
    };

    return (
        <AuthContext.Provider
            value={{
                user,
                isLoading,
                login,
                logout,
                updateUser,
                refillHearts,
            }}
        >
            {children}
        </AuthContext.Provider>
    );
}

export function useAuth() {
    const context = useContext(AuthContext);
    if (context === undefined) {
        throw new Error("useAuth must be used within an AuthProvider");
    }
    return context;
}
