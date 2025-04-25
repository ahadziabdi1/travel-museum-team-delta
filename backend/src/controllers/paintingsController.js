import paintingService from '../services/paintingsService.js';

const createPainting = async (req, res) => {
  try {
    const newPainting = await paintingService.createPainting(req.body);
    
    // Emit event after successful creation
    req.io?.emit('paintingCreated', newPainting);

    res.status(201).json({
      message: 'Painting created successfully with id: ',
      painting_id: newPainting.painting_id
    });
  } catch (err) {
    console.log("Create painting error:", err);
    res.status(500).json({ error: 'Failed to create painting.' });
  }
};

const getAllPaintings = async (_, res) => {
  try {
    const paintings = await paintingService.getAllPaintings();
    res.status(200).json(paintings);
  } catch (err) {
    console.log(err);
    res.status(500).json({ error: 'Failed to fetch paintings.' });
  }
};

const getPaintingById = async (req, res) => {
  const { id } = req.params;

  try {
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

const updatePainting = async (req, res) => {
  const { id } = req.params;

  try {
    const updatedPainting = await paintingService.updatePainting(id, req.body);
    
    // Emit event after update
    req.io?.emit('paintingUpdated', updatedPainting);

    res.status(200).json({
      message: 'Painting updated successfully.',
      updatedPainting
    });
  } catch (err) {
    if (err.message === 'Painting not found') {
      return res.status(404).json({ error: err.message });
    }
    console.error(err);
    res.status(500).json({ error: 'Failed to update painting.' });
  }
};

const deletePainting = async (req, res) => {
  const { id } = req.params;
  try {
    const deletedPainting = await paintingService.deletePainting(id);
    
    // Emit event after deletion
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

export default {
  createPainting,
  getAllPaintings,
  getPaintingById,
  updatePainting,
  deletePainting,
  getPaintingsByUser
};
