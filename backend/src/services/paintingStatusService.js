import User from '../models/users.model.js';
import Painting from '../models/paintings.model.js';
import PaintingStatus from '../models/paintingStatus.model.js';
import logger from './loggerService.js';

const validateStatusData = (data) => {
  const errors = {};
  const validStatuses = ['good', 'damaged', 'missing', 'other'];

  if (!data.status || !validStatuses.includes(data.status)) {
    errors.status = 'Invalid or missing status. Must be one of: good, damaged, missing, other.';
  }

  if (!data.location || data.location.trim() === '') {
    errors.location = 'Location is required.';
  }

  if (!data.description || data.description.trim() === '') {
    errors.description = 'Description is required.';
  }

  if (!data.damagedPic_url || data.damagedPic_url.trim() === '') {
    errors.damagedPic_url = 'An image is required.';
  }

  if (typeof data.is_damaged !== 'boolean') {
    errors.is_damaged = 'is_damaged must be true or false';
  }

  if (typeof data.in_exhibition !== 'boolean') {
    errors.in_exhibition = 'in_exhibition must be true or false';
  }

  const isValid = Object.keys(errors).length === 0;
  return { isValid, errors };
};

const normalizeBoolean = (value) => {
  if (value === true || value === 'true') return true;
  if (value === false || value === 'false') return false;
  return undefined; 
};

const getStatusesByPaintingId = async ({ paintingId, page, limit, status, user }) => {
  try {
    const offset = (page - 1) * limit;

    const painting = await Painting.findByPk(paintingId, {
      attributes: ['painting_id', 'style', 'user_id'], 
      include: [{
        model: User,
        as: 'createdBy',
        attributes: ['user_id', 'museum_id']
      }]
    });

    if (!painting) {
      logger.warn(`Painting not found: ${paintingId}`);
      throw { status: 404, message: 'Painting not found' };
    }

    const isOwner = painting.user_id === user.id;
    const sameMuseum = painting.user?.museum_id && painting.user.museum_id === user.museum_id;

    if (!isOwner && !sameMuseum && user.role !== 'admin') {
      logger.warn(`Forbidden access by user ${user.id} to painting ${paintingId}`);
      throw { status: 403, message: "Forbidden: You do not have access to this painting's statuses." };
    }

    const where = { painting_id: paintingId };
    if (status) where.status = status;

    const result = await PaintingStatus.findAndCountAll({
      where,
      offset,
      limit,
      order: [['createdAt', 'DESC']],
      include: [
        {
          model: User,
          as: 'createdByUser',
          attributes: ['user_id', 'name', 'email']
        }
      ]
    });

    logger.info(`Fetched ${result.rows.length} statuses for painting ${paintingId}`);
    return result;
  } catch (err) {
    logger.error(`Error in getStatusesByPaintingId: ${err.message}`, { stack: err.stack });
    throw err;
  }
};

const createStatusForPainting = async (paintingId, statusData, user) => {
  try {
    const normalizedData = {
      ...statusData,
      is_damaged: normalizeBoolean(statusData.is_damaged),
      in_exhibition: normalizeBoolean(statusData.in_exhibition),
      damagedPic_url: statusData.damagedPic_url?.trim() || null
    };

    const {
      status,
      location,
      is_damaged,
      in_exhibition,
      description,
      damagedPic_url
    } = normalizedData;

    if (!damagedPic_url) {
      logger.warn('Validation failed: Missing image for painting status');
      throw {
        status: 422,
        message: 'Validation failed',
        details: { damagedPic_url: 'An image is required.' }
      };
    }

    const { isValid, errors } = validateStatusData(normalizedData);
    if (!isValid) {
      logger.warn(`Validation failed for createStatusForPainting: ${JSON.stringify(errors)}`);
      throw { status: 422, message: 'Validation failed', details: errors };
    }

    const painting = await Painting.findByPk(paintingId);
    if (!painting) {
      logger.warn(`Painting not found: ${paintingId}`);
      throw { status: 404, message: 'Painting not found' };
    }

    const newStatus = await PaintingStatus.create({
      painting_id: paintingId,
      status,
      location,
      is_damaged,
      in_exhibition,
      description,
      damagedPic_url,
      created_by: user.id
    });

    logger.info(`Created new status ${newStatus.painting_status_id} for painting ${paintingId}`);
    return newStatus;
  } catch (err) {
    logger.error(`Error in createStatusForPainting: ${err.message}`, { stack: err.stack });
    throw err;
  }
};


const deleteStatus = async (statusId) => {
  try {
    const status = await PaintingStatus.findByPk(statusId);
    if (!status) {
      logger.warn(`Status not found for deletion: ${statusId}`);
      throw { status: 404, message: 'Status not found' };
    }

    await status.destroy();
    logger.info(`Deleted painting status: ID=${statusId}`);
    return 'Status deleted successfully';
  } catch (err) {
    logger.error(`Error in deleteStatus: ${err.message}`, { stack: err.stack });
    throw err;
  }
};

export default {
  getStatusesByPaintingId,
  createStatusForPainting,
  deleteStatus
};
