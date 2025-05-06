import { useState, useEffect } from "react";
import axios from "axios";

export const useFavorites = (userId, page = 1, limit = 20) => {
  const [state, setState] = useState({
    favorites: [],
    loading: false,
    error: null,
    totalPages: 1,
    isMutating: false
  });

  const normalizeId = (id) => String(id);

  const fetchFavorites = async (id, page, limit) => {
    if (!id) {
      setState(prev => ({ ...prev, error: new Error("Invalid user ID") }));
      return;
    }

    setState(prev => ({ ...prev, loading: true, error: null }));

    try {
      const res = await axios.get(`http://localhost:5050/api/favorites/user/${id}?page=${page}&limit=${limit}`);
      
      if (!res.data?.data) {
        throw new Error("Invalid response structure");
      }

      const favoriteItems = res.data.data;
      const total = res.data.meta?.total || 1;

      const formattedFavorites = favoriteItems.map(item => ({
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
        favorites: formattedFavorites,
        totalPages: Math.ceil(total / limit),
        loading: false
      }));
    } catch (err) {
      console.error("Error fetching favorites:", err);
      setState(prev => ({
        ...prev,
        error: err,
        favorites: [],
        loading: false
      }));
    }
  };

  const removeFavorite = async (paintingId) => {
    try {
      if (!userId) throw new Error("No user ID available");
      if (!paintingId) throw new Error("No painting ID provided");

      setState(prev => ({ ...prev, isMutating: true }));
      
      await axios.delete(`http://localhost:5050/api/favorites/${userId}/${paintingId}`);
      
      setState(prev => ({
        ...prev,
        favorites: prev.favorites.filter(p => normalizeId(p.id) !== normalizeId(paintingId)),
        isMutating: false
      }));
      
      return true;
    } catch (err) {
      console.error("Error removing favorite:", err);
      setState(prev => ({
        ...prev,
        error: err,
        isMutating: false
      }));
      throw err;
    }
  };

  const addFavorite = async (paintingId) => {
    try {
      if (!userId) throw new Error("No user ID available");
      if (!paintingId) throw new Error("No painting ID provided");

      setState(prev => ({ ...prev, isMutating: true }));

      const res = await axios.post(`http://localhost:5050/api/favorites`, {
        user_id: userId,
        painting_id: paintingId,
      });

      const paintingData = res.data?.data?.Painting;

      const newFavorite = {
        id: normalizeId(paintingId),
        title: paintingData?.painting_title || "Untitled",
        artist: paintingData?.artist_id || "Unknown",
        year: paintingData?.year || "Unknown",
        style: paintingData?.style || "Unknown",
        imageUrl: paintingData?.paintingPic_url || "",
        description: paintingData?.painting_description || "",
        location: paintingData?.painting_location || "Unknown",
      };

      setState(prev => ({
        ...prev,
        favorites: [newFavorite, ...prev.favorites.filter(p => normalizeId(p.id) !== normalizeId(paintingId))],
        isMutating: false
      }));

      return newFavorite;
    } catch (err) {
      console.error("Error adding favorite:", err.response?.data || err.message);
      setState(prev => ({
        ...prev,
        error: err,
        isMutating: false
      }));
      throw err;
    }
  };

  useEffect(() => {
    if (userId) {
      fetchFavorites(userId, page, limit);
    } else {
      setState(prev => ({ ...prev, favorites: [], error: null }));
    }
  }, [userId, page, limit]);

  return { 
    favorites: state.favorites, 
    loading: state.loading, 
    error: state.error, 
    removeFavorite, 
    addFavorite, 
    totalPages: state.totalPages,
    isMutating: state.isMutating,
    refetch: () => fetchFavorites(userId, page, limit),
    isFavorite: (paintingId) => {
      return state.favorites.some(fav => normalizeId(fav.id) === normalizeId(paintingId));
    }
  };
};