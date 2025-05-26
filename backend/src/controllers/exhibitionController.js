import * as exhibitionService from '../services/exhibitionsService.js';
import { validationResult } from 'express-validator';
import Exhibition from '../models/exhibitions.model.js';
import db from '../models/index.js';

export const getAllExhibitions = async (req, res) => {
  try {
    const {
      page = 1,
      limit = 10,
      filter = '',
      search = '',
    } = req.query;

    const result = await exhibitionService.getExhibitions({ page, limit, filter, search });

    res.json({
      exhibitions: result.exhibitions,
      totalExhibitions: result.totalExhibitions,
      totalPages: result.totalPages,
      currentPage: Number(page) || 1,
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const getExhibitionById = async (req, res) => {
  try {
    if (!req.params.id) {
      return res.status(400).json({ message: 'Exhibition ID is required' });
    }

    const exhibition = await exhibitionService.getExhibitionById(req.params.id);

    if (!exhibition) {
      return res.status(404).json({ message: 'Exhibition not found' });
    }

    return res.json(exhibition);
  } catch (error) {
    if (error.message.includes('Invalid ID format')) {
      return res.status(400).json({ message: error.message });
    }
    if (error.message.includes('not found')) {
      return res.status(404).json({ message: error.message });
    }
    return res.status(500).json({ message: error.message });
  }
};

export const createExhibition = async (req, res) => {
  try {
    const payload = {
      ...req.body,
      user_id: req.user?.id,
      curator_museum_id: req.user?.museum_id,
      role: req.user?.role
    };

    const exhibition = await exhibitionService.createExhibition(payload);

    return res.status(201).json({
      message: "Created successfully",
      data: exhibition
    });

  } catch (error) {
    if (error.message === 'Missing required fields') {
      return res.status(400).json({ error: error.message });
    }
    if (error.message === 'Invalid dates') {
      return res.status(400).json({ error: error.message });
    }
    if (error.message === 'Database error') {
      return res.status(500).json({ error: error.message });
    }
    if (error.message === 'Exhibition already exists') {
      return res.status(409).json({ error: error.message });
    }
    if (error.message === 'Invalid painting_ids format') {
      return res.status(400).json({ error: error.message });
    }
    if (error.message === 'Exhibition name cannot be empty') {
      return res.status(400).json({ error: error.message });
    }
    if (error.message === 'Cannot publish exhibition without at least one painting.') {
      return res.status(400).json({ error: error.message });
    }
    if (error.message === 'Start date cannot be after end date') {
      return res.status(400).json({ error: error.message });
    }
    if (error.message === 'Unauthorized') {
      return res.status(403).json({ error: error.message });
    }

    return res.status(500).json({ error: error.message || 'Server error' });
  }
};

export const updateExhibition = async (req, res, next) => {
  const { id } = req.params;
  const data = req.body;

  if (!id) {
    return res.status(400).json({ message: 'Exhibition ID is required' });
  }

  if (isNaN(parseInt(id))) {
    return res.status(400).json({ message: 'Invalid ID format' });
  }

  try {
    const updated = await exhibitionService.updateExhibition(id, data);
    req.io.emit('exhibitionUpdated', updated);
    res.json(updated);
  } catch (err) {
    const errorMapping = {
      'Exhibition name cannot be empty.': 'Exhibition name cannot be empty',
      'End date cannot be before start date.': 'End date cannot be before start date'
    };

    const errorMsg = errorMapping[err.message] || err.message;

    const badRequestErrors = [
      'Exhibition name cannot be empty',
      'Exhibition description cannot be empty.',
      'Exhibition start date cannot be empty.',
      'Exhibition end date cannot be empty.',
      'End date cannot be before start date',
      'Cannot publish exhibition without at least one painting.'
    ];

    if (badRequestErrors.includes(errorMsg)) {
      return res.status(400).json({ error: errorMsg });
    }

    if (err.message === 'Exhibition not found.') {
      return res.status(404).json({ message: err.message });
    }

    return res.status(500).json({ message: err.message });
  }
};

export const publishExhibition = async (req, res, next) => {
  try {
    const published = await exhibitionService.publishExhibition(
      req.params.id
    );

    try {
      if (req.io) {
        req.io.emit('exhibitionPublished', published);
      }
    } catch (emitError) {
      console.error('Failed to emit exhibitionPublished event:', emitError);
    }

    res.json({ message: 'Published', exhibition: published });
  } catch (err) {
    next(err);
  }
};

export const deleteExhibition = async (req, res, next) => {
  try {
    await exhibitionService.deleteExhibition(req.params.id);
    req.io.emit('exhibitionDeleted', req.params.id);
    res.json({ message: 'Deleted' });
  } catch (err) {
    next(err);
  }
};

export const addPaintingsToExhibition = async (req, res, next) => {
  try {
    const { exhibition_id, painting_ids } = req.body;
    await exhibitionService.addPaintingsToExhibition(
      exhibition_id,
      painting_ids
    );
    req.io.emit('paintingsAddedToExhibition', {
      exhibitionId: exhibition_id,
      paintingIds: painting_ids
    });
    res.json({ message: 'Paintings added' });
  } catch (err) {
    next(err);
  }
};

export const getPaintingsByExhibition = async (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 6;
    const result = await exhibitionService.getPaintingsByExhibition(
      parseInt(req.params.id, 10),
      page,
      limit
    );
    res.json(result);
  } catch (err) {
    next(err);
  }
};

export const getDashboardExhibitions = async (req, res, next) => {
  try {
    const { page, limit, filter, search, is_published } = req.query;
    const result = await exhibitionService.getExhibitions(
      { page, limit, filter, search, is_published },
      req.user
    );
    res.json({
      exhibitions: result.exhibitions,
      totalExhibitions: result.totalExhibitions,
      totalPages: result.totalPages,
      currentPage: result.currentPage
    });
  } catch (err) {
    next(err);
  }
};

export const getAvailablePaintings = async (req, res, next) => {
  try {
    const exhibitionId = req.params.id ? parseInt(req.params.id, 10) : null;
    const user = req.user;
    const { start_date, end_date, page = 1, limit = 24 } = req.query;

    const attachedIds = [];
    if (exhibitionId) {
      const ex = await Exhibition.findByPk(exhibitionId, {
        include: [{ model: db.Painting, as: 'paintings', attributes: ['painting_id'] }]
      });
      if (!ex) return res.status(404).json({ error: 'Not found' });
      ex.paintings.forEach(p => attachedIds.push(p.painting_id));
    }

    const result = await exhibitionService.getPaintingsWithAvailability(
      exhibitionId, start_date, end_date, user, attachedIds,
      parseInt(page, 10), parseInt(limit, 10)
    );
    res.json(result);
  } catch (err) {
    next(err);
  }
};

export const removePaintingsFromExhibition = async (req, res, next) => {
  try {
    const { painting_ids } = req.body;
    const exhibitionId = parseInt(req.params.id, 10);
    await exhibitionService.removePaintingsFromExhibition(exhibitionId, painting_ids);

    if (req.io) {
      req.io.emit('paintingsRemoved', {
        exhibitionId: req.params.id,
        paintingIds: painting_ids
      });
    }

    res.json({ message: 'Removed' });
  } catch (err) {
    next(err);
  }
};

export const getAllAvailablePaintings = async (req, res, next) => {
  try {
    const user = req.user;
    const paintings = await exhibitionService.getPaintingsWithAvailability(
      null, null, null, user
    );
    res.json(paintings);
  } catch (err) {
    next(err);
  }
};

export const getCuratorExhibitionStats = async (req, res) => {
  try {
    const curatorId = parseInt(req.params.curatorId, 10);
    if (!curatorId) return res.status(400).json({ error: 'Invalid curator ID' });

    const stats = await exhibitionService.getCuratorExhibitionStats(curatorId);

    res.json(stats);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};