import axios from 'axios';

export const submitRatingToDatabase = async (ratingData, token) => {
  try {
    const payload = {
      user_id: ratingData.userId,
      exhibition_id: ratingData.exhibition_id,
      rating: ratingData.rating,
      comment: ratingData.comment || null
    };

    console.log("Final payload being sent:", payload);

    const response = await axios.post(
      'http://localhost:5050/api/reviews',
      payload,
      {
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        }
      }
    );

    return response.data;
  } catch (error) {
    console.error("Full error response:", {
      status: error.response?.status,
      data: error.response?.data,
      config: error.config
    });
    throw new Error(error.response?.data?.message || "Thank you for sharing your thoughts on this exhibition. Our system only allows one review per user to ensure fairness.");
  }
};