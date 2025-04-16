import express from 'express';
import {
  getAllPaintings,
  getPaintingById,
  createPainting,
  updatePainting,
  deletePainting
} from '../controllers/paintingsController.js';

const router = express.Router();

router.get('/', getAllPaintings);
router.get('/:id', getPaintingById);
router.post('/', createPainting);
router.put('/:id', updatePainting);
router.delete('/:id', deletePainting);

export default router;
