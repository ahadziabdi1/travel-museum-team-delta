import { Op, Sequelize } from 'sequelize';
import { Painting, Artist, User, Exhibition } from '../models/index.js';
import logger from './loggerService.js';

const validatePaintingData = (data, isUpdate = false) => {
  const errors = {};

  if (!isUpdate) {
    if (!data.artist_id || isNaN(data.artist_id)) {
      errors.artist_id = 'Artist is required and must be a valid ID.';
    }

    if (!data.painting_title || data.painting_title.trim() === '') {
      errors.painting_title = 'Painting title is required.';
    }

    if (!data.paintingPic_url || data.paintingPic_url.trim() === '') {
      errors.paintingPic_url = 'Painting must have an image (file or URL).';
    }

    if (!data.style || data.style.trim() === '') {
      errors.style = 'Painting style is required.';
    }
  } else {
    if ('artist_id' in data && isNaN(data.artist_id)) {
      errors.artist_id = 'Artist must be a valid ID.';
    }

    if ('painting_title' in data && data.painting_title.trim() === '') {
      errors.painting_title = 'Painting title cannot be empty.';
    }

    if ('style' in data && data.style.trim() === '') {
      errors.style = 'Painting style is required.';
    }
  }

  const isValid = Object.keys(errors).length === 0;
  return { isValid, errors };
};

