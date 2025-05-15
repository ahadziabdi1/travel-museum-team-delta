import * as exhibitionService from '../services/exhibitionsService.js';
import { validationResult } from 'express-validator';
import { getPaintingsByExhibition as getPaintingsByExhibitionService } from '../services/exhibitionsService.js';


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
    const user_id = req.user?.id; // ⬅️ from token via middleware
    const payloadWithUser = { ...req.body, user_id };

    const exhibition = await exhibitionService.createExhibition(payloadWithUser);

    res.status(201).json({ message: "Created successfully", data: exhibition });
  } catch (err) {
    console.error("Create exhibition failed:", err);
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
        paintingIds:  painting_ids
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
        exhibitions:      result.exhibitions,
        totalExhibitions: result.totalExhibitions,
        totalPages:       result.totalPages,
        currentPage:      result.currentPage
      });
    } catch (err) {
      next(err);
    }
  };

  export const getUnattachedPaintings = async (req, res, next) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }
  
    try {
      const exhibitionId = parseInt(req.params.id, 10);
      const user = req.user;
  
      //  Fix: call the service function via the service import
      const pics = await exhibitionService.getUnattachedPaintings(exhibitionId, user);
      
      res.json(pics);
    } catch (err) {
      next(err);
    }
  };
  
  export const removePaintingsFromExhibition = async (req, res, next) => {
    try {
      const { painting_ids } = req.body;
      await exhibitionService.removePaintingsFromExhibition(
        parseInt(req.params.id,10),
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
      const paintings = await exhibitionService.getUnattachedPaintings(null, user); // no ID
      res.json(paintings);
    } catch (err) {
      next(err);
    }
  };

  export const getDraftExhibitions = async (req, res) => {
    try {
      const result = await ExhibitionService.getDraftExhibitions(req.query, req.user);
      res.status(200).json({ data: result });
    } catch (err) {
      console.error("Failed to fetch draft exhibitions:", err.message);
      res.status(500).json({ error: "Failed to fetch draft exhibitions" });
    }
  };