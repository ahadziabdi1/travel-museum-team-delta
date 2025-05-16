import { validationResult } from 'express-validator';
import { check } from 'express-validator';
import * as favoritesService from '../services/favoritesService.js';

// Validation middleware remains in controller
const validateFavorite = [
  check('user_id').isInt().withMessage('User ID must be an integer'),
  check('painting_id').isInt().withMessage('Painting ID must be an integer')
];

export const addFavorite = async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }

  const { user_id, painting_id } = req.body;

  try {
    const result = await favoritesService.addFavoriteService(user_id, painting_id);
    res.status(result.status).json({
      success: true,
      data: result.data,
      message: result.message
    });
  } catch (error) {
    console.error('Error:', error);
    const status = error.status || 500;
    res.status(status).json({
      success: false,
      error: error.message || 'Server error',
      details: error.details
    });
  }
};

export const getFavoritesPaginated = async (req, res) => {
  const { user_id } = req.params;
  const page = parseInt(req.query.page) || 1;
  const limit = parseInt(req.query.limit) || 20;

  try {
    const result = await favoritesService.getFavoritesPaginatedService(user_id, page, limit);
    res.json({
      success: true,
      data: result.data,
      meta: result.meta
    });
  } catch (error) {
    console.error('Error:', error);
    res.status(500).json({
      success: false,
      error: 'Server error',
      details: error.message
    });
  }
};

export const getAllFavorites = async (req, res) => {
  const { user_id } = req.params;

  try {
    const result = await favoritesService.getAllFavoritesService(user_id);
    res.json({
      success: true,
      data: result.data
    });
  } catch (error) {
    console.error('Error:', error);
    res.status(500).json({
      success: false,
      error: 'Server error'
    });
  }
};

export const removeFavorite = async (req, res) => {
  const { userId, paintingId } = req.params;

  try {
    const result = await favoritesService.removeFavoriteService(userId, paintingId);
    res.status(200).json({
      success: true,
      message: result.message,
      removedPaintingId: result.removedPaintingId
    });
  } catch (error) {
    console.error('Error:', error);
    const status = error.status || 500;
    res.status(status).json({
      success: false,
      error: error.message || 'Server error',
      details: error.details
    });
  }
};

export const getMostFavoritedPaintings = async (req, res) => {
  try {
    const result = await favoritesService.getMostFavoritedPaintingsService();
    res.json({
      success: true,
      data: result
    });
  } catch (error) {
    console.error('Error:', error);
    res.status(500).json({
      success: false,
      error: 'Server error',
      details: error.message
    });
  }
};
