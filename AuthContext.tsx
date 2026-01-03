'use client';

import { auth } from "@/lib/firebase";
import { createContext, useContext, useEffect, useState } from "react";
import { onAuthStateChanged, signOut, User } from "firebase/auth";
import { jwtDecode } from "jwt-decode";

interface AuthContextType {
    user: User | null;
    tokenExpiry: Date | null;
    isExpired: boolean;
    loading: boolean;
    logout: () => void;
}

const AuthContext = createContext<AuthContextType>({
    user: null,
    tokenExpiry: null,
    isExpired: false,
    loading: true,
    logout: () => {},
});

// Session duration limit (in milliseconds)
const MAX_SESSION_DURATION_MS = 60 * 60 * 1000; // 1 hour

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
    const [user, setUser] = useState<User | null>(null);
    const [tokenExpiry, setTokenExpiry] = useState<Date | null>(null);
    const [isExpired, setIsExpired] = useState(false);
    const [loading, setLoading] = useState(true);

    const logout = () => {
        signOut(auth);
        setUser(null);
        setTokenExpiry(null);
        setIsExpired(true);
        localStorage.removeItem("loginTimestamp");
    };

    useEffect(() => {
        const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
            if (firebaseUser) {
                setUser(firebaseUser);

                try {
                    const token = await firebaseUser.getIdToken(true); // force refresh
                    const decoded: any = jwtDecode(token);

                    const expTimestamp = decoded.exp * 1000;
                    const expDate = new Date(expTimestamp);
                    setTokenExpiry(expDate);

                    // --- Hard session expiration handling ---
                    const now = Date.now();
                    const storedTimestamp = localStorage.getItem("loginTimestamp");

                    let loginTime = storedTimestamp ? parseInt(storedTimestamp) : null;

                    // If loginTimestamp doesn't exist, set it now
                    if (!loginTime) {
                        loginTime = now;
                        localStorage.setItem("loginTimestamp", String(now));
                    }

                    const sessionExpired = now - loginTime >= MAX_SESSION_DURATION_MS;

                    setIsExpired(sessionExpired);

                    if (sessionExpired) {
                        console.warn("Session expired due to time limit.");
                        logout();
                    }

                } catch (error) {
                    console.error("Token decode error:", error);
                    logout();
                }
            } else {
                console.log("User is not authenticated.");
                setUser(null);
                setTokenExpiry(null);
                setIsExpired(false);
                localStorage.removeItem("loginTimestamp");
            }

            setLoading(false);
        });

        return () => unsubscribe();
    }, []);

    return (
        <AuthContext.Provider value={{ user, tokenExpiry, isExpired, loading, logout }}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => useContext(AuthContext);