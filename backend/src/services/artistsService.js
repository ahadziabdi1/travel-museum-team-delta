import Artist from "../models/artists.model.js";
import Painting from "../models/paintings.model.js";
import User from "../models/users.model.js";
import { Op, fn, col } from 'sequelize';

// Helper functions
const isEmpty = (value) => {
    if (value === undefined || value === null) return true;
    if (typeof value === 'string') return value.trim() === '';
    if (typeof value === 'number') return false;
    return true;
};

const isValidUrl = (string) => {
    try {
        new URL(string);
        return true;
    } catch (_) {
        if (typeof string === 'string' && string.startsWith('/')) {
            return true;
        }
        return false;
    }
};

// Validation functions
export const validateCreateArtist = (data, req) => {
    const errors = {};
    const currentYear = new Date().getFullYear();

    const requiredFields = {
        user_id: {
            message: 'User ID is required',
            validate: (value) => {
                if (isEmpty(value)) return 'User ID cannot be empty';
                if (isNaN(value)) return 'User ID must be a number';
                return true;
            }
        },
        artist_name: {
            message: 'Artist name is required',
            validate: (value) => {
                if (isEmpty(value)) return 'Artist name cannot be empty';
                if (value.length > 255) return 'Artist name must be less than 255 characters';
                return true;
            }
        },
        birth_year: {
            message: 'Birth year is required',
            validate: (value) => {
                if (isEmpty(value)) return 'Birth year cannot be empty';
                if (isNaN(value)) return 'Birth year must be a number';
                if (value < 1000 || value > currentYear) return `Birth year must be between 1000 and ${currentYear}`;
                return true;
            }
        },
        nationality: {
            message: 'Nationality is required',
            validate: (value) => {
                if (isEmpty(value)) return 'Nationality cannot be empty';
                if (value.length > 100) return 'Nationality must be less than 100 characters';
                return true;
            }
        },
        biography: {
            message: 'Description is required',
            validate: (value) => {
                if (isEmpty(value)) return 'Description cannot be empty';
                return true;
            }
        },
        death_year: {
            validate: (value) => {
                if (value === '') return 'Death year cannot be empty (use null instead)';
                if (value !== null && value !== undefined) {
                    if (isNaN(value)) return 'Death year must be a number or null';
                    if (value < data.birth_year) return 'Death year must be after birth year';
                    if (value > currentYear) return `Death year must not be in the future`;
                }
                return true;
            }
        }
    };

    for (const [field, validation] of Object.entries(requiredFields)) {
        if (data[field] === undefined && validation.message) {
            errors[field] = validation.message;
        } else if (validation.validate) {
            const validationResult = validation.validate(data[field]);
            if (validationResult !== true) {
                errors[field] = validationResult;
            }
        }
    }

    if (!data.artistPic_url && !req?.file) {
        errors.artistPic_url = 'Artist picture is required (either upload file or provide URL)';
    } else if (data.artistPic_url && !data.artistPic_url.startsWith('/uploads/') && !isValidUrl(data.artistPic_url)) {
        errors.artistPic_url = 'Artist picture URL must be a valid URL or file path';
    }

    return {
        isValid: Object.keys(errors).length === 0,
        errors: Object.keys(errors).length ? errors : null
    };
};

export const validateUpdateArtist = (data) => {
    const errors = {};
    const currentYear = new Date().getFullYear();

    if (data.user_id !== undefined) {
        if (isEmpty(data.user_id)) {
            errors.user_id = 'User ID cannot be empty';
        } else if (isNaN(data.user_id)) {
            errors.user_id = 'User ID must be a number';
        }
    }

    if (data.artist_name !== undefined) {
        if (isEmpty(data.artist_name)) {
            errors.artist_name = 'Artist name cannot be empty';
        } else if (data.artist_name.length > 255) {
            errors.artist_name = 'Artist name must be less than 255 characters';
        }
    }

    if (data.birth_year !== undefined) {
        if (isEmpty(data.birth_year)) {
            errors.birth_year = 'Birth year cannot be empty';
        } else if (isNaN(data.birth_year)) {
            errors.birth_year = 'Birth year must be a number';
        } else if (data.birth_year < 1000 || data.birth_year > currentYear) {
            errors.birth_year = `Birth year must be between 1000 and ${currentYear}`;
        }
    }

    if (data.nationality !== undefined) {
        if (isEmpty(data.nationality)) {
            errors.nationality = 'Nationality cannot be empty';
        } else if (data.nationality.length > 100) {
            errors.nationality = 'Nationality must be less than 100 characters';
        }
    }

    if (data.biography !== undefined) {
        if (isEmpty(data.biography)) {
            errors.biography = 'Description cannot be empty';
        }
    }

    if (data.death_year !== undefined) {
        if (data.death_year === '') {
            errors.death_year = 'Death year cannot be empty (use null instead)';
        } else if (data.death_year !== null) {
            if (isNaN(data.death_year)) {
                errors.death_year = 'Death year must be a number or null';
            } else if (data.birth_year && data.death_year < data.birth_year) {
                errors.death_year = 'Death year must be after birth year';
            } else if (data.death_year > currentYear) {
                errors.death_year = `Death year must not be in the future`;
            }
        }
    }

    if (data.artistPic_url !== undefined) {
        if (isEmpty(data.artistPic_url)) {
            errors.artistPic_url = 'Artist picture URL cannot be empty';
        } else if (!data.artistPic_url.startsWith('/uploads/') && !isValidUrl(data.artistPic_url)) {
            errors.artistPic_url = 'Artist picture URL must be a valid URL or file path';
        }
    }

    return {
        isValid: Object.keys(errors).length === 0,
        errors: Object.keys(errors).length ? errors : null
    };
};

