import express from 'express';
import { param, query } from 'express-validator';
import {
    getAllExhibitions,
    getExhibitionById,
    createExhibition,
    updateExhibition,
    publishExhibition,
    deleteExhibition,
    addPaintingsToExhibition,
    getPaintingsByExhibition
} from '../controllers/exhibitionController.js';

const router = express.Router();

router.get('/', getAllExhibitions);
router.get('/:id', getExhibitionById);
router.post('/', createExhibition);
router.put('/:id', updateExhibition);
router.post('/:id/publish', publishExhibition);
router.delete('/:id', deleteExhibition);
router.post('/exhibition-paintings', addPaintingsToExhibition);
router.get(
    '/:id/paintings',
    [
        param('id').isInt().withMessage('Exhibition ID must be an integer'),
        query('page').optional().isInt({ min: 1 }).withMessage('Page must be a positive integer'),
        query('limit').optional().isInt({ min: 1 }).withMessage('Limit must be a positive integer'),
    ],
    getPaintingsByExhibition
);

export default router;
