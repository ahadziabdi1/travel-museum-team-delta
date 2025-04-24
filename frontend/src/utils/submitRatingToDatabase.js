import axios from 'axios';

export const submitRatingToDatabase = async (ratingData) => {
  try {
    console.log("Submitting this data to API:", ratingData); 
    const response = await axios.post(
      'http://localhost:5050/api/reviews',
      {
        user_id: ratingData.userId,
        exhibition_id: ratingData.exhibition_id,
        rating: ratingData.rating,
        comment: ratingData.comment,
      }
    );
    return { message: "success", data: response.data };
  } catch (error) {
    console.error("Error submitting rating to DB:", error.response?.data || error.message);
    throw error;
  }
};

