import paintingStatusService from '../services/paintingStatusService.js';
import PaintingStatus from '../models/paintingStatus.model.js';

const getStatusesByPaintingId = async (req, res, next) => {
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

        res.json({ statuses: rows, total: count });
    } catch (err) {
        next(err);
    }
};


const createStatusForPainting = async (req, res, next) => {
    try {
        const { paintingId } = req.params;
        const { status, location, is_damaged = false, in_exhibition = false, description } = req.body;

        const damagedPic_url = req.file
            ? `/uploads/${req.file.filename}`
            : req.body.damagedPic_url;


        if (!status || !location || !description || !damagedPic_url) {
            return res.status(400).json({
                error: true,
                message: 'Missing required fields: status, location, description, or damagedPic_url',
            });
        }


        const newStatus = await paintingStatusService.createStatusForPainting(paintingId, {
            status,
            location,
            is_damaged,
            in_exhibition,
            description,
            damagedPic_url,
        });

        res.status(201).json({ message: 'Status created', status: newStatus });
    } catch (err) {
        next(err);
    }
};

const deleteStatus = async (req, res, next) => {
    try {
      const { painting_status_id } = req.params; 
      await PaintingStatus.destroy({ where: { painting_status_id } });
  
      res.json({ message: "Status deleted" });
    } catch (err) {
      next(err);
    }
  };
  


export default {
    getStatusesByPaintingId,
    createStatusForPainting,
    deleteStatus
};
