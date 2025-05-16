import express from 'express';
import * as statisticsController from '../controllers/statisticsController.js';
import authMiddleware from '../middleware/authMiddleware.js';

const router = express.Router();

router.get('/counts', authMiddleware.hasToken, statisticsController.getStatistics);
router.get("/user-monthly-chart", statisticsController.getUserMonthlyChart);
router.get('/curators/stats', statisticsController.getCuratorsStats);

export default router;
