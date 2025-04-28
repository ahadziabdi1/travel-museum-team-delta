import express from 'express';
import { body, param } from 'express-validator';
import authMiddleware from '../middleware/authMiddleware.js';
import PaintingsController from '../controllers/paintingsController.js';

const router = express.Router();

router.get(
    '/',
    PaintingsController.getAllPaintings
);

router.get(
    '/:id',
    param('id').isInt().withMessage('ID must be an integer'),
    PaintingsController.getPaintingById
);
router.post(
    '/',
    body('painting_title')
        .notEmpty().withMessage('Title is required'),
    body('artist_id')
        .isInt().withMessage('Artist ID is required'),
    body('user_id')
        .isInt().withMessage('User ID is required'),
    body('year')
        .isInt().withMessage('Year must be an integer'),
    body('paintingPic_url')
        .notEmpty().withMessage('Painting picture is required'),
    body('painting_location')
        .notEmpty().withMessage('Painting location is required'),
    body('painting_description')
        .notEmpty().withMessage('Painting description is required'),
    body('style')
        .notEmpty().withMessage('Style is required'),
    PaintingsController.createPainting
);
router.put(
    '/:id',
    body('painting_title')
        .optional()
        .notEmpty().withMessage('Title is required'),
    body('artist_id')
        .isInt().withMessage('Artist ID is required'),
    body('user_id')
        .isInt().withMessage('User ID is required'),
    body('year')
        .optional()
        .isInt().withMessage('Year must be an integer'),
    body('paintingPic_url')
        .optional()
        .notEmpty().withMessage('Painting picture is required'),
    body('painting_location')
        .optional()
        .notEmpty().withMessage('Painting location is required'),
    body('painting_description')
        .optional()
        .notEmpty().withMessage('Painting description is required'),
    body('style')
        .optional()
        .isIn(['abstract', 'realism', 'portrait', ])
        .notEmpty().withMessage('Style is required'),
    PaintingsController.updatePainting
);
router.delete(
    '/:id',
    param('id').isInt().withMessage('ID must be an integer'),
    PaintingsController.deletePainting
);

router.get(
    '/by-user/:userId',
    authMiddleware.hasToken,
    PaintingsController.getPaintingsByUser
  );
  


export default router;