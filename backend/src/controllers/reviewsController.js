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

        if (typeof rating !== 'number' || rating <= 0) {
            return res.status(400).json({ error: 'Rating must be a number greater than 0' });
        }

        const existingReview = await Review.findOne({
            where: { user_id, exhibition_id },
        });

        if (existingReview) {
            return res.status(400).json({ error: 'Thank you for sharing your thoughts on this exhibition. Our system only allows one review per user to ensure fairness.' });
        }

        const newReview = await Review.create({
            user_id,
            exhibition_id,
            rating,
            comment: comment || "",
        });

        res.status(201).json(newReview);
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
        const PREFERRED_PAGE_SIZE = 3;
        const MAX_PAGE_SIZE = 5;

        if (!exhibitionId) {
            return res.status(400).json({ error: "Exhibition ID is required" });
        }

        const { count, rows: allReviews } = await Review.findAndCountAll({
            where: { exhibition_id: exhibitionId },
            include: [{
                model: User,
                as: "author",
                attributes: ["name"],
                required: false
            }],
            order: [["review_id", "DESC"]],
        });

        let groups = [];
        let currentGroup = [];
        let currentHasComments = null;

        allReviews.forEach(review => {
            const hasComment = review.comment && review.comment.trim() !== "";
            if (currentHasComments === null || currentHasComments === hasComment) {
                currentGroup.push(review);
                currentHasComments = hasComment;
            } else {
                groups.push(currentGroup);
                currentGroup = [review];
                currentHasComments = hasComment;
            }
        });
        if (currentGroup.length > 0) groups.push(currentGroup);

        let pages = [];
        let currentPage = [];

        groups.forEach(group => {
            if (currentPage.length + group.length <= PREFERRED_PAGE_SIZE) {
                currentPage.push(...group);
            }
            else if (currentPage.length + group.length <= MAX_PAGE_SIZE) {
                if (currentPage.length > 0 &&
                    ((currentPage[0].comment && group[0].comment) ||
                        (!currentPage[0].comment && !group[0].comment))) {
                    currentPage.push(...group);
                } else {
                    pages.push(currentPage);
                    currentPage = [...group];
                }
            }
            else {
                if (currentPage.length > 0) {
                    pages.push(currentPage);
                    currentPage = [];
                }
                for (let i = 0; i < group.length; i += PREFERRED_PAGE_SIZE) {
                    pages.push(group.slice(i, i + PREFERRED_PAGE_SIZE));
                }
            }
        });

        if (currentPage.length > 0) pages.push(currentPage);
        if (pages.length === 0) pages.push([]);

        const pageIndex = Math.min(page - 1, pages.length - 1);
        const pageReviews = pages[pageIndex] || [];

        const response = {
            reviews: pageReviews.map(review => ({
                userName: review.author?.name || "Anonymous",
                rating: review.rating,
                comment: review.comment || "",
                date: review.created_at || review.createdAt
            })),
            totalPages: pages.length,
            currentPage: pageIndex + 1,
            reviewCount: count,
            currentPageSize: pageReviews.length,
            hasMore: pageIndex < pages.length - 1
        };

        return res.status(200).json(response);

    } catch (error) {
        console.error("Error fetching reviews:", error);
        res.status(500).json({ error: "Failed to fetch reviews." });
    }
};

//GET /api/reviews/exhibition/:exhibitionId/summary
export const getReviewSummaryByExhibition = async (req, res) => {
    try {
        const { exhibitionId } = req.params;

        if (!exhibitionId) {
            return res.status(400).json({ error: "Exhibition ID is required" });
        }

        const reviews = await Review.findAll({
            where: { exhibition_id: exhibitionId },
            attributes: ['rating'],
            raw: true
        });

        const totalReviews = reviews.length;
        const totalRating = reviews.reduce((sum, review) => sum + review.rating, 0);
        const averageRating = totalReviews > 0 ? (totalRating / totalReviews).toFixed(1) : 0;

        return res.status(200).json({
            totalReviews,
            averageRating: parseFloat(averageRating) // Convert back to number
        });
    } catch (error) {
        console.error("Error fetching review summary:", error);
        res.status(500).json({ error: "Failed to fetch review summary." });
    }
};
