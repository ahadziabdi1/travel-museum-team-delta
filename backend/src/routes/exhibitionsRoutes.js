import express from 'express';
import {
    getAllExhibitions,
    getExhibitionById,
    createExhibition,
    updateExhibition,
    publishExhibition,
    deleteExhibition,
    addPaintingsToExhibition
} from '../controllers/exhibitionController.js';

const router = express.Router();

router.get('/', getAllExhibitions);
router.get('/:id', getExhibitionById);
router.post('/', createExhibition);
router.put('/:id', updateExhibition);
router.post('/:id/publish', publishExhibition);
router.delete('/:id', deleteExhibition);
router.post('/exhibition-paintings', addPaintingsToExhibition);

export default router;
