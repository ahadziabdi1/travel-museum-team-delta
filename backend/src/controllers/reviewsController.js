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
        const { count, rows: allReviews } = await ReviewService.findReviewsByExhibition(exhibitionId);
        const page = parseInt(req.query.page) || 1;
        const PREFERRED_COMMENT_PAGE_SIZE = 3;
        const PREFERRED_NO_COMMENT_PAGE_SIZE = 5;
        const MAX_PAGE_SIZE = 5;
        const pages = [];
        let currentPage = [], currentPageHasComments = false, currentPageHasNoComments = false;
        for (const review of allReviews) {
            const hasComment = review.comment?.trim();
            if (currentPage.length < MAX_PAGE_SIZE) {
                if (currentPage.length === 0) {
                    currentPage.push(review);
                    currentPageHasComments = hasComment;
                    currentPageHasNoComments = !hasComment;
                } else {
                    const wouldHaveComments = currentPageHasComments || hasComment;
                    const wouldHaveNoComments = currentPageHasNoComments || !hasComment;
                    let commentCount = currentPage.filter(r => r.comment?.trim()).length + (hasComment ? 1 : 0);
                    let noCommentCount = currentPage.filter(r => !r.comment?.trim()).length + (!hasComment ? 1 : 0);
                    if ((wouldHaveComments && wouldHaveNoComments &&
                        commentCount <= PREFERRED_COMMENT_PAGE_SIZE &&
                        noCommentCount <= PREFERRED_NO_COMMENT_PAGE_SIZE) ||
                        (wouldHaveComments && !wouldHaveNoComments && commentCount <= PREFERRED_COMMENT_PAGE_SIZE) ||
                        (!wouldHaveComments && wouldHaveNoComments && noCommentCount <= PREFERRED_NO_COMMENT_PAGE_SIZE)) {
                        currentPage.push(review);
                        currentPageHasComments ||= hasComment;
                        currentPageHasNoComments ||= !hasComment;
                    } else {
                        pages.push(currentPage);
                        currentPage = [review];
                        currentPageHasComments = hasComment;
                        currentPageHasNoComments = !hasComment;
                    }
                }
            } else {
                pages.push(currentPage);
                currentPage = [review];
                currentPageHasComments = hasComment;
                currentPageHasNoComments = !hasComment;
            }
        }
        if (currentPage.length > 0) pages.push(currentPage);
        if (pages.length === 0) pages.push([]);
        const pageIndex = Math.min(page - 1, pages.length - 1);
        const pageReviews = pages[pageIndex] || [];
        let pageType = 'mixed';
        if (pageReviews.length > 0) {
            const hasComments = pageReviews.some(r => r.comment?.trim());
            const allHaveComments = pageReviews.every(r => r.comment?.trim());
            pageType = allHaveComments ? 'with-comments' : !hasComments ? 'without-comments' : 'mixed';
        }
        res.status(200).json({
            reviews: pageReviews.map(review => ({
                reviewId: review.review_id,
                userId: review.user_id || review.author?.user_id,
                userName: review.author?.name || "Anonymous",
                rating: review.rating,
                comment: review.comment || "",
                date: review.created_at || review.createdAt
            })),
            totalPages: pages.length,
            currentPage: pageIndex + 1,
            reviewCount: count,
            currentPageSize: pageReviews.length,
            hasMore: pageIndex < pages.length - 1,
            pageType
        });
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
  