import { useState, useMemo } from 'react';

export const useRatings = (exhibition_id) => {
  const [ratings, setRatings] = useState(() => {
    try {
      const stored = localStorage.getItem("submittedRatings");
      return stored ? JSON.parse(stored) : [];
    } catch (error) {
      console.error("Error reading ratings:", error);
      return [];
    }
  });

  const addRating = (newRating) => {
    const updated = [newRating, ...ratings];
    setRatings(updated);
    localStorage.setItem("submittedRatings", JSON.stringify(updated));
  };

  const average = useMemo(() => {
    const filtered = exhibition_id
      ? ratings.filter(r => r.exhibition_id === exhibition_id)
      : ratings;
    return filtered.length ? 
      (filtered.reduce((sum, r) => sum + r.rating, 0) / filtered.length).toFixed(1)
      : 0;
  }, [ratings, exhibition_id]);

  return { ratings, addRating, average };
};

// Standalone function for components that can't use hooks
export const getAverageRating = (exhibition_id) => {
  try {
    const stored = localStorage.getItem("submittedRatings");
    if (!stored) return 0;
    const ratings = JSON.parse(stored);
    const filtered = exhibition_id
      ? ratings.filter(r => r.exhibition_id === exhibition_id)
      : ratings;
    return filtered.length ? 
      (filtered.reduce((sum, r) => sum + r.rating, 0) / filtered.length).toFixed(1)
      : 0;
  } catch (error) {
    console.error("Error calculating rating:", error);
    return 0;
  }
};