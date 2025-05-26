import paintingStatusService from '../services/paintingStatusService.js';
import PaintingStatus from '../models/paintingStatus.model.js';

const getStatusesByPaintingId = async (req, res) => {
  try {
    const { paintingId } = req.params;
    const { page = 1, limit = 10, status } = req.query;

    const { rows, count } = await paintingStatusService.getStatusesByPaintingId({
      paintingId,
      page: +page,
      limit: +limit,
      status,
      user: req.user
    });

    return res.status(200).json({ statuses: rows, total: count });
  } catch (err) {
    const status = err.status || 500;
    const message = err.message || 'Failed to fetch painting statuses';
    return res.status(status).json({ success: false, message });
  }
};

const createStatusForPainting = async (req, res) => {
  try {
    const { paintingId } = req.params;
    const { status, location, is_damaged = false, in_exhibition = false, description } = req.body;

    const damagedPic_url = req.file
      ? `/uploads/${req.file.filename}`
      : req.body.damagedPic_url || null;

      const newStatus = await paintingStatusService.createStatusForPainting(
        paintingId,
        {
          status, location, is_damaged, in_exhibition, description, damagedPic_url
        },
        req.user 
      );

    return res.status(201).json({ message: 'Status created', painting_status_id: newStatus.painting_status_id });
  } catch (err) {
    const status = err.status || 400;
    const message = err.message || 'Failed to create status';

    if (status === 422 && typeof err.details === 'object') {
      return res.status(422).json({ success: false, message, errors: err.details });
    }

    return res.status(status).json({ success: false, message });
  }
};

const deleteStatus = async (req, res) => {
  try {
    const { painting_status_id } = req.params;
    const result = await paintingStatusService.deleteStatus(painting_status_id);

    return res.status(200).json({ message: result, deletedStatusId: painting_status_id });
  } catch (err) {
    const status = err?.status || 500;
    const message = err?.message || 'Failed to delete status';
    return res.status(status).json({ success: false, message });
  }
};

export default {
  getStatusesByPaintingId,
  createStatusForPainting,
  deleteStatus
};
