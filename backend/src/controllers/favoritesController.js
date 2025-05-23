import * as favoritesService from '../services/favoritesService.js';

// Validation middleware is now handled in the service layer
export const validateFavorite = favoritesService.validateFavoriteMiddleware;

export const addFavorite = async (req, res) => {
  try {
    const result = await favoritesService.addFavoriteService(req.body);
    res.status(result.status).json(result);
  } catch (error) {
    res.status(error.status || 500).json({
      success: false,
      error: error.message || 'Server error',
      details: error.details
    });
  }
};

export const getFavoritesPaginated = async (req, res) => {
  try {
    const result = await favoritesService.getFavoritesPaginatedService(req.params.user_id, req.query);
    res.json(result);
  } catch (error) {
    res.status(error.status || 500).json({
      success: false,
      error: error.message || 'Server error'
    });
  }
};

export const getAllFavorites = async (req, res) => {
  try {
    const result = await favoritesService.getAllFavoritesService(req.params.user_id);
    res.json(result);
  } catch (error) {
    res.status(error.status || 500).json({
      success: false,
      error: error.message || 'Server error'
    });
  }
};

export const removeFavorite = async (req, res) => {
  try {
    const result = await favoritesService.removeFavoriteService(req.params);
    res.json(result);
  } catch (error) {
    res.status(error.status || 500).json({
      success: false,
      error: error.message || 'Server error'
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
