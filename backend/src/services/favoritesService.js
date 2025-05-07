import Favorite from '../models/favorites.model.js';
import Painting from '../models/paintings.model.js';

export const validateFavoriteInput = (user_id, painting_id) => {
    const errors = [];
    if (!Number.isInteger(user_id)) {
        errors.push('User ID must be an integer');
    }
    if (!Number.isInteger(painting_id)) {
        errors.push('Painting ID must be an integer');
    }
    return errors;
};

export const addFavoriteService = async (user_id, painting_id) => {
    // Check if the painting exists
    const painting = await Painting.findByPk(painting_id);
    if (!painting) {
        throw { status: 404, message: 'Painting not found' };
    }

    // Check if favorite already exists
    const existing = await Favorite.findOne({
        where: { user_id, painting_id }
    });

    if (existing) {
        return {
            status: 200,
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

    return {
        status: 201,
        data: favoriteWithPainting,
        message: 'Added to favorites'
    };
};

export const getFavoritesPaginatedService = async (user_id, page = 1, limit = 20) => {
    const offset = (page - 1) * limit;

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

    return {
        data: validFavorites,
        meta: {
            total: count,
            page,
            limit,
            totalPages: Math.ceil(count / limit)
        }
    };
};

export const getAllFavoritesService = async (user_id) => {
    const favorites = await Favorite.findAll({
        where: { user_id },
        include: [Painting]
    });

    return { data: favorites };
};

export const removeFavoriteService = async (userId, paintingId) => {
    // Verify the painting exists first
    const painting = await Painting.findByPk(paintingId);
    if (!painting) {
        throw { status: 404, message: 'Painting not found' };
    }

    const deleted = await Favorite.destroy({
        where: { user_id: userId, painting_id: paintingId },
    });

    if (!deleted) {
        throw { status: 404, message: 'Favorite not found' };
    }

    return {
        message: 'Favorite removed',
        removedPaintingId: paintingId
    };
};