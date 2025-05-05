import { validationResult } from 'express-validator';
import Favorite from '../models/favorites.model.js';
import Painting from '../models/paintings.model.js';
import { check } from 'express-validator';

// Validation inside controller
const validateFavorite = [
  check('user_id').isInt().withMessage('User ID must be an integer'),
  check('painting_id').isInt().withMessage('Painting ID must be an integer')
];

// Add to favorites (with validation inside controller)
export const addFavorite = async (req, res) => {
  // Run validation on the incoming request
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }

  const { user_id, painting_id } = req.body;

  try {
    const [favorite, created] = await Favorite.findOrCreate({
      where: { user_id, painting_id }
    });

    res.status(created ? 201 : 200).json({
      success: true,
      data: favorite,
      message: created ? 'Added to favorites' : 'Already in favorites'
    });
  } catch (error) {
    console.error('Error:', error);
    res.status(500).json({ success: false, error: 'Server error' });
  }
};


export const getFavoritesPaginated = async (req, res) => {
  const { user_id } = req.params;
  const page = parseInt(req.query.page) || 1;
  const limit = parseInt(req.query.limit) || 20;
  const offset = (page - 1) * limit;

  try {
    const { count, rows } = await Favorite.findAndCountAll({
      where: { user_id },
      include: [Painting],
      limit,
      offset,
    });

    res.json({
      success: true,
      data: rows,
      meta: { total: count, page, limit },
    });
  } catch (error) {
    console.error('Error:', error);
    res.status(500).json({ success: false, error: 'Server error' });
  }
};


export const getAllFavorites = async (req, res) => {
  const { user_id } = req.params;

  try {
    const favorites = await Favorite.findAll({
      where: { user_id },
      include: [Painting]
    });

    res.json({ success: true, data: favorites });
  } catch (error) {
    console.error('Error:', error);
    res.status(500).json({ success: false, error: 'Server error' });
  }
};

export const removeFavorite = async (req, res) => {
  const { userId, paintingId } = req.params;  

  try {
    const deleted = await Favorite.destroy({
      where: { user_id: userId, painting_id: paintingId },
    });

    if (deleted) {
      res.status(200).json({ success: true, message: 'Favorite removed' });
    } else {
      res.status(404).json({ success: false, message: 'Favorite not found' });
    }
  } catch (err) {
    res.status(500).json({ success: false, error: 'Server error' });
  }
};

