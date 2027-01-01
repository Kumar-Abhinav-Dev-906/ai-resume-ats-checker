import { createContext, useContext, useEffect, useState } from 'react';
import { api } from '../services/api';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
    const [user, setUser] = useState(() => {
        const saved = localStorage.getItem('user');
        return saved ? JSON.parse(saved) : null;
    });
    const [loading, setLoading] = useState(Boolean(localStorage.getItem('token')));

    const persistSession = (token, userData) => {
        localStorage.setItem('token', token);
        localStorage.setItem('user', JSON.stringify(userData));
        setUser(userData);
    };

    const logout = () => {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        setUser(null);
    };

    useEffect(() => {
        const token = localStorage.getItem('token');
        if (!token) {
            setLoading(false);
            return;
        }

        const controller = new AbortController();
        api
            .get('/auth/me', { signal: controller.signal })
            .then((data) => setUser(data.user))
            .catch((err) => {
                if (err.name !== 'AbortError') logout();
            })
            .finally(() => setLoading(false));

        return () => controller.abort();
    }, []);

    const register = async (payload) => {
        const data = await api.post('/auth/register', payload);
        persistSession(data.token, data.user);
        return data.user;
    };

    const login = async (payload) => {
        const data = await api.post('/auth/login', payload);
        persistSession(data.token, data.user);
        return data.user;
    };

    return (
        <AuthContext.Provider value={{ user, loading, register, login, logout }}>
            {children}
        </AuthContext.Provider>
    );
}

export const useAuth = () => useContext(AuthContext);