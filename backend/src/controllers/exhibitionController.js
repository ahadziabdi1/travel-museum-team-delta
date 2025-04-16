import Exhibition from '../models/exhibitions.model.js';

// GET all exhibitions
export const getAllExhibitions = async (req, res) => {
    try {
        const exhibitions = await Exhibition.findAll();
        res.json(exhibitions);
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
        const newExhibition = await Exhibition.create(req.body);
        res.status(201).json(newExhibition);
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
};

// UPDATE exhibition
export const updateExhibition = async (req, res) => {
    try {
        const [updated] = await Exhibition.update(req.body, {
            where: { exhibition_id: req.params.id }
        });
        if (!updated) return res.status(404).json({ message: 'Not found' });
        const updatedExhibition = await Exhibition.findByPk(req.params.id);
        res.json(updatedExhibition);
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
};

// DELETE exhibition
export const deleteExhibition = async (req, res) => {
    try {
        const deleted = await Exhibition.destroy({
            where: { exhibition_id: req.params.id }
        });
        if (!deleted) return res.status(404).json({ message: 'Not found' });
        res.json({ message: 'Exhibition deleted' });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};
