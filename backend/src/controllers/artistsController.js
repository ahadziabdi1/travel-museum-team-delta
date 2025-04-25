const validateCreateArtist = (data, req) => {
    const errors = {};
    const currentYear = new Date().getFullYear();

    // Required fields validation
    const requiredFields = {
        user_id: { 
            message: 'User ID is required',
            validate: (value) => !isNaN(value) || 'User ID must be a number'
        },
        artist_name: {
            message: 'Artist name is required',
            validate: (value) => {
                if (value.length > 255) return 'Artist name must be less than 255 characters';
                return true;
            }
        },
        birth_year: {
            message: 'Birth year is required',
            validate: (value) => {
                if (isNaN(value)) return 'Birth year must be a number';
                if (value < 1000 || value > currentYear) return `Birth year must be between 1000 and ${currentYear}`;
                return true;
            }
        },
        nationality: {
            message: 'Nationality is required',
            validate: (value) => {
                if (value.length > 100) return 'Nationality must be less than 100 characters';
                return true;
            }
        },
        artist_description: {
            message: 'Description is required',
            validate: (value) => {
                if (value.trim().length === 0) return 'Description cannot be empty';
                return true;
            }
        }
    };

    // Check all required fields
    for (const [field, validation] of Object.entries(requiredFields)) {
        if (!data[field] && data[field] !== 0) { // Include check for 0
            errors[field] = validation.message;
        } else if (validation.validate) {
            const validationResult = validation.validate(data[field]);
            if (validationResult !== true) {
                errors[field] = validationResult;
            }
        }
    }

    // Special validation for artist picture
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

// Helper function for URL validation
function isValidUrl(string) {
    try {
        new URL(string);
        return true;
    } catch (_) {
        // Also check for relative paths
        if (typeof string === 'string' && string.startsWith('/')) {
            return true;
        }
        return false;
    }
}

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

export const createArtist = async (req, res) => {
    try {
        // 1) pull everything from req.body, including artistPic_url
        const {
            user_id,
            artist_name,
            birth_year,
            death_year,
            nationality,
            artist_description,
            artistPic_url: bodyPicUrl
        } = req.body;

        // 2) prefer uploaded file, else use pasted URL (or null)
        const artistPic_url = req.file
            ? `/uploads/${req.file.filename}`
            : (bodyPicUrl || null);

        // 3) create the data object for validation
        const artistData = {
            user_id,
            artist_name,
            birth_year,
            death_year,
            nationality,
            artist_description,
            artistPic_url
        };

        // Enhanced validation
        const { isValid, errors } = validateCreateArtist(artistData, req);
        if (!isValid) {
            return res.status(422).json({ 
                success: false,
                message: 'Validation failed',
                errors 
            });
        }

        // Check for existing artist
        const existingArtist = await Artist.findOne({
            where: { artist_name: artistData.artist_name }
        });

        if (existingArtist) {
            return res.status(409).json({ 
                success: false,
                message: 'Artist already exists',
                error: 'Artist name must be unique' 
            });
        }

        // Create the artist
        const artist = await Artist.create(artistData);

        // Emit event and return success response
        req.io.emit('artist:created', artist);

        return res.status(201).json({
            success: true,
            message: 'Artist created successfully',
            data: artist
        });
    } catch (error) {
        console.error('Error creating artist:', error);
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
            artist_description,
            artistPic_url: bodyPicUrl
        } = req.body;

        // First get current artist to ensure we have all required fields
        const currentArtist = await Artist.findByPk(id);
        if (!currentArtist) {
            return res.status(404).json({ error: 'Artist not found' });
        }

        // Determine new pic URL: file > pasted URL > keep existing
        let artistPic_url;
        if (req.file) {
            artistPic_url = `/uploads/${req.file.filename}`;
        } else if (bodyPicUrl !== undefined) {
            artistPic_url = bodyPicUrl || null;
        } else {
            artistPic_url = currentArtist.artistPic_url;
        }

        // Build update object with all required fields
        const updateData = {
            user_id: user_id || currentArtist.user_id,
            artist_name: artist_name || currentArtist.artist_name,
            birth_year: birth_year || currentArtist.birth_year,
            death_year: death_year !== undefined ? death_year : currentArtist.death_year,
            nationality: nationality || currentArtist.nationality,
            artist_description: artist_description || currentArtist.artist_description,
            artistPic_url
        };

        const { error } = validateUpdateArtist(updateData);
        if (error) {
            return res.status(400).json({ errors: error });
        }

        const [updated] = await Artist.update(updateData, {
            where: { artist_id: id }
        });

        if (updated === 0) {
            return res.status(404).json({ error: 'No changes applied' });
        }

        const updatedArtist = await Artist.findByPk(id);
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
