import express from 'express';
import authMiddleware from '../middleware/authMiddleware.js';
import { ensureRole } from '../middleware/roleMiddleware.js';
import { ensureAccess } from '../middleware/ownershipMiddleware.js';
import { param, query, body } from 'express-validator';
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
  addPaintingsToExhibition,
  getAvailablePaintings,
  removePaintingsFromExhibition,
  getAllAvailablePaintings,
  getCuratorExhibitionStats,
} from '../controllers/exhibitionController.js';

const router = express.Router();

router.get('/', getAllExhibitions); // public get exhibitons
router.post('/', authMiddleware.hasToken, ensureRole('admin', 'curator'), createExhibition); // post na dashboard
router.get('/dashboard', authMiddleware.hasToken, ensureRole('admin', 'curator'), getDashboardExhibitions); //dashboard
router.get('/available-paintings', authMiddleware.hasToken, getAllAvailablePaintings); //global
router.post(
  '/exhibition-paintings',
  authMiddleware.hasToken,
  ensureRole('admin', 'curator'),
  ensureAccess(Exhibition, 'id', { ownerField: 'user_id', museumField: 'museum_id' }),
  // validate that they passed a numeric exhibition_id and an array of numeric painting_ids
  body('exhibition_id').isInt().withMessage('Exhibition ID must be an integer'),
  body('painting_ids').isArray({ min: 1 }).withMessage('Must supply at least one painting ID'),
  body('painting_ids.*').isInt().withMessage('Painting IDs must be integers'),
  addPaintingsToExhibition
);
router.get('/temp/available-paintings', authMiddleware.hasToken, ensureRole('admin', 'curator'), getAvailablePaintings);
router.post('/:id/publish', authMiddleware.hasToken, ensureRole('admin', 'curator'), ensureAccess(Exhibition, 'id', { ownerField: 'user_id', museumField: 'museum_id' }), publishExhibition);
router.get('/:id/paintings',
  [
    param('id').isInt().withMessage('Exhibition ID must be an integer'),
    query('page').optional().isInt({ min: 1 }),
    query('limit').optional().isInt({ min: 1 }),
  ],
  getPaintingsByExhibition
);
router.get(
  '/:id/available-paintings',
  authMiddleware.hasToken,
  ensureRole('admin', 'curator'),
  ensureAccess(Exhibition, 'id', { ownerField: 'user_id', museumField: 'museum_id' }),

  // param validator
  param('id').isInt().withMessage('Exhibition ID must be an integer'),

  // ← here’s your Express handler
  getAvailablePaintings
);
router.delete('/:id/paintings', authMiddleware.hasToken, ensureRole('admin', 'curator'), ensureAccess(Exhibition, 'id', { ownerField: 'user_id', museumField: 'museum_id' }), removePaintingsFromExhibition);
router.get('/:id', getExhibitionById); // public get exhibiton 
router.put('/:id', authMiddleware.hasToken, ensureRole('admin', 'curator'), ensureAccess(Exhibition, 'id', { ownerField: 'user_id', museumField: 'museum_id' }), updateExhibition); // edit 
router.delete('/:id', authMiddleware.hasToken, ensureRole('admin', 'curator'), ensureAccess(Exhibition, 'id', { ownerField: 'user_id', museumField: 'museum_id' }), deleteExhibition);
router.get('/curator/:curatorId/stats', getCuratorExhibitionStats);

export default router;
