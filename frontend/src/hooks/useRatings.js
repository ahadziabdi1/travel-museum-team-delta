import { useEffect, useState } from 'react';
import axios from 'axios';

export const useRatings = (exhibitionId) => {
  const [ratings, setRatings] = useState([]);
  const [average, setAverage] = useState(0);

  useEffect(() => {
    const fetchSummary = async () => {
      try {
        const res = await axios.get(`http://localhost:5050/api/reviews/exhibition/${exhibitionId}/summary`);
        const data = res.data;
        setAverage(data.averageRating);
        setRatings(Array(data.totalReviews).fill({ rating: 1 })); // fake ratings, just for count
      } catch (err) {
        console.error("Failed to fetch summary:", err);
      }
    };

    fetchSummary();
  }, [exhibitionId]);

  const addRating = (newRating) => {
    setRatings(prev => {
      const updated = [...prev, newRating];
      const avg = updated.reduce((sum, r) => sum + r.rating, 0) / updated.length;
      setAverage(avg);
      return updated;
    });
  };

  return { ratings, average, addRating };
};

