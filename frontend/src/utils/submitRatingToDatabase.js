import axios from 'axios';

export const submitRatingToDatabase = async (ratingData) => {
  try {
    const response = await axios.post('http://localhost:5050/api/reviews', {
      exhibition_id: ratingData.exhibition_id,
      user_id: ratingData.userId,  // Make sure this matches your backend expectation
      rating: ratingData.rating,
      comment: ratingData.comment,
      date: ratingData.date
    });
    return response.data;
  } catch (error) {
    console.error('Error submitting rating to DB:', error.response?.data);
    throw error;
  }
};

