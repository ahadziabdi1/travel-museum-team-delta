import { Op } from 'sequelize';
import Painting from '../models/paintings.model.js';


const paintingsService = {
    async getAllPaintings() {
        try {
            const paintings = await Painting.findAll();
            return paintings;
        } catch (error) {
            console.error('Error fetching paintings:', error);
            throw error;
        }
    },
    async createPainting(data) {
        try {
            const newPainting = await Painting.create(data);
            return newPainting;
        } catch (error) {
            console.error('Error creating painting:', error);
            throw error;
        }
    },
    async getPaintingById(paintingId) {
        try {
            return Painting.findByPk(paintingId);
        } catch (error) {
            console.error('Error fetching painting by ID:', error);
            throw error;
        }
    },
    async updatePainting(paintingId, data) {
        try {
            const painting = await Painting.findByPk(paintingId);
            console.log('painting', painting);
            if (!painting) {
                throw new Error('Painting not found');
            }
            return await painting.update(data);
        } catch (error) {
            console.error('Error updating painting:', error);
            throw error;
        }
    },
   async deletePainting(paintingId) {
        try {
            const painting = await Painting.findByPk(paintingId);
            if (!painting) {
                throw new Error('Painting not found');
            }
            return await painting.destroy();
        } catch (error) {
            console.error('Error deleting painting:', error);
            throw error;
        }
    }


}

export default paintingsService;