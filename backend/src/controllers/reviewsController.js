import Review from '../models/reviews.model.js';
import User from '../models/users.model.js';

export const getAllReviews = async (req, res) => {
    try {
        const reviews = await Review.findAll();
        res.json(reviews);
    } catch (err) {
        res.status(500).json({ error: 'Something went wrong' });
    }
};

export const getReviewById = async (req, res) => {
    try {
        const review = await Review.findByPk(req.params.id);
        if (!review) return res.status(404).json({ error: 'Review not found' });
        res.json(review);
    } catch (err) {
        res.status(500).json({ error: 'Something went wrong' });
    }
};

// POST /api/reviews
export const createReview = async (req, res) => {
    try {
        const { user_id, exhibition_id, rating, comment } = req.body;

        // Validate rating
        if (typeof rating !== 'number' || rating <= 0) {
            return res.status(400).json({ error: 'Rating must be a number greater than 0' });
        }

        // Check if user already reviewed this exhibition
        const existingReview = await Review.findOne({
            where: { user_id, exhibition_id },
        });

        if (existingReview) {
            return res.status(400).json({ error: 'User has already reviewed this exhibition' });
        }

        const newReview = await Review.create({
            user_id,
            exhibition_id,
            rating,
            comment: comment || "",
        });

        res.status(201).json(newReview); // Send created review data back
    } catch (error) {
        console.error("Error creating review:", error);
        res.status(500).json({ error: "Something went wrong while saving the review." });
    }
};


export const updateReview = async (req, res) => {
    try {
        const review = await Review.findByPk(req.params.id);
        if (!review) return res.status(404).json({ error: 'Review not found' });

        await review.update(req.body);
        res.json(review);
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
};

export const deleteReview = async (req, res) => {
    try {
        const review = await Review.findByPk(req.params.id);
        if (!review) return res.status(404).json({ error: 'Review not found' });

        await review.destroy();
        res.json({ message: 'Review deleted successfully' });
    } catch (err) {
        res.status(500).json({ error: 'Something went wrong' });
    }
};

// GET /api/reviews/exhibition/:exhibitionId
export const getReviewsByExhibition = async (req, res) => {
    try {
      const { exhibitionId } = req.params;
      const page = parseInt(req.query.page) || 1;
      const limit = 10;
      const offset = (page - 1) * limit;
  
      if (!exhibitionId) {
        return res.status(400).json({ error: "Exhibition ID is required" });
      }
  
      const { count, rows } = await Review.findAndCountAll({
        where: { exhibition_id: exhibitionId },
        include: [
          {
            model: User,
            as: "author",
            attributes: ["name"],
            required: false
          }
        ],
        order: [["created_at", "DESC"]],
        limit,
        offset
      });
  
      const totalPages = Math.ceil(count / limit);
      const reviews = rows.map((review) => ({
        userName: review.author?.name || "Anonymous",
        rating: review.rating,
        comment: review.comment,
        date: review.created_at || review.createdAt
      }));
  
      return res.status(200).json({ reviews, totalPages, currentPage: page });
    } catch (error) {
      console.error("Error fetching reviews:", error);
      res.status(500).json({ error: "Failed to fetch reviews." });
    }
  };