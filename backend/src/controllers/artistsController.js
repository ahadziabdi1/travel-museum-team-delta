import * as artistService from '../services/artistsService.js';
import { Artist, Painting } from '../models/index.js';
import logger from '../services/loggerService.js';

export const getArtists = async (req, res) => {
    try {
        const { page = 1, limit = 20, search, nationality } = req.query;
        const result = await artistService.getAllArtists(page, limit, search, nationality);
        return res.status(200).json(result);
    } catch (error) {
        logger.error(`Error fetching artists: ${error.message}`, { stack: error.stack });
        return res.status(500).json({ error: error.message });
    }
};

export const getArtistById = async (req, res) => {
    try {
        const artist = await artistService.getArtistById(req.params.id);
        if (!artist) {
            logger.warn(`Artist not found: ID=${req.params.id}`);
            return res.status(404).json({ error: 'Artist not found' });
        }
        return res.status(200).json(artist);
    } catch (error) {
        logger.error(`Error fetching artist by ID ${req.params.id}: ${error.message}`, { stack: error.stack });
        return res.status(error.status || 500).json({ error: error.message });
    }
};

export const createArtist = async (req, res) => {
    try {
        const clean = (value) => value === "" || value === "null" ? null : value;

        const {
            user_id,
            artist_name,
            birth_year,
            death_year,
            nationality,
            biography,
            artistPic_url: rawUrl
        } = req.body;

        const cleanedData = {
            user_id,
            artist_name,
            birth_year: clean(birth_year),
            death_year: clean(death_year),
            nationality,
            biography,
            artistPic_url: clean(rawUrl),
        };

        if (req.file) {
            cleanedData.artistPic_url = `/uploads/${req.file.filename}`;
        }

        const { isValid, errors } = artistService.validateCreateArtist(cleanedData, req);
        if (!isValid) {
            const message = Object.values(errors).join('; ');
            logger.error(`Error creating artist: ${message}`);
            return res.status(422).json({ success: false, message: "Validation failed", errors });
        }

        const artist = await artistService.createArtist(cleanedData);
        req.io.emit("artist:created", artist);
        return res.status(201).json({ success: true, message: "Artist created successfully", data: artist });

    } catch (error) {
        logger.error(`Artist creation failed: ${error.message}`, { stack: error.stack });
        return res.status(error.status || 500).json({ success: false, error: error.message });
    }
};

export const updateArtist = async (req, res) => {
    try {
        const { id } = req.params;
        const {
            user_id,
            artist_name,
            birth_year,
            death_year,
            nationality,
            biography,
            artistPic_url: bodyPicUrl
        } = req.body;

        const currentArtist = await artistService.getArtistById(id);
        if (!currentArtist) {
            logger.warn(`Artist not found for update: ID=${id}`);
            return res.status(404).json({ error: 'Artist not found' });
        }

        let artistPic_url;
        if (req.file) {
            artistPic_url = `/uploads/${req.file.filename}`;
        } else if (bodyPicUrl !== undefined) {
            artistPic_url = bodyPicUrl || null;
        } else {
            artistPic_url = currentArtist.artistPic_url;
        }

        const updateData = {
            user_id: user_id || currentArtist.user_id,
            artist_name: artist_name || currentArtist.artist_name,
            birth_year: birth_year || currentArtist.birth_year,
            death_year: death_year !== undefined ? death_year : currentArtist.death_year,
            nationality: nationality || currentArtist.nationality,
            biography: biography || currentArtist.biography,
            artistPic_url
        };

        const { isValid, errors } = artistService.validateUpdateArtist(updateData);
        if (!isValid) {
            const message = Object.values(errors).join('; ');
            logger.error(`Error updating artist ID=${id}: ${message}`);
            return res.status(400).json({ errors });
        }

        const updatedArtist = await artistService.updateArtist(id, updateData);
        req.io.emit('artist:updated', updatedArtist);
        return res.status(200).json(updatedArtist);
    } catch (error) {
        logger.error(`Artist update failed ID=${req.params.id}: ${error.message}`, { stack: error.stack });
        return res.status(error.status || 500).json({ error: error.message });
    }
};

export const getArtistsByUserId = async (req, res) => {
    try {
        const { user_id } = req.params;
        const { page = 1, limit = 20 } = req.query;

        if (!user_id || isNaN(user_id)) {
            return res.status(400).json({ success: false, message: 'Valid user ID is required' });
        }

        const result = await artistService.getArtistsByUser(user_id, page, limit);
        return res.status(200).json({ success: true, data: result });
    } catch (error) {
        logger.error(`Error fetching artists by user ID=${req.params.user_id}: ${error.message}`, { stack: error.stack });
        return res.status(500).json({ success: false, message: 'Failed to fetch artists', error: error.message });
    }
};

export const deleteArtist = async (req, res) => {
    try {
        const artistData = await artistService.deleteArtist(req.params.id);
        req.io.emit('artist:deleted', {
            artist_id: req.params.id,
            artist: artistData
        });
        return res.status(200).json({ success: true, message: 'Artist successfully deleted' });
    } catch (error) {
        logger.error(`Error deleting artist ID=${req.params.id}: ${error.message}`, { stack: error.stack });
        return res.status(error.status || 500).json({ success: false, message: error.message });
    }
};

export const getDashboardArtists = async (req, res) => {
    try {
        const { page = 1, limit = 20, search, nationality } = req.query;
        const result = await artistService.getArtistsForDashboard(
            Number(page),
            Number(limit),
            search,
            nationality,
            req.user
        );
        return res.status(200).json(result);
    } catch (error) {
        logger.error(`Error fetching dashboard artists: ${error.message}`, { stack: error.stack });
        return res.status(500).json({ error: error.message });
    }
};

export const getNationalities = async (req, res) => {
    try {
        const list = await artistService.getNationalities();
        res.status(200).json(list);
    } catch (error) {
        logger.error(`Error fetching nationalities: ${error.message}`, { stack: error.stack });
        res.status(500).json({ error: "Failed to load nationalities" });
    }
};

export const getPaintingsByArtistId = async (req, res) => {
    const { id } = req.params;
    try {
        const paintings = await Painting.findAll({
            where: { artist_id: id },
            include: [
                {
                    model: Artist,
                    as: 'artist',
                    attributes: ['artist_name']
                }
            ]
        });
        res.json(paintings);
    } catch (error) {
        logger.error(`Error fetching paintings for artist ID=${id}: ${error.message}`, { stack: error.stack });
        res.status(500).json({ message: 'Failed to fetch paintings' });
    }
};