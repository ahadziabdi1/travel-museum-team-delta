import Review from '../models/reviews.model.js';
import User from '../models/users.model.js';
import Exhibition from '../models/exhibitions.model.js';

export const findAllReviews = async () => {
    return await Review.findAll();
};

export const findReviewById = async (id) => {
    return await Review.findByPk(id);
};

export const createNewReview = async ({ user_id, exhibition_id, rating, comment }) => {
    if (typeof rating !== 'number' || rating <= 0) {
        throw new Error("Rating must be a number greater than 0");
    }

    const existingReview = await Review.findOne({
        where: { user_id, exhibition_id },
    });

    if (existingReview) {
        throw new Error("Thank you for sharing your thoughts on this exhibition. Our system only allows one review per user to ensure fairness.");
    }

    return await Review.create({
        user_id,
        exhibition_id,
        rating,
        comment: comment || "",
    });
};

export const updateExistingReview = async (id, data) => {
    const review = await Review.findByPk(id);
    if (!review) throw new Error("Review not found");
    return await review.update(data);
};

export const deleteReviewById = async (id) => {
    const review = await Review.findByPk(id);
    if (!review) throw new Error("Review not found");
    await review.destroy();
    return true;
};

export const findReviewsByExhibition = async (exhibitionId) => {
    return await Review.findAndCountAll({
        where: { exhibition_id: exhibitionId },
        include: [{
            model: User,
            as: "author",
            attributes: ["user_id", "name"],
            required: false
        }],
        order: [["review_id", "DESC"]],
    });
};

export const getReviewSummary = async (exhibitionId) => {
    const reviews = await Review.findAll({
        where: { exhibition_id: exhibitionId },
        attributes: ['rating'],
        raw: true
    });

    const totalReviews = reviews.length;
    const totalRating = reviews.reduce((sum, review) => sum + review.rating, 0);
    const averageRating = totalReviews > 0 ? (totalRating / totalReviews).toFixed(1) : 0;

    return {
        totalReviews,
        averageRating: parseFloat(averageRating)
    };
};


export const getReviewsByUser = async (userId) => {
    return await Review.findAll({
      where: { user_id: userId },
      include: [
        {
          model: User,
          as: 'author',
          attributes: ['user_id', 'name']
        },
        {
          model: Exhibition,
          as: 'exhibition',
          attributes: ['exhibition_id', 'exhibition_name']
        }
      ],
      order: [['review_id', 'DESC']]
    });
  };
  
  
  