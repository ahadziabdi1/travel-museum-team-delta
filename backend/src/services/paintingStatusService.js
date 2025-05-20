import User from '../models/users.model.js';
import Painting from '../models/paintings.model.js';
import PaintingStatus from '../models/paintingStatus.model.js';

const getStatusesByPaintingId = async ({ paintingId, page, limit, status, user }) => {
    const offset = (page - 1) * limit;
  
    const painting = await Painting.findByPk(paintingId, {
      include: [{
        model: User,
        as: 'createdBy',
        attributes: ['user_id', 'museum_id']
      }]
      
    });
    
  
    if (!painting) throw new Error("Painting not found");
  
    const isOwner = painting.user_id === user.id;
    const sameMuseum = painting.user?.museum_id && painting.user.museum_id === user.museum_id;
  
    if (!isOwner && !sameMuseum && user.role !== 'admin') {
      throw new Error("Forbidden: You do not have access to this painting's statuses.");
    }
  
    const where = { painting_id: paintingId };
    if (status) where.status = status;
  
    const result = await PaintingStatus.findAndCountAll({
      where,
      offset,
      limit,
      order: [['createdAt', 'DESC']]
    });
  
    return result;
  };

const createStatusForPainting = async (paintingId, statusData) => {
    const { status, location, is_damaged = false, in_exhibition = false, description, damagedPic_url } = statusData;

    const validStatuses = ['good', 'damaged', 'missing', 'other'];
    if (!validStatuses.includes(status)) {
        throw new Error('Invalid status. Must be one of: good, damaged, missing, other.');
    }

    const painting = await Painting.findByPk(paintingId);
    if (!painting) {
        throw new Error('Painting not found');
    }

    const newStatus = await PaintingStatus.create({
        painting_id: paintingId,
        status,
        location,
        is_damaged,
        in_exhibition,
        description,
        damagedPic_url,
    });

    return newStatus;
};

const deleteStatus = async (statusId) => {
    const status = await PaintingStatus.findByPk(statusId);
    if (!status) {
        throw new Error('Status not found');
    }

    await status.destroy();
    return 'Status deleted successfully';
};

export default {
    getStatusesByPaintingId,
    createStatusForPainting,
    deleteStatus
};
