import { Op } from 'sequelize';
import { Museum } from '../models/index.js';

const museumService = {

  async getAllMuseums() {
    return await Museum.findAll();
  },

  async getMuseumById(id) {
    return await Museum.findByPk(id);
  },

  async createMuseum(data) {
    const exists = await Museum.findOne({
      where: {
        [Op.or]: [
          { museum_name: data.museum_name },
          { website: data.website }
        ]
      }
    });

    if (exists) {
      if (exists.museum_name === data.museum_name) {
        throw new Error('A museum with that name already exists');
      }
      if (exists.website === data.website) {
        throw new Error('A museum with that website already exists');
      }
    }

    return await Museum.create(data);
  },

  async updateMuseum(id, data) {
    const museum = await Museum.findByPk(id);
    if (!museum) return null;

    if (data.museum_name || data.website) {
      const conflict = await Museum.findOne({
        where: {
          [Op.or]: [
            data.museum_name ? { museum_name: data.museum_name } : null,
            data.website ? { website: data.website } : null
          ].filter(Boolean),
          museum_id: { [Op.ne]: id }
        }
      });

      if (conflict) {
        if (conflict.museum_name === data.museum_name) {
          throw new Error('A museum with that name already exists');
        }
        if (conflict.website === data.website) {
          throw new Error('A museum with that website already exists');
        }
      }
    }

    await museum.update(data);
    return museum;
  },

  async deleteMuseum(id) {
    return await Museum.destroy({ where: { museum_id: id } });
  }
};

export default museumService;
