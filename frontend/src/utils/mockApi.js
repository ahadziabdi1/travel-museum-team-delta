export const submitRatingToDatabase = (ratingData) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      console.log("Simulated API Call: Rating saved to database", ratingData);
      resolve({ success: true, message: "Rating saved successfully!" });
    }, 1000);
  });
};
