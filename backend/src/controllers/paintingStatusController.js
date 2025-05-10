import paintingStatusService from '../services/paintingStatusService.js';

const getStatusesByPaintingId = async (req, res, next) => {
    try {
        const { paintingId } = req.params;
        const painting = await paintingStatusService.getStatusesByPaintingId(paintingId);

        res.json({ painting: painting.title, statuses: painting.statuses });
    } catch (err) {
        next(err);
    }
};

const createStatusForPainting = async (req, res, next) => {
    try {
        const { paintingId } = req.params;
        const { status, location, is_damaged = false, in_exhibition = false, description, damagedPic_url } = req.body;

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
        const { statusId } = req.params;
        const message = await paintingStatusService.deleteStatus(statusId);
        res.json({ message });
    } catch (err) {
        next(err);
    }
};

export default {
    getStatusesByPaintingId,
    createStatusForPainting,
    deleteStatus
};
