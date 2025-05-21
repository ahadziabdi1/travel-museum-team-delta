import { Op } from 'sequelize';
import { Museum } from '../models/index.js';
import logger from '../services/loggerService.js';

const museumService = {
  async getAllMuseums(page = 1, limit = 5, search = "") {
    const offset = (page - 1) * limit;
    const whereClause = {};
    if (search) {
      whereClause.museum_name = {
        [Op.iLike]: `%${search}%`
      };
    }

    logger.silly(`Getting museums with: page=${page}, limit=${limit}, search="${search}"`);

    const { rows, count } = await Museum.findAndCountAll({
      where: whereClause,
      offset,
      limit,
      order: [['museum_id', 'ASC']]
    });

    logger.info(`Fetched ${rows.length} museums out of total ${count}`);

    return {
      data: rows,
      total: count
    };
  },

  async getMuseumById(id) {
    logger.debug(`Fetching museum by ID: ${id}`);
    const museum = await Museum.findByPk(id);
    if (!museum) {
      logger.warn(`Museum with ID=${id} not found`);
    }
    return museum;
  },

  async createMuseum(data) {
    logger.debug(`Attempting to create museum: ${JSON.stringify(data)}`);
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
      logger.warn(`Conflict creating museum: potential duplicate for name, website, or contact`);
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

    const newMuseum = await Museum.create(data);
    logger.info(`Museum created successfully with ID: ${newMuseum.museum_id}`);
    return await Museum.create(data);
  },

  async updateMuseum(id, data) {
    logger.debug(`Updating museum ID=${id} with data: ${JSON.stringify(data)}`);

    const museum = await Museum.findByPk(id);
    if (!museum) {
      logger.warn(`Museum with ID=${id} not found`);
      return null;
    }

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
        logger.warn(`Update conflict detected for museum ID=${id}`);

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
    logger.info(`Museum ID=${id} updated successfully`);
    return museum;
  },

  async deleteMuseum(id) {
    logger.debug(`Deleting museum with ID=${id}`);
    const deleted = await Museum.destroy({ where: { museum_id: id } });

    if (deleted) {
      logger.info(`Museum ID=${id} deleted successfully`);
    } else {
      logger.warn(`Museum ID=${id} not found for deletion`);
    }

    return deleted;
  }
};

export default museumService;