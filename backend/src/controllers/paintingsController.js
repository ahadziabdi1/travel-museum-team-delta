import paintingService from '../services/paintingsService.js';
import { Op } from 'sequelize';
import { Painting } from '../models/index.js';

export const createPainting = async (req, res) => {
  try {
    const {
      artist_id,
      painting_title,
      year,  
      medium,
      dimensions,
      painting_description,
      painting_location,
      style,
      museum_id,
      paintingPic_url: bodyPicUrl
    } = req.body;

    const paintingPic_url = req.file
      ? `/uploads/${req.file.filename}`
      : (bodyPicUrl || null);

    const user_id = req.user?.id || req.id;

    const newPainting = await paintingService.createPainting({
      artist_id,
      painting_title,
      year,
      medium,
      dimensions,
      painting_description,
      painting_location,
      style,
      museum_id,
      paintingPic_url,
      user_id
    });

    req.io?.emit('paintingCreated', newPainting);

    res.status(201).json({
      message: 'Painting created successfully with id:',
      painting_id: newPainting.painting_id
    });
  } catch (err) {
    console.error("Create painting error:", err);
    res.status(500).json({ error: err.message || 'Failed to create painting.' });
  }
};


export const getAllPaintings = async (req, res) => {
  const page = parseInt(req.query.page) || 1;
  const limit = parseInt(req.query.limit) || 6;
  const search = req.query.search || "";
  try {
    const result = await paintingService.getAllPaintings(page, limit, search);
    res.status(200).json(result);
  } catch (error) {
    res.status(500).json({ message: 'Error retrieving paintings', error: error.message });
  }
};

export const getPaintingById = async (req, res) => {
  const { id } = req.params;

  try {
    if (isNaN(id)) {
      return res.status(400).json({ message: "Invalid painting ID" });
    }

    if (id === "all") {
      const paintings = await paintingService.getAllPaintings();
      return res.json(paintings);
    }

    const painting = await paintingService.getPaintingById(parseInt(id));
    if (!painting) {
      return res.status(404).json({ message: "Painting not found" });
    }

    res.json(painting);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};

export const updatePainting = async (req, res) => {
  const { id } = req.params;
  const {
    artist_id,
    painting_title,
    year,      
    medium,
    dimensions,
    painting_description,
    painting_location,
    style,
    museum_id,
    paintingPic_url: bodyPicUrl
  } = req.body;

  try {
    let paintingPic_url;
    if (req.file) {
      paintingPic_url = `/uploads/${req.file.filename}`;
    } else if (bodyPicUrl !== undefined) {
      paintingPic_url = bodyPicUrl || null;
    }

    const updatedPainting = {
      artist_id,
      painting_title,
      year,     
      medium,
      dimensions,
      painting_description,
      painting_location,
      style,
      museum_id,
      ...(paintingPic_url !== undefined && { paintingPic_url })
    };

    const updated = await paintingService.updatePainting(id, updatedPainting);
    if (updated) {
      req.io?.emit('paintingUpdated', updatedPainting);
      return res.status(200).json(updated);
    }

    return res.status(404).json({ error: 'Painting not found' });
  } catch (err) {
    if (err.message.includes('already exists')) {
      return res.status(400).json({ error: err.message });
    }
    res.status(500).json({ error: 'Internal server error' });
  }
};

export const deletePainting = async (req, res) => {
  const { id } = req.params;
  try {
    const deletedPainting = await paintingService.deletePainting(id);
    req.io?.emit('paintingDeleted', id);

    res.status(200).json({
      message: 'Painting deleted successfully.',
      deletedPainting
    });
  } catch (err) {
    if (err.message === 'Painting not found') {
      return res.status(404).json({ error: err.message });
    }
    console.error(err);
    res.status(500).json({ error: 'Failed to delete painting.' });
  }
};

export const getPaintingsByUser = async (req, res) => {
  try {
    const userId = parseInt(req.params.userId);
    const requesterId = req.id;
    const requesterRole = req.role;

    if (requesterId !== userId && requesterRole !== 'admin') {
      return res.status(403).json({ message: 'Access denied' });
    }

    const paintings = await paintingService.getPaintingsByUser(userId);
    res.status(200).json(paintings);
  } catch (err) {
    console.error("Error in getPaintingsByUser:", err);
    res.status(500).json({ error: 'Server error while fetching paintings.' });
  }
};

export const getDistinctStyles = async (req, res) => {
  try {
    const styles = await paintingService.getUniqueStyles();
    res.status(200).json(styles);
  } catch (error) {
    console.error('Error fetching distinct styles:', error);
    res.status(500).json({ message: 'Error fetching styles' });
  }
};

export const getPaintingsByStyle = async (req, res) => {
  try {
    const style = req.params.style.toLowerCase(); // from URL param
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 6;
    const search = req.query.search || "";

    const offset = (page - 1) * limit;

    // Build where clause dynamically
    const whereClause = {};

    // Filter by style if not "all"
    if (style !== "all") {
      whereClause.style = {
        [Op.iLike]: style,
      };
    }

    // Add search by title (or another field) if provided
    if (search) {
      whereClause.title = {
        [Op.iLike]: `%${search}%`,
      };
    }

    const { rows, count } = await Painting.findAndCountAll({
      where: whereClause,
      offset,
      limit,
      order: [["createdAt", "DESC"]],
    });

    res.status(200).json({
      data: rows,
      total: count,
    });
  } catch (error) {
    console.error("Error fetching paintings by style:", error);
    res.status(500).json({ error: "Server error" });
  }
};


export const getDashboardPaintings = async (req, res) => {
  // pull style alongside the others
  const page     = parseInt(req.query.page,  10) || 1;
  const limit    = parseInt(req.query.limit, 10) || 6;
  const search   = req.query.search    || "";
  const artistId = req.query.artistId;  
  const style    = req.query.style;      

  // build your user object
  const user = req.user || {
    id: req.id,
    role: req.role,
    museum_id: req.museum_id
  };

  try {
    const result = await paintingService.getDashboardPaintings(
      page,
      limit,
      search,
      artistId,
      user,
      style      
    );
    return res.json(result);
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: err.message });
  }
};
