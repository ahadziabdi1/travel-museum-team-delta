import * as ReviewService from '../services/reviewsService.js';

export const getAllReviews = async (req, res) => {
    try {
        const reviews = await ReviewService.findAllReviews();
        res.json(reviews);
    } catch (err) {
        res.status(500).json({ error: 'Something went wrong' });
    }
};

export const getReviewById = async (req, res) => {
    try {
        const review = await ReviewService.findReviewById(req.params.id);
        if (!review) return res.status(404).json({ error: 'Review not found' });
        res.json(review);
    } catch (err) {
        res.status(500).json({ error: 'Something went wrong' });
    }
};

export const createReview = async (req, res) => {
    try {
        const newReview = await ReviewService.createNewReview(req.body);
        req.io?.emit('reviewCreated', newReview);
        res.status(201).json(newReview);
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
};

export const updateReview = async (req, res) => {
    try {
        const updated = await ReviewService.updateExistingReview(req.params.id, req.body);
        req.io?.emit('reviewUpdated', updated);
        res.json(updated);
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
};

export const deleteReview = async (req, res) => {
    try {
        await ReviewService.deleteReviewById(req.params.id);
        req.io?.emit('reviewDeleted', req.params.id);
        res.json({ message: 'Review deleted successfully' });
    } catch (err) {
        res.status(404).json({ error: err.message });
    }
};

export const getReviewsByExhibition = async (req, res) => {
    try {
        const { exhibitionId } = req.params;
        const page = parseInt(req.query.page) || 1;
        const result = await ReviewService.findReviewsByExhibition(exhibitionId, page);
        res.status(200).json(result);
    } catch (error) {
        res.status(500).json({ error: "Failed to fetch reviews.", details: error.message });
    }
};

export const getReviewSummaryByExhibition = async (req, res) => {
    try {
        const { exhibitionId } = req.params;
        const summary = await ReviewService.getReviewSummary(exhibitionId);
        res.status(200).json(summary);
    } catch (error) {
        res.status(500).json({ error: "Failed to fetch review summary." });
    }
};

export const getReviewsByUser = async (req, res) => {
    try {
        const userId = req.user.id;
        const reviews = await ReviewService.getReviewsByUser(userId);
        res.json(reviews);
    } catch (err) {
        res.status(500).json({ error: 'Failed to fetch reviews' });
    }
};