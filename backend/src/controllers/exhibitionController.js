import * as exhibitionService from '../services/exhibitionsService.js';

// GET exhibitions with pagination, filters, and search
export const getAllExhibitions = async (req, res) => {
    try {
        const { page, limit, filter, search } = req.query;
        const result = await exhibitionService.getExhibitions({ page, limit, filter, search });

        res.json({
            exhibitions: result.exhibitions,
            totalExhibitions: result.totalExhibitions,
            totalPages: result.totalPages,
            currentPage: page || 1,
        });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// GET one exhibition by ID
export const getExhibitionById = async (req, res) => {
    try {
        const exhibition = await Exhibition.findByPk(req.params.id);
        if (!exhibition) return res.status(404).json({ message: 'Not found' });
        res.json(exhibition);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// CREATE new exhibition
export const createExhibition = async (req, res) => {
    try {
        const newExhibition = await exhibitionService.createExhibition(req.body);
        res.status(201).json(newExhibition);
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
};

// UPDATE exhibition
export const updateExhibition = async (req, res) => {
    try {
        const updatedExhibition = await exhibitionService.updateExhibition(req.params.id, req.body);
        res.json(updatedExhibition);
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
};

// POST /exhibitions/:id/publish
export const publishExhibition = async (req, res) => {
    try {
        const exhibition = await exhibitionService.publishExhibition(req.params.id);
        res.json({ message: 'Exhibition published successfully', exhibition });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// DELETE exhibition
export const deleteExhibition = async (req, res) => {
    try {
        await exhibitionService.deleteExhibition(req.params.id);
        res.json({ message: 'Exhibition deleted' });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// ASSOCIATE painting(s) to an exhibition
export const addPaintingsToExhibition = async (req, res) => {
    try {
        await exhibitionService.addPaintingsToExhibition(req.body.exhibition_id, req.body.painting_ids);
        res.status(200).json({ message: 'Paintings added to exhibition' });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};
