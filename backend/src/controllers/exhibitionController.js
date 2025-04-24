import * as exhibitionService from '../services/exhibitionsService.js';

import db from '../models/index.js'; // Sequelize models
import { validationResult } from 'express-validator';
import { getPaintingsByExhibition as getPaintingsByExhibitionService } from '../services/exhibitionsService.js';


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
        const exhibition = await exhibitionService.getExhibitionById(req.params.id);
        res.json(exhibition);
    } catch (error) {
        res.status(404).json({ message: error.message });
    }
};

// CREATE new exhibition
export const createExhibition = async (req, res) => {
    try {
        const newExhibition = await exhibitionService.createExhibition(req.body);
        req.io.emit('exhibitionCreated', newExhibition);
        res.status(201).json(newExhibition);
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
};

// UPDATE exhibition
export const updateExhibition = async (req, res) => {
    try {
        const updatedExhibition = await exhibitionService.updateExhibition(req.params.id, req.body);
        req.io.emit('exhibitionUpdated', updatedExhibition);
        res.json(updatedExhibition);
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
};

// PUBLISH exhibition
export const publishExhibition = async (req, res) => {
    try {
        const exhibition = await exhibitionService.publishExhibition(req.params.id);
        req.io.emit('exhibitionPublished', exhibition);
        res.json({ message: 'Exhibition published successfully', exhibition });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// DELETE exhibition
export const deleteExhibition = async (req, res) => {
    try {
        await exhibitionService.deleteExhibition(req.params.id);
        req.io.emit('exhibitionDeleted', req.params.id);
        res.json({ message: 'Exhibition deleted' });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// ASSOCIATE painting(s) to an exhibition
export const addPaintingsToExhibition = async (req, res) => {
    try {
        await exhibitionService.addPaintingsToExhibition(req.body.exhibition_id, req.body.painting_ids);
        req.io.emit('paintingsAddedToExhibition', {
            exhibitionId: req.body.exhibition_id,
            paintingIds: req.body.painting_ids,
        });
        res.status(200).json({ message: 'Paintings added to exhibition' });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

//GET painting(s) to exhibition
export const getPaintingsByExhibition = async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() });
    }

    const exhibitionId = parseInt(req.params.id);
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 6;

    try {
        const result = await getPaintingsByExhibitionService(exhibitionId, page, limit);
        res.json(result);
    } catch (err) {
        console.error("Error fetching paintings:", err);
        res.status(500).json({ error: 'Server error while fetching paintings.' });
    }
};
