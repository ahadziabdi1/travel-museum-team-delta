import { useState, useMemo } from 'react';

export const useRatings = (exhibition_id) => {
    const [allRatings, setAllRatings] = useState(() => {
        try {
            const stored = localStorage.getItem("submittedRatings");
            return stored ? JSON.parse(stored) : [];
        } catch (error) {
            console.error("Error reading ratings:", error);
            return [];
        }
    });

    const ratings = useMemo(() => {
        return exhibition_id
            ? allRatings.filter(r => r.exhibition_id === exhibition_id)
            : allRatings;
    }, [allRatings, exhibition_id]);

    const addRating = (newRating) => {
        const updated = [newRating, ...allRatings];
        setAllRatings(updated);
        localStorage.setItem("submittedRatings", JSON.stringify(updated));
    };

    const average = useMemo(() => {
        return ratings.length ?
            (ratings.reduce((sum, r) => sum + r.rating, 0) / ratings.length).toFixed(1)
            : 0;
    }, [ratings]);

    return {
        ratings,  
        addRating,
        average
    };
};