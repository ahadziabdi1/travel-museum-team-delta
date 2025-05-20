import { Op } from 'sequelize';
import { Painting, Artist, User, Exhibition } from "../models/index.js"; 
import { Sequelize } from 'sequelize';

const paintingsService = {
  async getAllPaintings(page = 1, limit = 5, search = "", whereClause = {}) {
    const offset = (page - 1) * limit;
    const queryWhereClause = { ...whereClause };
    // Apply the search query filter to the painting title or description
    if (search) {
      queryWhereClause[Op.or] = [
        { painting_title: { [Op.iLike]: `%${search}%` } }
      ];
    }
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
    return {
      data: rows,
      total: count
    };
  },
  async getPaintingById(id) {
    return await Painting.findByPk(id, {
      include: {
        model: Artist,
        as: 'artist',
        attributes: ['artist_name']
      }
    });
  },

async createPainting(data) {
  try {
    const exists = await Painting.findOne({
      where: {
        [Op.or]: [
          { painting_title: data.painting_title },
          { paintingPic_url: data.paintingPic_url }
        ]
      }
    });

    if (exists) {
      if (exists.painting_title === data.painting_title) {
        throw new Error('A painting with that title already exists');
      }
      if (exists.paintingPic_url === data.paintingPic_url) {
        throw new Error('A painting with that image URL already exists');
      }
    }

    return await Painting.create(data);
  } catch (err) {
    console.error("Service error:", err);
    throw err;
  }
},


  async updatePainting(id, data) {
    const painting = await Painting.findByPk(id);
    if (!painting) return null;
    if (data.painting_title || data.paintingPic_url) {
      const conflict = await Painting.findOne({
        where: {
          [Op.or]: [
            data.painting_title ? { painting_title: data.painting_title } : null,
            data.paintingPic_url ? { paintingPic_url: data.paintingPic_url } : null
          ].filter(Boolean),
          painting_id: { [Op.ne]: id }
        }
      });
      if (conflict) {
        if (conflict.painting_title === data.painting_title) {
          throw new Error('A painting with that title already exists');
        }
        if (conflict.paintingPic_url === data.paintingPic_url) {
          throw new Error('A painting with that image URL already exists');
        }
      }
    }
    await painting.update(data);
    return painting;
  },


  async deletePainting(id) {
    return await Painting.destroy({ where: { painting_id: id } });
  },
  
  async getPaintingsByUser(userId, page = 1, limit = 5) {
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
    return {
      data: rows,
      total: count
    };
  },
  async getUniqueStyles() {
    return await Painting.findAll({
      attributes: [
        [Sequelize.fn('DISTINCT', Sequelize.col('style')), 'style']
      ]
    }).then(styles => styles.map(s => s.style));
  },

  async getDashboardPaintings(page, limit, search, artistId, user, style)   
   {
    const offset = (page - 1) * limit;
    const where  = {};

    if (search) {
      where[Op.or] = [
        { painting_title:       { [Op.iLike]: `%${search}%` } },
        { painting_description: { [Op.iLike]: `%${search}%` } }
      ];
    }
    if (artistId) {
      where.artist_id = artistId;
    }


   // apply style filter
   if (style) {
     where.style = { [Op.iLike]: `%${style}%` };
   }


    // build include for curator restriction
    const include = [{
      model:     Artist,
      as:        "artist",
      attributes: ["artist_name"]
      },
      {
        model: Exhibition,
        as: "exhibitions",
        attributes: ["exhibition_id", "exhibition_name"],
        through: { attributes: [] } 
      }
    ];

    if (user.role === "curator") {
      include.push({
        model:     User,
        as:        "createdBy",  
        where: {
          [Op.or]: [
            { user_id:        user.id        },
            { museum_id: user.museum_id }
          ]
        },
        attributes: []  
      });
    }

    const { rows, count } = await Painting.findAndCountAll({
      where,
      offset,
      limit,
      order: [["year", "DESC"]],
      include
    });

    return {
      paintings: rows,
      pagination: {
        totalItems:  count,
        totalPages:  Math.ceil(count / limit),
        currentPage: Number(page),
        itemsPerPage: Number(limit)
      }
    };
  },
};
export default paintingsService;