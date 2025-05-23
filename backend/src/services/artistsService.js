import Artist from "../models/artists.model.js";
import Painting from "../models/paintings.model.js";
import User from "../models/users.model.js";
import { Op, fn, col } from "sequelize";
import logger from "../services/loggerService.js";

// Helpers
const isEmpty = (value) => value === undefined || value === null || (typeof value === "string" && value.trim() === "");
const isValidUrl = (string) => {
  try {
    new URL(string);
    return true;
  } catch (_) {
    return typeof string === "string" && string.startsWith("/");
  }
};

// Validation
export const validateCreateArtist = (data, req) => {
  const errors = {};
  const currentYear = new Date().getFullYear();

  const requiredFields = {
    user_id: {
      message: "User ID is required",
      validate: (v) => isEmpty(v) ? "User ID cannot be empty" : isNaN(v) ? "User ID must be a number" : true,
    },
    artist_name: {
      message: "Artist name is required",
      validate: (v) => isEmpty(v) ? "Artist name cannot be empty" : v.length > 255 ? "Artist name must be less than 255 characters" : true,
    },
    birth_year: {
      message: "Birth year is required",
      validate: (v) => isEmpty(v) ? "Birth year cannot be empty" : isNaN(v) ? "Birth year must be a number" : v < 1000 || v > currentYear ? `Birth year must be between 1000 and ${currentYear}` : true,
    },
    nationality: {
      message: "Nationality is required",
      validate: (v) => isEmpty(v) ? "Nationality cannot be empty" : v.length > 100 ? "Nationality must be less than 100 characters" : true,
    },
    biography: {
      message: "Description is required",
      validate: (v) => isEmpty(v) ? "Description cannot be empty" : true,
    },
    death_year: {
      validate: (v) => {
        if (v === "") return "Death year cannot be empty (use null instead)";
        if (v !== null && v !== undefined) {
          if (isNaN(v)) return "Death year must be a number or null";
          if (v < data.birth_year) return "Death year must be after birth year";
          if (v > currentYear) return `Death year must not be in the future`;
        }
        return true;
      },
    },
  };

  for (const [field, { message, validate }] of Object.entries(requiredFields)) {
    if (data[field] === undefined && message) {
      errors[field] = message;
    } else if (validate) {
      const result = validate(data[field]);
      if (result !== true) errors[field] = result;
    }
  }

  if (!data.artistPic_url && !req?.file) {
    errors.artistPic_url = "Artist picture is required (either upload file or provide URL)";
  } else if (data.artistPic_url && !isValidUrl(data.artistPic_url)) {
    errors.artistPic_url = "Artist picture URL must be a valid URL or file path";
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors: Object.keys(errors).length ? errors : null,
  };
};

export const validateUpdateArtist = (data) => {
  const errors = {};
  const currentYear = new Date().getFullYear();

  if (data.user_id !== undefined && (isEmpty(data.user_id) || isNaN(data.user_id))) {
    errors.user_id = "User ID must be a valid number";
  }

  if (data.artist_name !== undefined) {
    if (isEmpty(data.artist_name)) errors.artist_name = "Artist name cannot be empty";
    else if (data.artist_name.length > 255) errors.artist_name = "Artist name must be less than 255 characters";
  }

  if (data.birth_year !== undefined) {
    if (isEmpty(data.birth_year)) errors.birth_year = "Birth year cannot be empty";
    else if (isNaN(data.birth_year)) errors.birth_year = "Birth year must be a number";
    else if (data.birth_year < 1000 || data.birth_year > currentYear) {
      errors.birth_year = `Birth year must be between 1000 and ${currentYear}`;
    }
  }

  if (data.nationality !== undefined && (isEmpty(data.nationality) || data.nationality.length > 100)) {
    errors.nationality = "Nationality must be less than 100 characters";
  }

  if (data.biography !== undefined && isEmpty(data.biography)) {
    errors.biography = "Description cannot be empty";
  }

  if (data.death_year !== undefined) {
    if (data.death_year === "") {
      errors.death_year = "Death year cannot be empty (use null instead)";
    } else if (data.death_year !== null && isNaN(data.death_year)) {
      errors.death_year = "Death year must be a number or null";
    } else if (data.birth_year && data.death_year < data.birth_year) {
      errors.death_year = "Death year must be after birth year";
    } else if (data.death_year > currentYear) {
      errors.death_year = `Death year must not be in the future`;
    }
  }

  if (data.artistPic_url !== undefined && !isValidUrl(data.artistPic_url)) {
    errors.artistPic_url = "Artist picture URL must be a valid URL or file path";
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors: Object.keys(errors).length ? errors : null,
  };
};

// SERVICES
export const getAllArtists = async (page = 1, limit = 20, search, nationality) => {
  logger.info(`Fetching all artists: page=${page}, search=${search}, nationality=${nationality}`);
  try {
    const offset = (page - 1) * limit;
    const where = {};

    if (search) where.artist_name = { [Op.iLike]: `%${search}%` };
    if (nationality) where.nationality = { [Op.iLike]: `%${nationality}%` };

    const total = await Artist.count({ where });
    const artists = await Artist.findAll({ where, limit, offset, order: [["artist_name", "ASC"]] });

    logger.info(`Artists fetched: count=${artists.length}`);
    return {
      artists,
      totalArtists: total,
      totalPages: Math.ceil(total / limit),
    };
  } catch (err) {
    logger.error(`Error fetching artists: ${err.message}`, { stack: err.stack });
    throw err;
  }
};

