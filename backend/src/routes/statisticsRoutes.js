import express from 'express';
import * as statisticsController from '../controllers/statisticsController.js';
import authMiddleware from '../middleware/authMiddleware.js';

const router = express.Router();

router.get('/counts', authMiddleware.hasToken, statisticsController.getStatistics);

export default router;
