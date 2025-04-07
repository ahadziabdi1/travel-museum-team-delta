export const calculateAverageRating = (exhibition_id) => {
    try {
        const storedRatings = localStorage.getItem("submittedRatings");
        if (!storedRatings) return 0;

        const allRatings = JSON.parse(storedRatings);

        const hasExhibitionIds = allRatings.some(r => r.exhibition_id !== undefined);

        const exhibitionRatings = hasExhibitionIds
            ? allRatings.filter(r => r.exhibition_id === exhibition_id)
            : allRatings;

        if (exhibitionRatings.length === 0) return 0;

        const sum = exhibitionRatings.reduce((total, current) => total + current.rating, 0);
        return (sum / exhibitionRatings.length).toFixed(1);
    } catch (error) {
        console.error("Error calculating average:", error);
        return 0;
    }
};