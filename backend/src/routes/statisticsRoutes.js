import express from 'express';
import * as statisticsController from '../controllers/statisticsController.js';
import authMiddleware from '../middleware/authMiddleware.js';

const router = express.Router();

router.get('/counts', authMiddleware.hasToken, statisticsController.getStatistics);
router.get("/user-monthly-chart", authMiddleware.hasToken, statisticsController.getUserMonthlyChart);
router.get('/curators/stats', authMiddleware.hasToken, statisticsController.getCuratorsStats);
router.get("/chart/active-users/raw", authMiddleware.hasToken, statisticsController.getActiveUserTimestamps);
router.get('/users-block-stats', authMiddleware.hasToken, statisticsController.getUserBlockStats);
router.get('/curator-favorites/:curatorId', authMiddleware.hasToken, statisticsController.getCuratorPaintingsFavoriteStats);
router.get('/:id/activity-heatmap', authMiddleware.hasToken, statisticsController.getCuratorActivityHeatmap);

export default router;