const paintingsService = {
  async getAllPaintings(page = 1, limit = 5, search = "", whereClause = {}) {
    try {
      const offset = (page - 1) * limit;
      const queryWhereClause = { ...whereClause };
  
      if (search) {
        queryWhereClause[Op.or] = [
          { painting_title: { [Op.iLike]: `%${search}%` } }
        ];
      }
  
      logger.info(`Fetching all paintings: page=${page}, search=${search || '-'}, filters=${JSON.stringify(queryWhereClause)}`);
  
      const { rows, count } = await Painting.findAndCountAll({
        where: queryWhereClause,
        offset,
        limit,
        order: [['painting_id', 'ASC']],
        include: {
          model: Artist,
          as: 'artist',
          attributes: ['artist_name']
        }
      });
  
      return { data: rows, total: count };
    } catch (err) {
      logger.error(`Error in getAllPaintings: ${err.message}`, { stack: err.stack });
      throw err;
    }
  },

  async getPaintingById(id) {
    try {
      const painting = await Painting.findByPk(id, {
        include: {
          model: Artist,
          as: 'artist',
          attributes: ['artist_name']
        }
      });

      if (!painting) {
        logger.warn(`Painting not found: ID=${id}`);
        throw { status: 404, message: 'Painting not found' };
      }

      return painting;
    } catch (err) {
      logger.error(`Error in getPaintingById: ${err.message}`, { stack: err.stack });
      throw err;
    }
  },

  async createPainting(data) {
    try {
      const { isValid, errors } = validatePaintingData(data);
      if (!isValid) {
        const errorMessage = Object.values(errors).join('; ');
        logger.error(`Validation failed: ${errorMessage}`);
        throw { status: 422, message: 'Validation failed', details: errors };
      }

      const exists = await Painting.findOne({
        where: {
          [Op.or]: [
            { painting_title: data.painting_title },
            data.paintingPic_url && { paintingPic_url: data.paintingPic_url }
          ].filter(Boolean)
        }
      });

      if (exists?.painting_title === data.painting_title) {
        logger.warn('Conflict: Painting title already exists');
        throw { status: 409, message: 'A painting with that title already exists' };
      }

      if (exists?.paintingPic_url === data.paintingPic_url) {
        logger.warn('Conflict: Painting image URL already exists');
        throw { status: 409, message: 'A painting with that image URL already exists' };
      }

      const created = await Painting.create(data);
      logger.info(`Painting created successfully: ID=${created.painting_id}`);
      return created;
    } catch (err) {
      logger.error(`Error in createPainting: ${err.message}`, { stack: err.stack });
      throw err;
    }
  },

  async updatePainting(id, data) {
    try {
      const painting = await Painting.findByPk(id);
      if (!painting) {
        logger.warn(`Painting not found for update: ID=${id}`);
        throw { status: 404, message: 'Painting not found' };
      }

      const { isValid, errors } = validatePaintingData(data, true);
      if (!isValid) {
        const errorMessage = Object.values(errors).join('; ');
        logger.error(`Validation failed: ${errorMessage}`);
        throw { status: 422, message: 'Validation failed', details: errors };
      }

      const conflict = await Painting.findOne({
        where: {
          [Op.or]: [
            data.painting_title && { painting_title: data.painting_title },
            data.paintingPic_url && { paintingPic_url: data.paintingPic_url }
          ].filter(Boolean),
          painting_id: { [Op.ne]: id }
        }
      });

      if (conflict?.painting_title === data.painting_title) {
        logger.warn('Conflict: Painting title already exists');
        throw { status: 409, message: 'A painting with that title already exists' };
      }

      if (conflict?.paintingPic_url === data.paintingPic_url) {
        logger.warn('Conflict: Painting image URL already exists');
        throw { status: 409, message: 'A painting with that image URL already exists' };
      }

      await painting.update(data);
      logger.info(`Painting updated successfully: ID=${id}`);
      return painting;
    } catch (err) {
      logger.error(`Error updating painting ID=${id}: ${err.message}`, { stack: err.stack });
      throw err;
    }
  },

  async deletePainting(id) {
    try {
      const deleted = await Painting.destroy({ where: { painting_id: id } });
      if (!deleted) {
        logger.warn(`Delete failed: Painting not found ID=${id}`);
        throw { status: 404, message: 'Painting not found' };
      }

      logger.info(`Painting deleted: ID=${id}`);
      return deleted;
    } catch (err) {
      logger.error(`Error deleting painting ID=${id}: ${err.message}`, { stack: err.stack });
      throw err;
    }
  },

  async getPaintingsByUser(userId, page = 1, limit = 5) {
    try {
      const offset = (page - 1) * limit;
      const { rows, count } = await Painting.findAndCountAll({
        where: { created_by: userId },
        offset,
        limit,
        order: [['created_at', 'DESC']],
        include: {
          model: Artist,
          as: 'artist',
          attributes: ['artist_name']
        }
      });
      return { data: rows, total: count };
    } catch (err) {
      logger.error(`Error in getPaintingsByUser: ${err.message}`, { stack: err.stack });
      throw err;
    }
  },

  async getUniqueStyles() {
    try {
      const styles = await Painting.findAll({
        attributes: [[Sequelize.fn('DISTINCT', Sequelize.col('style')), 'style']]
      });
      return styles.map(s => s.style);
    } catch (err) {
      logger.error(`Error fetching distinct styles: ${err.message}`, { stack: err.stack });
      throw err;
    }
  },

  async getDashboardPaintings(page, limit, search, artistId, user, style) {
    try {
      const offset = (page - 1) * limit;
      const where = {};
  
      if (search) {
        where[Op.or] = [
          { painting_title: { [Op.iLike]: `%${search}%` } },
          { painting_description: { [Op.iLike]: `%${search}%` } }
        ];
      }
  
      if (artistId) where.artist_id = artistId;
      if (style) where.style = { [Op.iLike]: `%${style}%` };
  
      const include = [
        {
          model: Artist,
          as: 'artist',
          attributes: ['artist_name']
        },
        {
          model: Exhibition,
          as: 'exhibitions',
          attributes: ['exhibition_id', 'exhibition_name'],
          through: { attributes: [] }
        }
      ];
  
      if (user.role === 'curator') {
        include.push({
          model: User,
          as: 'createdBy',
          where: {
            [Op.or]: [
              { user_id: user.id },
              Sequelize.literal(`"createdBy"."museum_id" = ${user.museum_id}`)
            ]
          },
          attributes: []
        });
      }
  
      logger.info(`Dashboard fetching paintings: page=${page}, user=${user.id}, role=${user.role}, artist=${artistId || '-'}, style=${style || '-'}, search=${search || '-'}`);
  
      const { rows, count } = await Painting.findAndCountAll({
        where,
        offset,
        limit,
        order: [['year', 'DESC']],
        include
      });
  
      logger.info(`[Dashboard] Fetched ${rows.length} paintings`);
  
      return {
        paintings: rows,
        pagination: {
          totalItems: count,
          totalPages: Math.ceil(count / limit),
          currentPage: Number(page),
          itemsPerPage: Number(limit)
        }
      };
    } catch (err) {
      logger.error(`Error in getDashboardPaintings: ${err.message}`, { stack: err.stack });
      throw err;
    }
  },  

  async getPaintingsByStyle(page = 1, limit = 6, search = "", style = "") {
    try {
      const offset = (page - 1) * limit;
      const whereClause = {};

      if (style && style.toLowerCase() !== "all") {
        whereClause.style = { [Op.iLike]: `%${style}%` };
      }

      if (search) {
        whereClause[Op.or] = [
          { painting_title: { [Op.iLike]: `%${search}%` } }
        ];
      }

      const { rows, count } = await Painting.findAndCountAll({
        where: whereClause,
        offset,
        limit,
        order: [['createdAt', 'DESC']],
        include: {
          model: Artist,
          as: 'artist',
          attributes: ['artist_name']
        }
      });

      return { data: rows, total: count };
    } catch (err) {
      logger.error(`Error in getPaintingsByStyle: ${err.message}`, { stack: err.stack });
      throw err;
    }
  }
};

export default paintingsService;
