import express from 'express';
import authMid from '../middleware/authMiddleware.js';
import { ensureRole } from '../middleware/roleMiddleware.js';
import { ensureAccess } from '../middleware/ownershipMiddleware.js';
import { param, query } from 'express-validator';
import { Exhibition } from '../models/index.js';
import {
  getAllExhibitions,
  getExhibitionById,
  getPaintingsByExhibition,
  getDashboardExhibitions,
  createExhibition,
  updateExhibition,
  publishExhibition,
  deleteExhibition,
  addPaintingsToExhibition
} from '../controllers/exhibitionController.js';

const router = express.Router();

router.get('/', getAllExhibitions); // public 
router.post('/', authMiddleware.hasToken, ensureRole('admin', 'curator'), ExhibitionsController.createExhibition);
router.get('/dashboard', authMiddleware.hasToken, ensureRole('admin', 'curator'), ExhibitionsController.getDashboardExhibitions); //dashboard
router.get('/:id', getExhibitionById);
router.put('/:id', authMiddleware.hasToken, ensureRole('admin', 'curator'), ensureAccess(Exhibition, 'id', { ownerField: 'user_id', museumField: 'museum_id' }), ExhibitionsController.updateExhibition);
router.delete('/:id', authMiddleware.hasToken, ensureRole('admin', 'curator'), ensureAccess(Exhibition, 'id', { ownerField: 'user_id', museumField: 'museum_id' }), ExhibitionsController.deleteExhibition);
router.post('/:id/publish', authMid.hasToken, ownershipGuard, publishExhibition);
router.get('/:id/paintings',
  [
    param('id').isInt().withMessage('Exhibition ID must be an integer'),
    query('page').optional().isInt({ min: 1 }),
    query('limit').optional().isInt({ min: 1 }),
  ],
  getPaintingsByExhibition
);
router.get('/:id/paintings',
  [
    param('id').isInt().withMessage('Exhibition ID must be an integer'),
    query('page').optional().isInt({ min: 1 }),
    query('limit').optional().isInt({ min: 1 }),
  ],
  getPaintingsByExhibition
);

router.get('/:id', getExhibitionById);

router.post(
  '/exhibition-paintings',
  authMid.hasToken,
  ownershipGuard,
  addPaintingsToExhibition
);

export default router;
