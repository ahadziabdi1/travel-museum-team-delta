import express from 'express';
import { getCuratorActivityHeatmap } from '../controllers/curatorController.js';

const router = express.Router();

router.get('/:id/activity-heatmap', getCuratorActivityHeatmap);

export default router;