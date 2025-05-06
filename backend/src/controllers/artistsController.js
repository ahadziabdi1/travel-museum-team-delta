import * as artistService from '../services/artistsService.js';
<<<<<<< HEAD
=======
import { Artist, Painting } from '../models/index.js';
>>>>>>> 046e7c3ac99f9e5dd9fa4b69b881850f650624c9

export const getArtists = async (req, res) => {
    try {
        const { page = 1, limit = 20, search, nationality } = req.query;
        const result = await artistService.getAllArtists(page, limit, search, nationality);
        return res.status(200).json(result);
    } catch (error) {
        console.error('Error in getArtists:', error);
        return res.status(500).json({ error: error.message });
    }
};

export const getArtistById = async (req, res) => {
    try {
<<<<<<< HEAD
        const artist = await artistService.getArtist(req.params.id);
        if (!artist) {
            return res.status(404).json({ error: 'Artist not found' });
        }
        return res.status(200).json(artist);
    } catch (error) {
        return res.status(500).json({ error: error.message });
=======
        const artist = await artistService.getArtistById(req.params.id);
        if (!artist) {
            return res.status(404).json({ error: 'Artist not found' });
        }
        res.json(artist);
    } catch (error) {
        if (error.message === 'Artist not found') {
            res.status(404).json({ error: error.message });
        } else {
            res.status(500).json({ error: error.message });
        }
>>>>>>> 046e7c3ac99f9e5dd9fa4b69b881850f650624c9
    }
};

export const createArtist = async (req, res) => {
    try {
        const {
            user_id,
            artist_name,
            birth_year,
            death_year,
            nationality,
            biography,
            artistPic_url: bodyPicUrl
        } = req.body;

        const artistPic_url = req.file
            ? `/uploads/${req.file.filename}`
            : (bodyPicUrl || null);

        const artistData = {
            user_id,
            artist_name,
            birth_year,
            death_year,
            nationality,
            biography,
            artistPic_url
        };

        const { isValid, errors } = artistService.validateCreateArtist(artistData, req);
        if (!isValid) {
            return res.status(422).json({
                success: false,
                message: 'Validation failed',
                errors
            });
        }

        const artist = await artistService.createArtist(artistData);
<<<<<<< HEAD
        
=======

>>>>>>> 046e7c3ac99f9e5dd9fa4b69b881850f650624c9
        req.io.emit('artist:created', artist);
        return res.status(201).json({
            success: true,
            message: 'Artist created successfully',
            data: artist
        });
    } catch (error) {
        console.error('Error creating artist:', error);
        if (error.status === 409) {
            return res.status(409).json({
                success: false,
                message: error.message,
                error: 'Artist name must be unique'
            });
        }
        return res.status(500).json({
            success: false,
            message: 'Internal server error',
            error: error.message
        });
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

<<<<<<< HEAD
        const currentArtist = await artistService.getArtist(id);
=======
        const currentArtist = await artistService.getArtistById(id);
>>>>>>> 046e7c3ac99f9e5dd9fa4b69b881850f650624c9
        if (!currentArtist) {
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
            return res.status(400).json({ errors });
        }

        const updatedArtist = await artistService.updateArtist(id, updateData);
        req.io.emit('artist:updated', updatedArtist);
        return res.status(200).json(updatedArtist);
    } catch (error) {
        if (error.status) {
            return res.status(error.status).json({ error: error.message });
        }
        return res.status(500).json({ error: error.message });
    }
};

export const getArtistsByUserId = async (req, res) => {
    try {
        const { user_id } = req.params;
        const { page = 1, limit = 20 } = req.query;

        if (!user_id || isNaN(user_id)) {
            return res.status(400).json({
                success: false,
                message: 'Valid user ID is required'
            });
        }

        const result = await artistService.getArtistsByUser(user_id, page, limit);
        return res.status(200).json({
            success: true,
            data: result
        });
    } catch (error) {
        console.error('Error in getArtistsByUserId:', error);
        return res.status(500).json({
            success: false,
            message: 'Failed to fetch artists',
            error: error.message
        });
    }
};

export const deleteArtist = async (req, res) => {
    try {
        const artistData = await artistService.deleteArtist(req.params.id);
<<<<<<< HEAD
        req.io.emit('artist:deleted', { 
=======
        req.io.emit('artist:deleted', {
>>>>>>> 046e7c3ac99f9e5dd9fa4b69b881850f650624c9
            artist_id: req.params.id,
            artist: artistData
        });
        return res.status(200).json({ success: true, message: 'Artist successfully deleted' });
    } catch (error) {
        if (error.status) {
<<<<<<< HEAD
            return res.status(error.status).json({ 
                success: false, 
                message: error.message 
=======
            return res.status(error.status).json({
                success: false,
                message: error.message
>>>>>>> 046e7c3ac99f9e5dd9fa4b69b881850f650624c9
            });
        }
        return res.status(500).json({ error: error.message });
    }
<<<<<<< HEAD
=======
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
        console.error('Error fetching paintings for artist:', error);
        res.status(500).json({ message: 'Failed to fetch paintings' });
    }
>>>>>>> 046e7c3ac99f9e5dd9fa4b69b881850f650624c9
};