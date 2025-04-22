import { useEffect, useState } from 'react';
import axios from 'axios';

export const useRatings = (exhibitionId) => {
  const [ratings, setRatings] = useState([]);
  const [average, setAverage] = useState(0);

  const fetchRatings = async () => {
    try {
      const res = await axios.get(`http://localhost:5050/api/reviews/exhibition/${exhibitionId}`);
      const data = res.data;

      setRatings(data);

      const avg =
        data.length > 0
          ? (data.reduce((acc, r) => acc + r.rating, 0) / data.length).toFixed(1)
          : 0;

      setAverage(avg);
    } catch (error) {
      console.error("Failed to fetch ratings:", error);
    }
  };

  const addRating = (newRating) => {
    setRatings(prev => {
      const updatedRatings = Array.isArray(prev) ? [...prev, newRating] : [newRating];

      const newAvg =
        updatedRatings.length > 0
          ? (updatedRatings.reduce((acc, r) => acc + r.rating, 0) / updatedRatings.length).toFixed(1)
          : 0;

      setAverage(newAvg);

      return updatedRatings;
    });
  };

  useEffect(() => {
    fetchRatings();
  }, [exhibitionId]);

  return { ratings, average, addRating };
};
