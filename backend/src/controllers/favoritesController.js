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
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }

  const { user_id, painting_id } = req.body;

  try {
    // First check if the painting exists
    const painting = await Painting.findByPk(painting_id);
    if (!painting) {
      return res.status(404).json({ 
        success: false, 
        error: 'Painting not found' 
      });
    }

    // Check if favorite already exists
    const existing = await Favorite.findOne({ 
      where: { user_id, painting_id } 
    });

    if (existing) {
      return res.status(200).json({ 
        success: true,
        data: existing,
        message: 'Already in favorites'
      });
    }

    // Create new favorite
    const favorite = await Favorite.create({ user_id, painting_id });
    
    // Include the painting data in the response
    const favoriteWithPainting = await Favorite.findByPk(favorite.id, {
      include: [Painting]
    });

    res.status(201).json({
      success: true,
      data: favoriteWithPainting,
      message: 'Added to favorites'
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

export const getFavoritesPaginated = async (req, res) => {
  const { user_id } = req.params;
  const page = parseInt(req.query.page) || 1;
  const limit = parseInt(req.query.limit) || 20;
  const offset = (page - 1) * limit;

  try {
    const { count, rows } = await Favorite.findAndCountAll({
      where: { user_id },
      include: [{
        model: Painting,
        required: true // Ensures we only get favorites with existing paintings
      }],
      limit,
      offset,
      order: [['createdAt', 'DESC']] // Newest favorites first
    });

    // Filter out any potential null paintings (shouldn't happen with required: true)
    const validFavorites = rows.filter(fav => fav.Painting !== null);

    res.json({
      success: true,
      data: validFavorites,
      meta: { 
        total: count, 
        page, 
        limit,
        totalPages: Math.ceil(count / limit)
      },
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
    // Verify the painting exists first
    const painting = await Painting.findByPk(paintingId);
    if (!painting) {
      return res.status(404).json({ 
        success: false, 
        message: 'Painting not found' 
      });
    }

    const deleted = await Favorite.destroy({
      where: { user_id: userId, painting_id: paintingId },
    });

    if (deleted) {
      res.status(200).json({ 
        success: true, 
        message: 'Favorite removed',
        removedPaintingId: paintingId 
      });
    } else {
      res.status(404).json({ 
        success: false, 
        message: 'Favorite not found' 
      });
    }
  } catch (err) {
    console.error('Error:', err);
    res.status(500).json({ 
      success: false, 
      error: 'Server error',
      details: err.message 
    });
  }
};

