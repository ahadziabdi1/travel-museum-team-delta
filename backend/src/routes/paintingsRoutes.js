import express from 'express';
import * as PaintingsController from '../controllers/paintingsController.js';
import upload from '../middleware/multer.js';
import authMiddleware from '../middleware/authMiddleware.js';
import { ensureRole } from '../middleware/roleMiddleware.js';
import { ensureAccess } from '../middleware/ownershipMiddleware.js';
import { Painting } from '../models/index.js';

const router = express.Router();

router.get('/', PaintingsController.getAllPaintings);
router.post('/',authMiddleware.hasToken, ensureRole('admin', 'curator'), upload.single('paintingPic'), PaintingsController.createPainting);
router.get('/dashboard',authMiddleware.hasToken, ensureRole('admin', 'curator'), PaintingsController.getDashboardPaintings);   // add pls
router.get('/unique', PaintingsController.getDistinctStyles);
router.get("/style/:style", PaintingsController.getPaintingsByStyle);
router.get('/:id', PaintingsController.getPaintingById);
router.put('/:id',authMiddleware.hasToken, ensureAccess(Painting, 'id', { ownerField: 'created_by', museumField: 'museum_id' }), upload.single('paintingPic'), PaintingsController.updatePainting);
router.delete('/:id',authMiddleware.hasToken,ensureAccess(Painting, 'id', { ownerField: 'created_by', museumField: 'museum_id' }), PaintingsController.deletePainting);

export default router;
