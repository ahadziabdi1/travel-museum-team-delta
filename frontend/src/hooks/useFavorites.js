import { useState, useEffect, useCallback } from "react";
import axios from "axios";

export const useFavorites = (userId, page = 1, limit = 20) => {
    const [state, setState] = useState({
        favorites: [],
        loading: false, // Start with false since we check userId first
        error: null,
        totalPages: 1,
        isMutating: false,
        initialized: true // Start as true for non-logged-in users
    });

    const normalizeId = (id) => {
        if (id == null) return 'null';
        const strId = String(id).trim();
        if (/^\d+$/.test(strId)) {
            return parseInt(strId, 10).toString();
        }
        return strId;
    };

    const fetchFavorites = useCallback(async (id, page, limit, keepExisting = false) => {
        if (!id) {
            // If no user ID, treat as empty favorites
            setState(prev => ({
                ...prev,
                favorites: [],
                loading: false,
                error: null,
                isMutating: false,
                initialized: true
            }));
            return;
        }

        setState(prev => ({
            ...prev,
            loading: true,
            error: null,
            isMutating: true
        }));

        try {
            const res = await axios.get(`http://localhost:5050/api/favorites/user/${id}?page=${page}&limit=${limit}`);

            if (!res.data?.data) {
                throw new Error("Invalid response structure");
            }

            const seenIds = new Set();
            const uniqueFavorites = res.data.data.filter(item => {
                const compositeKey = `${normalizeId(item.painting_id)}-${item.Painting?.paintingPic_url || ''}`;
                if (seenIds.has(compositeKey)) return false;
                seenIds.add(compositeKey);
                return true;
            });

            const processedFavorites = uniqueFavorites.map(item => ({
                id: normalizeId(item.painting_id),
                title: item.Painting?.painting_title || 'Untitled',
                artist: item.Painting?.artist_id || 'Unknown',
                year: item.Painting?.year || 'Unknown',
                style: item.Painting?.style || 'Unknown',
                imageUrl: item.Painting?.paintingPic_url || '',
                description: item.Painting?.painting_description || '',
                location: item.Painting?.painting_location || 'Unknown'
            }));

            setState(prev => ({
                ...prev,
                favorites: keepExisting ? [...prev.favorites, ...processedFavorites] : processedFavorites,
                totalPages: Math.ceil((res.data.meta?.total || 1) / limit),
                loading: false,
                isMutating: false,
                initialized: true
            }));
        } catch (err) {
            console.error("Error fetching favorites:", err);
            setState(prev => ({
                ...prev,
                error: err,
                loading: false,
                isMutating: false,
                initialized: true
            }));
        }
    }, []);

    const removeFavorite = async (paintingId) => {
        try {
            if (!userId || !paintingId || state.isMutating) return;

            setState(prev => ({
                ...prev,
                isMutating: true,
                favorites: prev.favorites.filter(p => normalizeId(p.id) !== normalizeId(paintingId))
            }));

            await axios.delete(`http://localhost:5050/api/favorites/${userId}/${paintingId}`);

        } catch (err) {
            console.error("Error removing favorite:", err);
            await fetchFavorites(userId, page, limit);
        } finally {
            setState(prev => ({ ...prev, isMutating: false }));
        }
    };

    const addFavorite = async (paintingId) => {
        try {
            if (!userId || !paintingId || state.isMutating) return;
            if (state.favorites.some(f => normalizeId(f.id) === normalizeId(paintingId))) return;

            setState(prev => ({ ...prev, isMutating: true }));

            await axios.post(`http://localhost:5050/api/favorites`, {
                user_id: userId,
                painting_id: paintingId,
            });

            await fetchFavorites(userId, 1, limit);
        } catch (err) {
            console.error("Error adding favorite:", err);
        } finally {
            setState(prev => ({ ...prev, isMutating: false }));
        }
    };

    useEffect(() => {
        // Only fetch if we have a userId
        if (userId) {
            fetchFavorites(userId, page, limit);
        } else {
            // No user - immediately set as initialized with empty favorites
            setState(prev => ({
                ...prev,
                favorites: [],
                initialized: true,
                loading: false
            }));
        }
    }, [userId, page, limit, fetchFavorites]);

    const isFavorite = useCallback((paintingId) => {
        if (!userId) return false; // Not logged in can't have favorites
        return state.favorites.some(fav => normalizeId(fav.id) === normalizeId(paintingId));
    }, [state.favorites, userId]);

    return {
        favorites: state.favorites,
        loading: state.loading,
        error: state.error,
        removeFavorite,
        addFavorite,
        totalPages: state.totalPages,
        isMutating: state.isMutating,
        initialized: state.initialized,
        isFavorite,
        fetchFavorites
    };
};