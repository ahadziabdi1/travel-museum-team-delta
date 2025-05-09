import express from 'express';
import authMid from '../middleware/authMiddleware.js';
import * as reviewController from '../controllers/reviewsController.js';

import {
  getAllReviews,
  getReviewById,
  createReview,
  updateReview,
  deleteReview,
  getReviewsByExhibition,
  getReviewSummaryByExhibition
} from '../controllers/reviewsController.js';
const router = express.Router();
router.get('/', getAllReviews);
router.get('/:id', getReviewById);
router.post('/', createReview);
router.put('/:id', updateReview);
router.delete('/:id', deleteReview);
router.get('/exhibition/:exhibitionId', getReviewsByExhibition);
router.get('/exhibition/:exhibitionId/summary', getReviewSummaryByExhibition);
router.get('/user/me', authMid.hasToken, reviewController.getReviewsByUser);
export default router;