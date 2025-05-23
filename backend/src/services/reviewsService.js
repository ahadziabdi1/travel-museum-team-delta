import Review from '../models/reviews.model.js';
import User from '../models/users.model.js';
import Exhibition from '../models/exhibitions.model.js';
import logger from '../services/loggerService.js';

const PREFERRED_COMMENT_PAGE_SIZE = 3;
const PREFERRED_NO_COMMENT_PAGE_SIZE = 5;
const MAX_PAGE_SIZE = 5;

export const findAllReviews = async () => {
    logger.info('Fetching all reviews');
    try {
        const reviews = await Review.findAll();
        logger.info(`Fetched ${reviews.length} reviews`);
        return reviews;
    } catch (error) {
        const message = `Failed to fetch all reviews: ${error.message}`;
        logger.error(message);
        throw new Error(message);
    }
};

export const findReviewById = async (id) => {
    logger.info(`Fetching review by id: ${id}`);
    try {
        const review = await Review.findByPk(id);
        if (!review) {
            logger.warn(`Review with id ${id} not found`);
        } else {
            logger.info(`Review with id ${id} found`);
        }
        return review;
    } catch (error) {
        const message = `Error fetching review ${id}: ${error.message}`;
        logger.error(message);
        throw new Error(message);
    }
};

export const createNewReview = async ({ user_id, exhibition_id, rating, comment }) => {
    const userId = Number(user_id);
    const exhibitionId = Number(exhibition_id);

    logger.info(`Starting review creation by user ${userId} for exhibition ${exhibitionId}`, {
        rating,
        comment: comment ? `${comment.substring(0, 20)}...` : 'empty'
    });

    try {
        if (typeof rating !== 'number' || rating <= 0) {
            const msg = `Invalid rating: ${rating} (type: ${typeof rating})`;
            logger.warn(msg);
            throw new Error("Rating must be a number greater than 0");
        }

        logger.debug('Checking for existing review...', { userId, exhibitionId });

        const existingReview = await Review.findOne({
            where: {
                user_id: userId,
                exhibition_id: exhibitionId
            }
        });


        logger.debug('Existing review check result:', existingReview ? existingReview.toJSON() : 'No existing review found');

        if (existingReview) {
            const msg = `Duplicate review attempt - User ${userId} already reviewed exhibition ${exhibitionId}`;
            logger.warn(msg, { existingReviewId: existingReview.review_id });
            throw new Error("Thank you for sharing your thoughts. We only allow one review per user.");
        }
        const newReview = await Review.create({
            user_id: userId,
            exhibition_id: exhibitionId,
            rating,
            comment: comment || "",
        });

        logger.info(`Successfully created review ${newReview.review_id}`, {
            review: {
                id: newReview.review_id,
                rating: newReview.rating,
                commentLength: newReview.comment?.length || 0
            }
        });

        return newReview;

    } catch (error) {
        logger.error(`Review creation failed: ${error.message}`, {
            userId,
            exhibitionId,
            error: {
                name: error.name,
                stack: error.stack?.split('\n')[0]
            }
        });
        throw error;
    }
};

export const updateExistingReview = async (id, data) => {
    logger.info(`Attempting to update review with ID ${id}`, {
        updates: Object.keys(data)
    });

    try {
        const review = await Review.findByPk(id);

        if (!review) {
            logger.warn(`Review with ID ${id} not found - cannot update`);
            throw new Error("Review not found");
        }

        const updatedReview = await review.update(data);

        logger.info(`Successfully updated review ${id}`, {
            updatedFields: data,
            newValues: {
                rating: updatedReview.rating,
                commentLength: updatedReview.comment?.length || 0
            }
        });

        return updatedReview;

    } catch (error) {
        logger.error(`Failed to update review ${id}: ${error.message}`, {
            error: {
                name: error.name,
                stack: error.stack?.split('\n')[0]
            }
        });
        throw error;
    }
};

export const deleteReviewById = async (id) => {
    logger.info(`Attempting to delete review with ID ${id}`);

    try {
        const review = await Review.findByPk(id);

        if (!review) {
            logger.warn(`Review with ID ${id} not found - cannot delete`);
            throw new Error("Review not found");
        }

        await review.destroy();

        logger.info(`Successfully deleted review ${id}`);
        return true;

    } catch (error) {
        logger.error(`Failed to delete review ${id}: ${error.message}`, {
            error: {
                name: error.name,
                stack: error.stack?.split('\n')[0]
            }
        });
        throw error;
    }
};

export const findReviewsByExhibition = async (exhibitionId, page = 1) => {
    logger.info(`Fetching reviews for exhibition ${exhibitionId}`, { page });

    try {
        const { count, rows: allReviews } = await Review.findAndCountAll({
            where: { exhibition_id: exhibitionId },
            include: [{
                model: User,
                as: "author",
                attributes: ["user_id", "name"],
                required: false
            }],
            order: [["review_id", "DESC"]],
        });

        logger.debug(`Found ${count} reviews for exhibition ${exhibitionId}`);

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

        logger.info(`Returning page ${pageIndex + 1} of ${pages.length} for exhibition ${exhibitionId}`, {
            pageType,
            pageSize: pageReviews.length,
            totalReviews: count
        });

        return {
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
        };

    } catch (error) {
        logger.error(`Failed to fetch reviews for exhibition ${exhibitionId}: ${error.message}`, {
            error: {
                name: error.name,
                stack: error.stack?.split('\n')[0]
            }
        });
        throw error;
    }
};

export const getReviewSummary = async (exhibitionId) => {
    logger.info(`Generating review summary for exhibition ${exhibitionId}`);

    try {
        const reviews = await Review.findAll({
            where: { exhibition_id: exhibitionId },
            attributes: ['rating'],
            raw: true
        });

        const totalReviews = reviews.length;
        const totalRating = reviews.reduce((sum, review) => sum + review.rating, 0);
        const averageRating = totalReviews > 0 ? (totalRating / totalReviews).toFixed(1) : 0;

        logger.debug(`Summary for exhibition ${exhibitionId}: ${totalReviews} reviews, avg rating ${averageRating}`);

        return {
            totalReviews,
            averageRating: parseFloat(averageRating)
        };

    } catch (error) {
        logger.error(`Failed to generate review summary for exhibition ${exhibitionId}: ${error.message}`, {
            error: {
                name: error.name,
                stack: error.stack?.split('\n')[0]
            }
        });
        throw error;
    }
};

export const getReviewsByUser = async (userId) => {
    logger.info(`Fetching reviews by user ${userId}`);

    try {
        const reviews = await Review.findAll({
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

        logger.info(`Found ${reviews.length} reviews for user ${userId}`);

        return reviews;

    } catch (error) {
        logger.error(`Failed to fetch reviews for user ${userId}: ${error.message}`, {
            error: {
                name: error.name,
                stack: error.stack?.split('\n')[0]
            }
        });
        throw error;
    }
};