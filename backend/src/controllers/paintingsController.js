import paintingService from '../services/paintingsService.js';

const createPainting = async (req, res) => {
    try {
        const newPainting = await paintingService.createPainting(req.body);
        res.status(201).json({ message: 'Painting created successfully with id: ', painting_id: newPainting.painting_id });
    } catch (err) {
        console.log("Get all paingints error: ", err);
        res.status(500).json({ error: 'Failed to create painting.' });
    }
}
const getAllPaintings = async (_, res) => {
    try {
        const paintings = await paintingService.getAllPaintings();
        res.status(200).json(paintings);
    } catch (err) {
        console.log(err);
        res.status(500).json({ error: 'Failed to fetch paintings.' });
    }
}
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
    console.log("update painting id", id);
    try {
        const updatedPainting = await paintingService.updatePainting(id, req.body);
        res.status(200).json({ message: 'Painting updated successfully.', updatedPainting });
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
        res.status(200).json({ message: 'Painting deleted successfully.', deletedPainting });
    } catch (err) {
        if (err.message === 'Painting not found') {
            return res.status(404).json({ error: err.message });
        }
        console.error(err);
        res.status(500).json({ error: 'Failed to delete painting.' });
    }
};


export default {
    createPainting,
    getAllPaintings,
    getPaintingById,
    updatePainting,
    deletePainting
};