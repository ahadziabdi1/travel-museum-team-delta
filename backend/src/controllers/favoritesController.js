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
    if (!req.params.user_id) {
      return res.status(400).json({
        success: false,
        error: 'User ID is required'
      });
    }

    const userId = Number(req.params.user_id);
    if (isNaN(userId)) {
      return res.status(400).json({
        success: false,
        error: 'Invalid user ID format'
      });
    }

    const result = await favoritesService.getAllFavoritesService(userId);
    res.json(result);
  } catch (error) {
    if (error.status) {
      res.status(error.status).json({
        success: false,
        error: error.message
      });
    } else {
      res.status(500).json({
        success: false,
        error: 'Server error'
      });
    }
  }
};

export const removeFavorite = async (req, res) => {
  try {
    if (!req.params) {
      return res.status(400).json({
        success: false,
        error: 'Both userId and paintingId are required'
      });
    }

    const { userId, paintingId } = req.params;

    if (userId === undefined || paintingId === undefined) {
      return res.status(400).json({
        success: false,
        error: 'Both userId and paintingId are required'
      });
    }

    if (isNaN(Number(userId)) || isNaN(Number(paintingId))) {
      return res.status(400).json({
        success: false,
        error: 'Invalid ID format'
      });
    }

    const result = await favoritesService.removeFavoriteService({
      userId: String(userId),
      paintingId: String(paintingId)
    });

    return res.json(result);
  } catch (error) {
    if (error.status) {
      res.status(error.status).json({
        success: false,
        error: error.message
      });
    } else {
      res.status(500).json({
        success: false,
        error: 'Server error'
      });
    }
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
    res.status(500).json({
      success: false,
      error: 'Server error',
      details: error.message
    });
  }
};