// Service functions
export const getAllArtists = async (page = 1, limit = 20, search, nationality) => {
    const offset = (page - 1) * limit;
    let whereClause = {};

    if (search) {
        whereClause[Op.or] = [
            { artist_name: { [Op.iLike]: `%${search}%` } },
        ];
    }

    if (nationality) {
        whereClause.nationality = { [Op.iLike]: `%${nationality}%` };
    }

    const count = await Artist.count({ where: whereClause });

    const artists = await Artist.findAll({
        where: whereClause,
        limit: parseInt(limit),
        offset: parseInt(offset),
        order: [['artist_name', 'ASC']],
    });

    return {
        artists,
        totalArtists: count,
        totalPages: Math.ceil(count / limit),
    };
};

export const getArtistById = async (id) => {
    const artist = await Artist.findByPk(id, {
        include: [
            {
                model: Painting,
                as: 'paintings',
            },
        ],
    });
    if (!artist) {
        throw new Error('Artist not found');
    }
    return artist;
};

export const createArtist = async (artistData) => {
    const existingArtist = await Artist.findOne({
        where: { artist_name: artistData.artist_name }
    });

    if (existingArtist) {
        throw { status: 409, message: 'Artist already exists' };
    }

    return await Artist.create(artistData);
};

export const updateArtist = async (id, updateData) => {
    const currentArtist = await Artist.findByPk(id);
    if (!currentArtist) {
        throw { status: 404, message: 'Artist not found' };
    }

    const [updated] = await Artist.update(updateData, {
        where: { artist_id: id }
    });

    if (updated === 0) {
        throw { status: 404, message: 'No changes applied' };
    }

    return await Artist.findByPk(id);
};

export const getArtistsByUser = async (user_id, page = 1, limit = 20) => {
    const userId = parseInt(user_id);
    const pageNum = parseInt(page);
    const limitNum = parseInt(limit);
    const offset = (pageNum - 1) * limitNum;
    const whereClause = { user_id: userId };

    const count = await Artist.count({ where: whereClause });
    const artists = await Artist.findAll({
        where: whereClause,
        limit: limitNum,
        offset: offset,
        order: [['artist_name', 'ASC']]
    });

    return {
        artists,
        pagination: {
            totalItems: count,
            totalPages: Math.ceil(count / limitNum),
            currentPage: pageNum,
            itemsPerPage: limitNum
        }
    };
};

export const deleteArtist = async (id) => {
    const artist = await Artist.findByPk(id);
    if (!artist) {
        throw { status: 404, message: 'Artist not found' };
    }

    const artistData = artist.get({ plain: true });

    const deleted = await Artist.destroy({
        where: { artist_id: id }
    });

    if (deleted === 0) {
        throw { status: 404, message: 'Artist not found' };
    }

    return artistData;
};


export const getArtistsForDashboard = async (
    page = 1,
    limit = 20,
    search,
    nationality,
    user    // { id, role, museum_id }
) => {
    const offset = (page - 1) * limit;

    // 1) Base filters
    const where = {};
    if (search) where.artist_name = { [Op.iLike]: `%${search}%` };
    if (nationality) where.nationality = { [Op.iLike]: `%${nationality}%` };

    // 2) Curator-only extra logic
    if (user.role === "curator") {
        // 1) Fetch distinct artist IDs from paintings *they* own
        const rows = await Painting.findAll({
            attributes: [[fn("DISTINCT", col("artist_id")), "artist_id"]],
            where: { user_id: user.id },
            raw: true
        });
        const paintingArtistIds = rows.map(r => r.artist_id);

        // 2) Build an OR‐clause array only out of *real* conditions
        const orClauses = [{ user_id: user.id }];
        if (paintingArtistIds.length > 0) {
            orClauses.push({ artist_id: { [Op.in]: paintingArtistIds } });
        }
        where[Op.or] = orClauses;
    }

    // 3) Count & fetch with creator include
    const totalItems = await Artist.count({ where });
    const artists = await Artist.findAll({
        where,
        include: [{
            model: User,
            as: "creator",
            attributes: [
                ["user_id", "id"],
                "name"
            ]
        }],
        limit,
        offset,
        order: user.role === "curator"
            ? [["createdAt", "DESC"]]
            : [["artist_name", "ASC"]]
    });

    return {
        artists,
        pagination: {
            totalItems,
            totalPages: Math.ceil(totalItems / limit),
            currentPage: page,
            itemsPerPage: limit
        }
    };
};

export const getNationalities = async () => {
    const rawList = await Artist.findAll({
        attributes: [[fn("DISTINCT", col("nationality")), "nationality"]],
        order: [["nationality", "ASC"]],
        raw: true
    });

    return rawList
        .map((row) => row.nationality)
        .filter((n) => !!n);
};