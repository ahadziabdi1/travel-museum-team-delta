import paintingService from '../services/paintingsService.js';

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
      message: 'Painting created successfully',
      painting_id: newPainting.painting_id
    });
  } catch (err) {
    if (err?.status === 422 && err.details) {
      return res.status(422).json({
        success: false,
        message: "Validation failed",
        errors: err.details
      });
    }

    const fallbackMessage = (err && typeof err === 'object' && err.message)
      ? err.message
      : (typeof err === 'string' ? err : 'Failed to create painting.');

    res.status(err?.status || 500).json({
      error: fallbackMessage
    });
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
    req.io?.emit('paintingUpdated', updated);
    res.status(200).json(updated);
  } catch (err) {
    if (err?.status === 422 && err.details) {
      return res.status(422).json({
        success: false,
        message: "Validation failed",
        errors: err.details
      });
    }

    res.status(err?.status || 500).json({ error: err?.message });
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
    const fallbackMessage = (err && typeof err === 'object' && err.message)
      ? err.message
      : (typeof err === 'string' ? err : 'Failed to delete painting.');

    res.status(err?.status || 500).json({ error: fallbackMessage });
  }
};

export const getAllPaintings = async (req, res) => {
  const page = parseInt(req.query.page) || 1;
  const limit = parseInt(req.query.limit) || 6;
  const search = req.query.search || "";
  try {
    const result = await paintingService.getAllPaintings(page, limit, search);
    res.status(200).json(result);
  } catch (err) {
    const fallbackMessage = (err && typeof err === 'object' && err.message)
      ? err.message
      : (typeof err === 'string' ? err : 'Failed to fetch paintings');

    res.status(err?.status || 500).json({ error: fallbackMessage });
  }
};

export const getPaintingById = async (req, res) => {
  const { id } = req.params;
  try {
    if (id === "all") {
      const paintings = await paintingService.getAllPaintings();
      return res.status(200).json(paintings);
    }

    const painting = await paintingService.getPaintingById(parseInt(id));
    return res.status(200).json(painting);
  } catch (err) {
    const fallbackMessage = (err && typeof err === 'object' && err.message)
      ? err.message
      : 'Error';

    const status = err?.status || 500;

    res.status(status).json({
      success: false,
      message: fallbackMessage
    });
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
    const fallbackMessage =
      typeof err === 'string'
        ? err
        : (err && typeof err === 'object' && err.message)
          ? err.message
          : 'Server error while fetching paintings.';

    res.status(err?.status || 500).json({
      success: false,
      message: fallbackMessage
    });
  }
};

export const getDistinctStyles = async (req, res) => {
  try {
    const styles = await paintingService.getUniqueStyles();
    res.status(200).json(styles);
  } catch (err) {
    const fallbackMessage =
      typeof err === 'string'
        ? err
        : (err && typeof err === 'object' && err.message)
          ? err.message
          : 'Failed to fetch painting styles.';

    res.status(err?.status || 500).json({
      success: false,
      message: fallbackMessage
    });
  }
};


export const getPaintingsByStyle = async (req, res) => {
  try {
    const style = req.params.style?.toLowerCase() || "";
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 6;
    const search = req.query.search || "";

    const result = await paintingService.getPaintingsByStyle(page, limit, search, style);
    res.status(200).json(result);
  } catch (err) {
    const fallbackMessage =
      typeof err === 'string'
        ? err
        : (err && typeof err === 'object' && err.message)
          ? err.message
          : 'Failed to fetch paintings by style.';

    res.status(err?.status || 500).json({
      success: false,
      message: fallbackMessage
    });
  }
};


export const getDashboardPaintings = async (req, res) => {
  const page = parseInt(req.query.page, 10) || 1;
  const limit = parseInt(req.query.limit, 10) || 6;
  const search = req.query.search || "";
  const artistId = req.query.artistId;
  const style = req.query.style;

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
    res.status(200).json(result);
  } catch (err) {
    const fallbackMessage =
      typeof err === 'string'
        ? err
        : (err && typeof err === 'object' && err.message)
          ? err.message
          : 'Failed to fetch dashboard paintings';

    res.status(err?.status || 500).json({
      success: false,
      message: fallbackMessage
    });
  }
};

