import axios from 'axios';

export const submitRatingToDatabase = async (ratingData, token) => {
  try {
    console.log("Submitting rating data:", ratingData); // Debug log
    
    const response = await axios.post(
      'http://localhost:5050/api/reviews',
      {
        // Keep the exact same payload structure that worked before
        user_id: ratingData.userId,
        exhibition_id: ratingData.exhibition_id, 
        rating: ratingData.rating,
        comment: ratingData.comment
        // Remove date and user_name if not needed by backend
      },
      {
        headers: {
          'Authorization': `Bearer ${token}` // Add auth header
        }
      }
    );
    
    return { message: "success", data: response.data };
  } catch (error) {
    console.error("Submission error details:", {
      status: error.response?.status,
      data: error.response?.data,
      request: error.request,
      config: error.config
    });
    
    throw new Error(
      error.response?.data?.error || 
      error.response?.data?.message || 
      "Failed to submit rating"
    );
  }
};