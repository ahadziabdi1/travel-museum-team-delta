import Museum from '../models/museums.model.js';

export const getMuseums = async (req, res) => {
    try {
        const museums = await Museum.findAll();
        res.status(200).json(museums);
    } catch (error) {
        res.status(500).json({ message: 'Error retrieving museums', error });
    }
};
