import Painting from '../models/paintings.model.js';
import Artist from '../models/artists.model.js'; // import the Artist model

const paintingsService = {
  async getAllPaintings() {
    try {
      return await Painting.findAll();
    } catch (error) {
      console.error('Error fetching paintings:', error);
      throw error;
    }
  },

  async createPainting(data) {
    try {
      return await Painting.create(data);
    } catch (error) {
      console.error('Error creating painting:', error);
      throw error;
    }
  },

  async getPaintingById(paintingId) {
    try {
      return await Painting.findByPk(paintingId,  {
        include: {
          model: Artist,
          as: 'artist',
          attributes: ['artist_name']
        }
      });
    } catch (error) {
      console.error('Error fetching painting by ID:', error);
      throw error;
    }
  },

  async updatePainting(paintingId, data) {
    try {
      const painting = await Painting.findByPk(paintingId);
      if (!painting) throw new Error('Painting not found');
      return await painting.update(data);
    } catch (error) {
      console.error('Error updating painting:', error);
      throw error;
    }
  },

  async deletePainting(paintingId) {
    try {
      const painting = await Painting.findByPk(paintingId);
      if (!painting) throw new Error('Painting not found');
      return await painting.destroy();
    } catch (error) {
      console.error('Error deleting painting:', error);
      throw error;
    }
  },


  async getPaintingsByUser (userId) {
    return await Painting.findAll({
      where: { created_by: userId },
      order: [['created_at', 'DESC']],
    });
  }
  
  

};

export default paintingsService;
