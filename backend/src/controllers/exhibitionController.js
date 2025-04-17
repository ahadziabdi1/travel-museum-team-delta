import Exhibition from '../models/exhibitions.model.js';
import Painting from '../models/paintings.model.js';
import { Op } from 'sequelize';

// GET exhibitions with pagination, filters, and search
export const getAllExhibitions = async (req, res) => {
    try {
        const page = parseInt(req.query.page) || 1;
        const limit = parseInt(req.query.limit) || 10;
        const offset = (page - 1) * limit;

        const { filter, search } = req.query;
        const today = new Date();

        let whereClause = {};

        if (search) {
            whereClause.exhibition_name = {
                [Op.iLike]: `%${search}%`,
            };
        }

        if (filter === "Past") {
            whereClause.end_date = { [Op.lt]: today };
        } else if (filter === "Ongoing") {
            whereClause.start_date = { [Op.lte]: today };
            whereClause.end_date = { [Op.gte]: today };
        } else if (filter === "Upcoming") {
            whereClause.start_date = { [Op.gt]: today };
        }

        const count = await Exhibition.count({ where: whereClause });

        const rows = await Exhibition.findAll({
            where: whereClause,
            include: {
                model: Painting,
                as: 'paintings',
                attributes: ['paintingPic_url'],
                through: { attributes: [] },
            },
            limit,
            offset,
            order: [['start_date', 'DESC']],
        });

        const formatted = rows.map(ex => ({
            exhibition_id: ex.exhibition_id,
            exhibition_name: ex.exhibition_name,
            start_date: ex.start_date,
            end_date: ex.end_date,
            exhibition_description: ex.exhibition_description,
            images: ex.paintings.map(p => p.paintingPic_url),
        }));

        res.json({
            exhibitions: formatted,
            totalExhibitions: count,
            totalPages: Math.ceil(count / limit),
            currentPage: page,
        });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// GET one exhibition by ID
export const getExhibitionById = async (req, res) => {
    try {
        const exhibition = await Exhibition.findByPk(req.params.id);
        if (!exhibition) return res.status(404).json({ message: 'Not found' });
        res.json(exhibition);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// CREATE new exhibition
export const createExhibition = async (req, res) => {
    try {
        const newExhibition = await Exhibition.create(req.body);

        const fullExhibition = await Exhibition.findByPk(newExhibition.exhibition_id, {
            include: {
                model: Painting,
                as: 'paintings',
                attributes: ['paintingPic_url'],
                through: { attributes: [] },
            },
        });

        const formatted = {
            exhibition_id: fullExhibition.exhibition_id,
            exhibition_name: fullExhibition.exhibition_name,
            start_date: fullExhibition.start_date,
            end_date: fullExhibition.end_date,
            exhibition_description: fullExhibition.exhibition_description,
            images: fullExhibition.paintings.map(p => p.paintingPic_url),
        };

        const io = req.app.get("io");
        io.emit("exhibitionCreated", formatted);

        res.status(201).json(fullExhibition);

        res.status(201).json(newExhibition);
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
};

// UPDATE exhibition
export const updateExhibition = async (req, res) => {
    try {
        const [updated] = await Exhibition.update(req.body, {
            where: { exhibition_id: req.params.id }
        });

        if (!updated) return res.status(404).json({ message: 'Not found' });

        const updatedExhibition = await Exhibition.findByPk(req.params.id, {
            include: {
                model: Painting,
                as: 'paintings',
                attributes: ['paintingPic_url'],
                through: { attributes: [] },
            },
        });

        const formatted = {
            exhibition_id: updatedExhibition.exhibition_id,
            exhibition_name: updatedExhibition.exhibition_name,
            start_date: updatedExhibition.start_date,
            end_date: updatedExhibition.end_date,
            exhibition_description: updatedExhibition.exhibition_description,
            images: updatedExhibition.paintings.map(p => p.paintingPic_url),
        };

        const io = req.app.get("io");
        io.emit("exhibitionUpdated", formatted);

        res.json(updatedExhibition);
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
};

// DELETE exhibition
export const deleteExhibition = async (req, res) => {
    try {
        const deleted = await Exhibition.destroy({
            where: { exhibition_id: req.params.id },
        });

        if (!deleted) return res.status(404).json({ message: "Not found" });

        const io = req.app.get("io");
        io.emit("exhibitionDeleted", req.params.id);

        res.json({ message: "Exhibition deleted" });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};