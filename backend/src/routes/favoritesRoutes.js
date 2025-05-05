import express from 'express';
import { addFavorite, getFavoritesPaginated, getAllFavorites, removeFavorite } from '../controllers/favoritesController.js';

const router = express.Router();

router.post('/', addFavorite);
router.get('/user/:user_id', getFavoritesPaginated);
router.get('/:user_id', getAllFavorites);
router.delete('/:userId/:paintingId', removeFavorite);

export default router;
