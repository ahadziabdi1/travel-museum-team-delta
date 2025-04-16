import Painting from '../models/paintings.model.js';

// GET all paintings
export const getAllPaintings = async (req, res) => {
  try {
    const paintings = await Painting.findAll();
    res.json(paintings);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// GET painting by ID
export const getPaintingById = async (req, res) => {
  try {
    const painting = await Painting.findByPk(req.params.id);
    if (!painting) return res.status(404).json({ message: 'Painting not found' });
    res.json(painting);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// CREATE new painting
export const createPainting = async (req, res) => {
  try {
    const newPainting = await Painting.create(req.body);
    res.status(201).json(newPainting);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

// UPDATE painting
export const updatePainting = async (req, res) => {
  try {
    const [updated] = await Painting.update(req.body, {
      where: { painting_id: req.params.id }
    });
    if (!updated) return res.status(404).json({ message: 'Painting not found' });
    const updatedPainting = await Painting.findByPk(req.params.id);
    res.json(updatedPainting);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

// DELETE painting
export const deletePainting = async (req, res) => {
  try {
    const deleted = await Painting.destroy({
      where: { painting_id: req.params.id }
    });
    if (!deleted) return res.status(404).json({ message: 'Painting not found' });
    res.json({ message: 'Painting deleted' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
