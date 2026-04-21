import React, { createContext, useState, useContext, useEffect } from 'react';
import api from '../utils/api';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    // Initial check for token
    useEffect(() => {
        const checkAuth = async () => {
            const token = localStorage.getItem('wcsu_token');
            if (token) {
                try {
                    // Try to fetch current user data
                    const res = await api.get('/auth/me');
                    if (res.data.success) {
                        setUser(res.data.data);
                    } else {
                        localStorage.removeItem('wcsu_token');
                    }
                } catch (err) {
                    console.error("Auth check failed:", err);
                    localStorage.removeItem('wcsu_token');
                }
            }
            setLoading(false);
        };
        checkAuth();
    }, []);

    const login = async (username, password) => {
        setLoading(true);
        setError(null);
        try {
            const res = await api.post('/auth/login', { username, password });
            const { token, user: userData } = res.data;

            localStorage.setItem('wcsu_token', token);
            setUser(userData);
            return { success: true };
        } catch (err) {
            const errorMessage = err.response?.data?.message || 'Login failed. Please try again.';
            setError(errorMessage);
            return {
                success: false,
                message: errorMessage
            };
        } finally {
            setLoading(false);
        }
    };

    const logout = () => {
        localStorage.removeItem('wcsu_token');
        setUser(null);
        setError(null);
    };

    return (
        <AuthContext.Provider value={{ user, login, logout, loading, error, setError }}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => useContext(AuthContext);
