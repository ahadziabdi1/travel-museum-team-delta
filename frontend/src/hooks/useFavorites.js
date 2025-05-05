import { useState, useEffect } from "react";
import axios from "axios";

export const useFavorites = (userId, page = 1, limit = 20) => {
    const [favorites, setFavorites] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const [totalPages, setTotalPages] = useState(1);

    const fetchFavorites = async (id, page, limit) => {
        if (!id) {
            setError(new Error("Invalid user ID"));
            return;
        }

        setLoading(true);
        setError(null);

        try {
            const res = await axios.get(`http://localhost:5050/api/favorites/user/${id}?page=${page}&limit=${limit}`);
            console.log("Response from server:", res.data);

            const favoriteItems = res.data?.data;
            const total = res.data?.meta?.total;

            if (!Array.isArray(favoriteItems)) {
                throw new Error("Expected an array of favorites");
            }

            const formattedFavorites = favoriteItems.map(item => ({
                id: item.painting_id,
                title: item.Painting?.painting_title || 'Untitled',
                artist: item.Painting?.artist_id || 'Unknown',
                year: item.Painting?.year || 'Unknown',
                style: item.Painting?.style || 'Unknown',
                imageUrl: item.Painting?.paintingPic_url || '',
                description: item.Painting?.painting_description || '',
                location: item.Painting?.painting_location || 'Unknown'
            }));

            setFavorites(formattedFavorites);
            setTotalPages(Math.ceil(total / limit));
        } catch (err) {
            console.error("Error fetching favorites:", err);
            setError(err);
            setFavorites([]);
        } finally {
            setLoading(false);
        }
    };

    const removeFavorite = async (paintingId) => {
        try {
            if (!userId) throw new Error("No user ID available");

            await axios.delete(`http://localhost:5050/api/favorites/${userId}/${paintingId}`);
            setFavorites(prev => prev.filter(p => p.id !== paintingId));
        } catch (err) {
            console.error("Error removing favorite:", err);
            setError(err);
        }
    };

    useEffect(() => {
        if (userId) {
            fetchFavorites(userId, page, limit);
        }
    }, [userId, page, limit]);

    return { favorites, loading, error, removeFavorite, totalPages };
};
