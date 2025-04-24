import { Op } from 'sequelize';
import { Museum } from '../models/index.js';

const museumService = {

  async getAllMuseums(page = 1, limit = 5, search = "") {
    const offset = (page - 1) * limit;
  
    const whereClause = {};
  
    if (search) {
      whereClause.museum_name = {
        [Op.iLike]: `%${search}%`  
      };
    }
  
    const { rows, count } = await Museum.findAndCountAll({
      where: whereClause,
      offset,
      limit,
      order: [['museum_id', 'ASC']]
    });
  
    return {
      data: rows,
      total: count
    };
  },

  async getMuseumById(id) {
    return await Museum.findByPk(id);
  },

  async createMuseum(data) {
    const exists = await Museum.findOne({
      where: {
        [Op.or]: [
          { museum_name: data.museum_name },
          { website: data.website },
          { contact: data.contact }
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
      if (exists.contact === data.contact) {
        throw new Error('A museum with that contact number already exists');
      }
    }

    return await Museum.create(data);
  },

  async updateMuseum(id, data) {
    const museum = await Museum.findByPk(id);
    if (!museum) return null;

    if (data.museum_name || data.website || data.contact) {
      const conflict = await Museum.findOne({
        where: {
          [Op.or]: [
            data.museum_name ? { museum_name: data.museum_name } : null,
            data.website ? { website: data.website } : null,
            data.contact ? { contact: data.contact } : null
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
        if (conflict.contact === data.contact) {
          throw new Error('A museum with that contact number already exists');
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
