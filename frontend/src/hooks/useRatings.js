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
    setRatings((prev) => [newRating, ...prev]);

    const updated = [newRating, ...ratings];
    const newAvg =
      updated.length > 0
        ? (updated.reduce((acc, r) => acc + r.rating, 0) / updated.length).toFixed(1)
        : 0;

    setAverage(newAvg);
  };

  useEffect(() => {
    fetchRatings();
  }, [exhibitionId]);

  return { ratings, average, addRating };
};
