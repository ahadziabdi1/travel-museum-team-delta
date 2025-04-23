import express from 'express';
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


export default router;
