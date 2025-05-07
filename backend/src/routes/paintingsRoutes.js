import express from 'express';
import * as PaintingsController from '../controllers/paintingsController.js';
import upload from '../middleware/multer.js';
import authMiddleware from '../middleware/authMiddleware.js';

const router = express.Router();

router.get('/', PaintingsController.getAllPaintings);
router.get('/unique', PaintingsController.getDistinctStyles);
router.get("/style/:style", PaintingsController.getPaintingsByStyle);
router.get('/:id', PaintingsController.getPaintingById);
router.post('/', upload.single('paintingPic'), PaintingsController.createPainting);
router.put('/:id', upload.single('paintingPic'), PaintingsController.updatePainting);
router.delete('/:id', PaintingsController.deletePainting);
router.get('/by-user/:userId', authMiddleware.hasToken, PaintingsController.getPaintingsByUser);

export default router;
