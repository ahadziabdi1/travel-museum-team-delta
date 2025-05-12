import Painting from '../models/paintings.model.js';
import PaintingStatus from '../models/paintingStatus.model.js';

const getStatusesByPaintingId = async (paintingId) => {
    const painting = await Painting.findByPk(paintingId, {
        include: {
            association: 'statuses',
            required: false,
        }
    });

    if (!painting) {
        throw new Error('Painting not found');
    }

    return painting;
};

const createStatusForPainting = async (paintingId, statusData) => {
    const { status, location, is_damaged = false, in_exhibition = false, description, damagedPic_url } = statusData;

    // Validate status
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
