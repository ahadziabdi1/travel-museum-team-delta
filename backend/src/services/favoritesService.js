import { check } from 'express-validator';
import Favorite from '../models/favorites.model.js';
import Painting from '../models/paintings.model.js';
import { Sequelize } from 'sequelize';
import logger from '../services/loggerService.js';

// Validation middleware
export const validateFavoriteMiddleware = [
    check('user_id').isInt().withMessage('User ID must be an integer'),
    check('painting_id').isInt().withMessage('Painting ID must be an integer')
];

export const addFavoriteService = async (body) => {
    const { user_id, painting_id } = body;

    logger.info('Attempting to add favorite', { user_id, painting_id });

    try {
        // Check if the painting exists
        const painting = await Painting.findByPk(painting_id);
        if (!painting) {
            logger.warn('Painting not found when adding favorite', { painting_id });
            throw { status: 404, message: 'Painting not found' };
        }

        // Check if favorite already exists
        const existing = await Favorite.findOne({
            where: { user_id, painting_id }
        });

        if (existing) {
            logger.info('Favorite already exists', { user_id, painting_id });
            return {
                status: 200,
                success: true,
                data: existing,
                message: 'Already in favorites'
            };
        }

        // Create new favorite
        const favorite = await Favorite.create({ user_id, painting_id });

        // Include the painting data in the response
        const favoriteWithPainting = await Favorite.findByPk(favorite.id, {
            include: [Painting]
        });

        logger.info('Successfully added favorite', {
            user_id,
            painting_id,
            favoriteId: favorite.id
        });

        return {
            status: 201,
            success: true,
            data: favoriteWithPainting,
            message: 'Added to favorites'
        };
    } catch (error) {
        logger.error('Error adding favorite', {
            user_id,
            painting_id,
            error: error.message,
            stack: error.stack
        });
        throw error;
    }
};

export const getFavoritesPaginatedService = async (user_id, query) => {
    const page = parseInt(query.page) || 1;
    const limit = parseInt(query.limit) || 20;
    const offset = (page - 1) * limit;

    logger.debug('Fetching paginated favorites', { user_id, page, limit });

    try {
        const { count, rows } = await Favorite.findAndCountAll({
            where: { user_id },
            include: [{
                model: Painting,
                required: true
            }],
            limit,
            offset,
            order: [['createdAt', 'DESC']]
        });

        // Filter out any potential null paintings
        const validFavorites = rows.filter(fav => fav.Painting !== null);

        logger.info('Successfully fetched paginated favorites', {
            user_id,
            count: validFavorites.length,
            total: count
        });

        return {
            success: true,
            data: validFavorites,
            meta: {
                total: count,
                page,
                limit,
                totalPages: Math.ceil(count / limit)
            }
        };
    } catch (error) {
        logger.error('Error fetching paginated favorites', {
            user_id,
            error: error.message,
            stack: error.stack
        });
        throw {
            status: 500,
            message: 'Failed to fetch favorites',
            details: error.message
        };
    }
};

export const getAllFavoritesService = async (user_id) => {
    logger.debug('Fetching all favorites', { user_id });

    try {
        const favorites = await Favorite.findAll({
            where: { user_id },
            include: [Painting]
        });

        logger.info('Successfully fetched all favorites', {
            user_id,
            count: favorites.length
        });

        return {
            success: true,
            data: favorites
        };
    } catch (error) {
        logger.error('Error fetching all favorites', {
            user_id,
            error: error.message,
            stack: error.stack
        });
        throw {
            status: 500,
            message: 'Failed to fetch favorites',
            details: error.message
        };
    }
};

export const removeFavoriteService = async ({ userId, paintingId }) => {
    logger.info('Attempting to remove favorite', { userId, paintingId });

    try {
        // Verify the painting exists first
        const painting = await Painting.findByPk(paintingId);
        if (!painting) {
            logger.warn('Painting not found when removing favorite', { paintingId });
            throw { status: 404, message: 'Painting not found' };
        }

        const deleted = await Favorite.destroy({
            where: { user_id: userId, painting_id: paintingId },
        });

        if (!deleted) {
            logger.warn('Favorite not found for removal', { userId, paintingId });
            throw { status: 404, message: 'Favorite not found' };
        }

        logger.info('Successfully removed favorite', { userId, paintingId });

        return {
            success: true,
            message: 'Favorite removed',
            removedPaintingId: paintingId
        };
    } catch (error) {
        logger.error('Error removing favorite', {
            userId,
            paintingId,
            error: error.message,
            stack: error.stack
        });
        throw error;
    }
};

export const getMostFavoritedPaintingsService = async () => {
    const results = await Favorite.findAll({
      attributes: [
        'painting_id',
        [Sequelize.fn('COUNT', Sequelize.col('Favorite.painting_id')), 'favoriteCount']
      ],
      include: [{
        model: Painting,
        attributes: ['painting_id', 'painting_title']
      }],
      group: ['Favorite.painting_id', 'Painting.painting_id'],
      order: [[Sequelize.col('favoriteCount'), 'DESC']]
    });
  
    return results.map(item => ({
      painting_id: item.painting_id,
      title: item.Painting?.painting_title || 'Unknown',
      count: parseInt(item.get('favoriteCount'))
    }));
  };
