import paintingStatusService from '../services/paintingStatusService.js';

const getStatusesByPaintingId = async (req, res) => {
  try {
    const { paintingId } = req.params;
    const { page = 1, limit = 10, status } = req.query;

    const result = await paintingStatusService.getStatusesByPaintingId({
      paintingId,
      page: +page,
      limit: +limit,
      status,
      user: req.user
    });

    res.status(200).json({
      statuses: result.rows,
      total: result.count
    });
  } catch (err) {
    res.status(err.status || 500).json({
      success: false,
      message: err.message || 'Failed to fetch painting statuses'
    });
  }
};

const createStatusForPainting = async (req, res) => {
  try {
    const { paintingId } = req.params;
    const { damagedPic_url: bodyPicUrl } = req.body;

    const damagedPic_url = req.file
      ? `/uploads/${req.file.filename}`
      : (bodyPicUrl || null);
    

    const statusData = {
      ...req.body,
      damagedPic_url
    };

    const newStatus = await paintingStatusService.createStatusForPainting(paintingId, statusData);

    res.status(201).json({
      message: 'Status created successfully',
      painting_status_id: newStatus.painting_status_id
    });
  } catch (err) {
    if (err.status === 422 && err.details) {
      return res.status(422).json({
        success: false,
        message: 'Validation failed',
        errors: err.details
      });
    }

    res.status(err.status || 400).json({
      success: false,
      message: err.message || 'Failed to create status'
    });
  }
};

const deleteStatus = async (req, res) => {
  try {
    const { painting_status_id } = req.params;
    const message = await paintingStatusService.deleteStatus(painting_status_id);

    res.status(200).json({
      message,
      deletedStatusId: painting_status_id
    });
  } catch (err) {
    res.status(err.status || 500).json({
      success: false,
      message: err.message || 'Failed to delete status'
    });
  }
};

export default {
  getStatusesByPaintingId,
  createStatusForPainting,
  deleteStatus
};