export const getArtistById = async (id) => {
  logger.info(`Fetching artist by ID: ${id}`);
  try {
    const artist = await Artist.findByPk(id, {
      include: [{ model: Painting, as: "paintings" }],
    });
    if (!artist) {
      logger.warn(`Artist not found: ID=${id}`);
      throw new Error("Artist not found");
    }
    return artist;
  } catch (err) {
    logger.error(`Error fetching artist by ID ${id}: ${err.message}`, { stack: err.stack });
    throw err;
  }
};

export const createArtist = async (artistData) => {
  try {
    logger.info(`Creating artist: ${artistData.artist_name}`);

    const existing = await Artist.findOne({ where: { artist_name: artistData.artist_name } });
    if (existing) {
      logger.warn(`Artist already exists: ${artistData.artist_name}`);
      throw { status: 409, message: "Artist already exists" };
    }

    const artist = await Artist.create(artistData);
    logger.info(`Artist created: ID=${artist.artist_id}`);
    return artist;
  } catch (err) {
    logger.error(`Error creating artist: ${err.message}`, { stack: err.stack });
    throw err;
  }
};

export const updateArtist = async (id, updateData) => {
  logger.info(`Updating artist ID=${id}`);
  try {
    const artist = await Artist.findByPk(id);
    if (!artist) {
      logger.warn(`Artist not found for update: ID=${id}`);
      throw { status: 404, message: "Artist not found" };
    }

    const [updated] = await Artist.update(updateData, { where: { artist_id: id } });
    if (updated === 0) {
      logger.warn(`No changes applied to artist ID=${id}`);
      throw { status: 404, message: "No changes applied" };
    }

    logger.info(`Artist updated: ID=${id}`);
    return await Artist.findByPk(id);
  } catch (err) {
    logger.error(`Error updating artist ID=${id}: ${err.message}`, { stack: err.stack });
    throw err;
  }
};

export const deleteArtist = async (id) => {
  logger.info(`Deleting artist ID=${id}`);
  try {
    const artist = await Artist.findByPk(id);
    if (!artist) {
      logger.warn(`Artist not found for deletion: ID=${id}`);
      throw { status: 404, message: "Artist not found" };
    }

    await Artist.destroy({ where: { artist_id: id } });
    logger.info(`Artist deleted: ID=${id}`);
    return artist.get({ plain: true });
  } catch (err) {
    logger.error(`Error deleting artist ID=${id}: ${err.message}`, { stack: err.stack });
    throw err;
  }
};

export const getArtistsByUser = async (user_id, page = 1, limit = 20) => {
  logger.info(`Fetching artists by user: user_id=${user_id}, page=${page}`);
  try {
    const offset = (page - 1) * limit;
    const where = { user_id: parseInt(user_id) };
    const total = await Artist.count({ where });
    const artists = await Artist.findAll({ where, limit, offset, order: [["artist_name", "ASC"]] });

    return {
      artists,
      pagination: {
        totalItems: total,
        totalPages: Math.ceil(total / limit),
        currentPage: page,
        itemsPerPage: limit,
      },
    };
  } catch (err) {
    logger.error(`Error fetching artists by user: ${err.message}`, { stack: err.stack });
    throw err;
  }
};

export const getArtistsForDashboard = async (page = 1, limit = 20, search, nationality, user) => {
  logger.info(`Fetching dashboard artists: page=${page}, search=${search}, nationality=${nationality}, role=${user?.role}, user_id=${user?.id}`);
  try {
    const offset = (page - 1) * limit;
    const where = {};

    if (search) where.artist_name = { [Op.iLike]: `%${search}%` };
    if (nationality) where.nationality = { [Op.iLike]: `%${nationality}%` };

    if (user.role === "curator") {
      const rows = await Painting.findAll({
        attributes: [[fn("DISTINCT", col("artist_id")), "artist_id"]],
        where: { user_id: user.id },
        raw: true,
      });
      const paintingArtistIds = rows.map((r) => r.artist_id);
      const orClauses = [{ user_id: user.id }];
      if (paintingArtistIds.length > 0) {
        orClauses.push({ artist_id: { [Op.in]: paintingArtistIds } });
      }
      where[Op.or] = orClauses;
    }

    const totalItems = await Artist.count({ where });
    const artists = await Artist.findAll({
      where,
      include: [{
        model: User,
        as: "creator",
        attributes: [["user_id", "id"], "name"],
      }],
      limit,
      offset,
      order: user.role === "curator" ? [["createdAt", "DESC"]] : [["artist_name", "ASC"]],
    });

    logger.info(`Dashboard artists fetched: count=${artists.length}`);
    return {
      artists,
      pagination: {
        totalItems,
        totalPages: Math.ceil(totalItems / limit),
        currentPage: page,
        itemsPerPage: limit,
      },
    };
  } catch (err) {
    logger.error(`Error fetching dashboard artists: ${err.message}`, { stack: err.stack });
    throw err;
  }
};

export const getNationalities = async () => {
  logger.info("Fetching distinct nationalities");
  try {
    const rawList = await Artist.findAll({
      attributes: [[fn("DISTINCT", col("nationality")), "nationality"]],
      order: [["nationality", "ASC"]],
      raw: true,
    });
    return rawList.map((row) => row.nationality).filter(Boolean);
  } catch (err) {
    logger.error(`Error fetching nationalities: ${err.message}`, { stack: err.stack });
    throw err;
  }
};
export const service = {
  validateCreateArtist,
  validateUpdateArtist,
  getAllArtists,
  getArtistById,
  createArtist,
  updateArtist,
  deleteArtist,
  getArtistsByUser,
  getArtistsForDashboard,
  getNationalities
};
