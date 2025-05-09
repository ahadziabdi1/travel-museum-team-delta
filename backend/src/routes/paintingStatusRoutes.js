import express from 'express';
import controller from '../controllers/paintingStatusController.js';
import auth from '../middleware/authMiddleware.js';
import { ensureRole } from '../middleware/roleMiddleware.js';
import { ensureAccess } from '../middleware/ownershipMiddleware.js';
import PaintingStatus from '../models/paintingStatus.model.js';
import upload from '../middleware/multer.js';

const router = express.Router();

router.get(
    '/painting/:paintingId/status',
    //   auth.hasToken,
    //   ensureRole('admin', 'curator'),
    controller.getStatusesByPaintingId
);

router.post(
    '/painting/:paintingId/status',
    // auth.hasToken,
    // ensureRole('admin', 'curator'),
    upload.single('damagedPic'),
    controller.createStatusForPainting
);

router.delete(
    '/:statusId',
    // auth.hasToken,
    // ensureRole('admin', 'curator'), 
    // ensureAccess(PaintingStatus, 'statusId'),
    controller.deleteStatus
);

export default router;
