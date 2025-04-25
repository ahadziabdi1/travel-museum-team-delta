import Artist from '../models/artists.model.js';
import { Op } from 'sequelize';

// Validation functions
const validateCreateArtist = (data) => {
    const errors = {};

    if (!data.user_id) {
        errors.user_id = 'User ID is required';
    } else if (isNaN(data.user_id)) {
        errors.user_id = 'User ID must be a number';
    }

    if (!data.artist_name) {
        errors.artist_name = 'Artist name is required';
    } else if (data.artist_name.length > 255) {
        errors.artist_name = 'Artist name must be less than 255 characters';
    }

    if (!data.birth_year) {
        errors.birth_year = 'Birth year is required';
    } else if (isNaN(data.birth_year)) {
        errors.birth_year = 'Birth year must be a number';
    } else if (data.birth_year < 1000 || data.birth_year > new Date().getFullYear()) {
        errors.birth_year = `Birth year must be between 1000 and ${new Date().getFullYear()}`;
    }

    if (!data.nationality) {
        errors.nationality = 'Nationality is required';
    } else if (data.nationality.length > 100) {
        errors.nationality = 'Nationality must be less than 100 characters';
    }

    if (data.death_year) {
        if (isNaN(data.death_year)) {
            errors.death_year = 'Death year must be a number';
        } else if (data.death_year < 1000 || data.death_year > new Date().getFullYear()) {
            errors.death_year = `Death year must be between 1000 and ${new Date().getFullYear()}`;
        } else if (data.birth_year && data.death_year < data.birth_year) {
            errors.death_year = 'Death year cannot be before birth year';
        }
    }

    if (!data.artistPic_url) {
        errors.artistPic_url = 'Artist picture URL is required';
    } else if (!isValidUrl(data.artistPic_url)) {
        errors.artistPic_url = 'Artist picture URL must be a valid URL';
    }

    return {
        error: Object.keys(errors).length ? errors : null
    };
};

const validateUpdateArtist = (data) => {
    const errors = {};

    for (const [key, value] of Object.entries(data)) {
        if (value === '') {
            errors[key] = `Field '${key}' cannot be empty`;
        }
    }

    if (data.artist_name && data.artist_name.length > 255) {
        errors.artist_name = 'Artist name must be less than 255 characters';
    }

    if (data.birth_year) {
        if (isNaN(data.birth_year)) {
            errors.birth_year = 'Birth year must be a number';
        } else if (data.birth_year < 1000 || data.birth_year > new Date().getFullYear()) {
            errors.birth_year = `Birth year must be between 1000 and ${new Date().getFullYear()}`;
        }
    }

    if (data.death_year) {
        if (isNaN(data.death_year)) {
            errors.death_year = 'Death year must be a number';
        } else if (data.death_year < 1000 || data.death_year > new Date().getFullYear()) {
            errors.death_year = `Death year must be between 1000 and ${new Date().getFullYear()}`;
        } else if (data.birth_year && data.death_year < data.birth_year) {
            errors.death_year = 'Death year cannot be before birth year';
        }
    }

    if (data.nationality && data.nationality.length > 100) {
        errors.nationality = 'Nationality must be less than 100 characters';
    }

    if (data.artistPic_url && !isValidUrl(data.artistPic_url)) {
        errors.artistPic_url = 'Artist picture URL must be a valid URL';
    }

    return {
        error: Object.keys(errors).length ? errors : null
    };
};

// Helper function to validate URLs
function isValidUrl(string) {
    try {
        new URL(string);
        return true;
    } catch (_) {
        return false;
    }
}

export const createArtist = async (req, res) => {
    try {
        const { error } = validateCreateArtist(req.body);
        if (error) {
            return res.status(400).json({ errors: error });
        }

        const existingArtist = await Artist.findOne({
            where: { artist_name: req.body.artist_name }
        });

        if (existingArtist) {
            return res.status(409).json({ error: 'Artist name must be unique' });
        }

        const artist = await Artist.create(req.body);

        req.io.emit('artist:created', artist);

        return res.status(201).json(artist);
    } catch (error) {
        return res.status(500).json({ error: error.message });
    }
};

export const getArtists = async (req, res) => {
    try {
        const { page = 1, limit = 20, search, nationality } = req.query;
        const offset = (page - 1) * limit;
        let whereClause = {};

        // Search by artist name (first or last name)
        if (search) {
            whereClause[Op.or] = [
                { artist_name: { [Op.iLike]: `%${search}%` } },
            ];
        }

        // Filter by nationality
        if (nationality) {
            whereClause.nationality = { [Op.iLike]: `%${nationality}%` };
        }

        const count = await Artist.count({ where: whereClause });
        const artists = await Artist.findAll({
            where: whereClause,
            limit: parseInt(limit),
            offset: parseInt(offset),
            order: [['artist_name', 'ASC']],
            include: [
                // { association: 'creator', attributes: ['user_id', 'username', 'email'] },
                // { association: 'paintings', attributes: ['painting_id', 'title'] }
            ]
        });

        return res.status(200).json({
            artists,
            totalArtists: count,
            totalPages: Math.ceil(count / limit),
        });
    } catch (error) {
        return res.status(500).json({ error: error.message });
    }
};

export const getArtistById = async (req, res) => {
    try {
        const artist = await Artist.findByPk(req.params.id, {
            include: [
                // { association: 'creator', attributes: ['user_id', 'username', 'email'] },
                // { association: 'paintings' }
            ]
        });

        if (!artist) {
            return res.status(404).json({ error: 'Artist not found' });
        }

        return res.status(200).json(artist);
    } catch (error) {
        return res.status(500).json({ error: error.message });
    }
};

export const updateArtist = async (req, res) => {
    try {
        const { error } = validateUpdateArtist(req.body);
        if (error) {
            return res.status(400).json({ errors: error });
        }

        const [updated] = await Artist.update(req.body, {
            where: { artist_id: req.params.id }
        });

        if (updated === 0) {
            return res.status(404).json({ error: 'Artist not found or no changes applied' });
        }

        const updatedArtist = await Artist.findByPk(req.params.id);

        req.io.emit('artist:updated', updatedArtist);

        return res.status(200).json(updatedArtist);
    } catch (error) {
        return res.status(500).json({ error: error.message });
    }
};

export const deleteArtist = async (req, res) => {
    try {
        const artist = await Artist.findByPk(req.params.id);
        if (!artist) {
            return res.status(404).json({ success: false, message: 'Artist not found' });
        }

        const deleted = await Artist.destroy({
            where: { artist_id: req.params.id }
        });

        if (deleted === 0) {
            return res.status(404).json({ success: false, message: 'Artist not found' });
        }

        req.io.emit('artist:deleted', { artist_id: req.params.id });

        return res.status(200).json({ success: true, message: 'Artist successfully deleted' });
    } catch (error) {
        return res.status(500).json({ error: error.message });
    }
};
