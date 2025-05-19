import * as exhibitionService from '../services/exhibitionsService.js';
import { validationResult } from 'express-validator';
import Exhibition from '../models/exhibitions.model.js';
import db from '../models/index.js';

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

export const getExhibitionById = async (req, res) => {
  try {
    const exhibition = await exhibitionService.getExhibitionById(req.params.id);
    res.json(exhibition);
  } catch (error) {
    res.status(404).json({ message: error.message });
  }
};

export const createExhibition = async (req, res) => {
  try {
    const user_id = req.user?.id;
    const payloadWithUser = {
      ...req.body,
      user_id,
      curator_museum_id: req.user?.museum_id,
      role: req.user?.role
    };

    const exhibition = await exhibitionService.createExhibition(payloadWithUser);

    res.status(201).json({ message: "Created successfully", data: exhibition });
  } catch (err) {
    res.status(500).json({ error: err.message || "Server error" });
  }
};

export const updateExhibition = async (req, res, next) => {
  try {
    const updated = await exhibitionService.updateExhibition(
      req.params.id,
      req.body
    );
    req.io.emit('exhibitionUpdated', updated);
    res.json(updated);
  } catch (err) {
    next(err);
  }
};

export const publishExhibition = async (req, res, next) => {
  try {
    const published = await exhibitionService.publishExhibition(
      req.params.id
    );
    req.io.emit('exhibitionPublished', published);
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
      req.user   // the service to scopes for curators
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

// controllers/exhibitionController.js
export const getAvailablePaintings = async (req, res, next) => {
  try {
    const exhibitionId = req.params.id ? parseInt(req.params.id, 10) : null;
    const user = req.user;
    const { start_date, end_date, page = 1, limit = 24 } = req.query;

    // load attached IDs if editing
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
    await exhibitionService.removePaintingsFromExhibition(
      parseInt(req.params.id, 10),
      painting_ids
    );
    req.io.emit('paintingsRemoved', {
      exhibitionId: req.params.id,
      paintingIds: painting_ids
    });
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