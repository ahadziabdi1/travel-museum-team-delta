import { useState, useEffect } from 'react';

const getStoredUser = () => {
    try {
        const local = localStorage.getItem('currentUser');
        const session = sessionStorage.getItem('currentUser');
        const cookieRaw = document.cookie.split('; ').find(row => row.startsWith('currentUser='))?.split('=')[1];

        const sources = [local, session, cookieRaw];
        const validSource = sources.find(source => source && source !== 'undefined');
        if (!validSource) return null;

        return JSON.parse(validSource);
    } catch (error) {
        console.error("STORAGE PARSE ERROR:", error);
        return null;
    }
};

export const useAuth = () => {
    const [currentUser, setCurrentUser] = useState(null);
    const [loading, setLoading] = useState(true);

    const refreshAuth = () => {
        const user = getStoredUser();
        setCurrentUser(user);
        return user;
    };

    useEffect(() => {
        const user = refreshAuth();
        setLoading(false);

        const handleStorageChange = (e) => {
            if (e.key === 'currentUser' || !e.key) {
                refreshAuth();
            }
        };

        window.addEventListener('storage', handleStorageChange);
        window.addEventListener('cookieChange', handleStorageChange);

        return () => {
            window.removeEventListener('storage', handleStorageChange);
            window.removeEventListener('cookieChange', handleStorageChange);
        };
    }, []);

    return {
        currentUser,
        loading,
        refreshAuth,
        isAuthenticated: !!currentUser?.user_id
    };
};
