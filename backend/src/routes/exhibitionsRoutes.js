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

router.get('/dashboard', authMid.hasToken, getDashboardExhibitions);

router.get('/', getAllExhibitions);

router.get('/:id/paintings',
  [
    param('id').isInt().withMessage('Exhibition ID must be an integer'),
    query('page').optional().isInt({ min: 1 }),
    query('limit').optional().isInt({ min: 1 }),
  ],
  getPaintingsByExhibition
);

router.get('/:id', getExhibitionById);
router.post('/',authMid.hasToken, ensureRole('admin', 'curator'), createExhibition);

const ownershipGuard = ensureAccess(
  Exhibition,
  'id',
  { ownerField: 'user_id', museumField: 'museum_id' }
);

router.put('/:id', authMid.hasToken, ownershipGuard, updateExhibition);
router.post('/:id/publish', authMid.hasToken, ownershipGuard, publishExhibition);
router.delete('/:id', authMid.hasToken, ownershipGuard, deleteExhibition);

router.post(
  '/exhibition-paintings',
  authMid.hasToken,
  ownershipGuard,
  addPaintingsToExhibition
);

export default router;
