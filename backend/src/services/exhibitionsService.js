import db from '../models/index.js';
import Exhibition from '../models/exhibitions.model.js';
import Painting from '../models/paintings.model.js';
import Museum from '../models/museums.model.js';
import { Op, Sequelize } from 'sequelize';
import logger from '../services/loggerService.js';

export const getExhibitions = async (
    { page = 1, limit = 10, filter, search, is_published }, user = {}
) => {
    try {
        logger.info(`Fetching exhibitions: page=${page}, filter=${filter}, search=${search}, published=${is_published}`);

        const today = new Date();
        const offset = (page - 1) * limit;

        const whereClause = { is_published: true };

        if (typeof is_published !== 'undefined') {
            whereClause.is_published = is_published === 'false' || is_published === false ? false : true;
        }

        if (user?.role === 'curator') {
            if (whereClause.is_published === false) {
                whereClause.user_id = user.id;
            } else {
                whereClause.museum_id = user.museum_id;
            }
        }

        if (search) {
            whereClause.exhibition_name = { [Op.iLike]: `%${search}%` };
        }

        if (filter === 'Past') {
            whereClause.end_date = { [Op.lt]: today };
        } else if (filter === 'Ongoing') {
            whereClause.start_date = { [Op.lte]: today };
            whereClause.end_date = { [Op.gte]: today };
        } else if (filter === 'Upcoming') {
            whereClause.start_date = { [Op.gt]: today };
        }

        const totalExhibitions = await Exhibition.count({ where: whereClause });
        const rows = await Exhibition.findAll({
            where: whereClause,
            include: [
                {
                    model: Painting,
                    as: 'paintings',
                    attributes: ['paintingPic_url'],
                    through: { attributes: [] },
                },
                {
                    model: Museum,
                    as: 'museum',
                    attributes: ['museum_name']
                }
            ],
            limit,
            offset,
            order: [['start_date', 'DESC']],
        });

        const exhibitions = rows.map(ex => ({
            exhibition_id: ex.exhibition_id,
            exhibition_name: ex.exhibition_name,
            museum_id: ex.museum_id,
            museum_name: ex.museum?.museum_name,
            start_date: ex.start_date,
            end_date: ex.end_date,
            exhibition_description: ex.exhibition_description,
            images: ex.paintings.map(p => p.paintingPic_url),
        }));

        logger.info(`Exhibitions fetched successfully: count=${exhibitions.length}`);

        return {
            exhibitions,
            totalExhibitions,
            totalPages: Math.ceil(totalExhibitions / limit),
            currentPage: parseInt(page, 10),
        };

    } catch (error) {
        const message = `Error fetching exhibitions: ${error.message}`;
        logger.error(message);
        throw new Error(message);
    }
};

export const getExhibitionById = async (id) => {
    try {
        logger.info(`Fetching exhibition by ID: ${id}`);

        const exhibition = await Exhibition.findByPk(id, {
            include: [
                {
                    model: Painting,
                    as: 'paintings',
                    attributes: ['painting_id', 'paintingPic_url', 'painting_title'],
                    through: { attributes: [] },
                },
                {
                    model: Museum,
                    as: 'museum',
                    attributes: ['museum_name', 'museum_location'],
                }
            ]
        });

        if (!exhibition) {
            logger.warn(`Exhibition not found: ID=${id}`);
            return null;
        }

        logger.info(`Exhibition fetched successfully: ID=${id}`);

        return {
            exhibition_id: exhibition.exhibition_id,
            exhibition_name: exhibition.exhibition_name,
            exhibition_description: exhibition.exhibition_description,
            start_date: exhibition.start_date,
            end_date: exhibition.end_date,
            museum_id: exhibition.museum_id,
            museum_name: exhibition.museum.museum_name,
            museum_location: exhibition.museum.museum_location,
            paintings: exhibition.paintings,
        };

    } catch (error) {
        const message = `Error fetching exhibition by ID ${id}: ${error.message}`;
        logger.error(message);
        throw new Error(message);
    }
};

export const createExhibition = async (exhibitionData) => {
    const {
        exhibition_name,
        exhibition_description,
        start_date,
        end_date,
        painting_ids,
        user_id,
        is_published = false,
        role,
        curator_museum_id,
        museum_id
    } = exhibitionData;

    logger.info(`Creating exhibition: name="${exhibition_name}", user_id=${user_id}, published=${is_published}`);

    const today = new Date();
    today.setHours(0, 0, 0, 0);

    try {
        if (!exhibition_name || !exhibition_description || !start_date || !end_date) {
            throw new Error('Exhibition must have a name, description, start date, and end date.');
        }

        if (new Date(start_date) < today || new Date(end_date) < today) {
            throw new Error('Exhibition dates cannot be in the past.');
        }

        if (new Date(end_date) < new Date(start_date)) {
            throw new Error('End date cannot be before start date.');
        }

        if (is_published && (!painting_ids || painting_ids.length === 0)) {
            throw new Error('Cannot publish exhibition without at least one painting.');
        }

        const resolvedMuseumId = (
            role === 'curator'
                ? curator_museum_id
                : (parseInt(museum_id, 10) || museum_id)
        );

        const newExhibition = await Exhibition.create({
            exhibition_name,
            exhibition_description,
            start_date,
            end_date,
            museum_id: resolvedMuseumId,
            user_id,
            is_published
        });

        logger.info(`Exhibition created: ID=${newExhibition.exhibition_id}`);

        if (Array.isArray(painting_ids) && painting_ids.length > 0) {
            await newExhibition.addPaintings(painting_ids);
            logger.info(`Paintings added to exhibition ID=${newExhibition.exhibition_id}: count=${painting_ids.length}`);
        }

        const fullExhibition = await Exhibition.findByPk(newExhibition.exhibition_id, {
            include: {
                model: Painting,
                as: 'paintings',
                attributes: ['paintingPic_url'],
                through: { attributes: [] },
            },
        });

        logger.info(`Full exhibition fetched after creation: ID=${newExhibition.exhibition_id}`);

        return fullExhibition;

    } catch (error) {
        const message = `Error creating exhibition: ${error.message}`;
        logger.error(message);
        throw new Error(message);
    }
};

export const updateExhibition = async (id, exhibitionData) => {
    const { exhibition_name, exhibition_description, start_date, end_date, painting_ids, is_published } = exhibitionData;

    logger.info(`Updating exhibition: ID=${id}`);

    try {
        const existingExhibition = await Exhibition.findByPk(id);
        if (!existingExhibition) {
            logger.warn(`Exhibition not found: ID=${id}`);
            throw new Error('Exhibition not found.');
        }

        // Validation
        if (exhibition_name !== undefined && exhibition_name.trim() === '') {
            throw new Error('Exhibition name cannot be empty.');
        }

        if (exhibition_description !== undefined && exhibition_description.trim() === '') {
            throw new Error('Exhibition description cannot be empty.');
        }

        if (start_date !== undefined && start_date.trim() === '') {
            throw new Error('Exhibition start date cannot be empty.');
        }

        if (end_date !== undefined && end_date.trim() === '') {
            throw new Error('Exhibition end date cannot be empty.');
        }

        if (start_date && end_date && new Date(end_date) < new Date(start_date)) {
            throw new Error('End date cannot be before start date.');
        }

        if (is_published && (!painting_ids || painting_ids.length === 0)) {
            throw new Error("Cannot publish exhibition without at least one painting.");
        }

        const updatedExhibitionData = {
            exhibition_name: exhibition_name || existingExhibition.exhibition_name,
            exhibition_description: exhibition_description || existingExhibition.exhibition_description,
            start_date: start_date || existingExhibition.start_date,
            end_date: end_date || existingExhibition.end_date,
            is_published: is_published !== undefined ? is_published : existingExhibition.is_published
        };

        const [updated] = await Exhibition.update(updatedExhibitionData, {
            where: { exhibition_id: id },
        });

        if (!updated) {
            logger.warn(`Failed to update exhibition: ID=${id}`);
            throw new Error('Exhibition not found.');
        }

        logger.info(`Exhibition updated: ID=${id}`);

        if (Array.isArray(painting_ids)) {
            await existingExhibition.setPaintings(painting_ids);
            logger.info(`Updated paintings for exhibition ID=${id}: count=${painting_ids.length}`);
        }

        const updatedExhibition = await Exhibition.findByPk(id, {
            include: {
                model: Painting,
                as: 'paintings',
                attributes: ['paintingPic_url'],
                through: { attributes: [] },
            },
        });

        logger.info(`Fetched updated exhibition: ID=${id}`);
        return updatedExhibition;

    } catch (error) {
        const message = `Error updating exhibition ID=${id}: ${error.message}`;
        logger.error(message);
        throw new Error(message);
    }
};

export const publishExhibition = async (id) => {
    logger.info(`Attempting to publish exhibition: ID=${id}`);

    try {
        const exhibition = await Exhibition.findByPk(id, {
            include: {
                association: 'paintings',
                attributes: ['painting_id'],
            },
        });

        if (!exhibition) {
            logger.warn(`Exhibition not found: ID=${id}`);
            throw new Error('Exhibition not found');
        }

        if (!exhibition.paintings || exhibition.paintings.length === 0) {
            logger.warn(`Cannot publish exhibition with no paintings: ID=${id}`);
            throw new Error('Cannot publish exhibition without at least one painting/image.');
        }

        exhibition.is_published = true;
        await exhibition.save();

        logger.info(`Exhibition published successfully: ID=${id}`);
        return exhibition;

    } catch (error) {
        const message = `Error publishing exhibition ID=${id}: ${error.message}`;
        logger.error(message);
        throw new Error(message);
    }
};

export const deleteExhibition = async (id) => {
    try {
        const deleted = await Exhibition.destroy({
            where: { exhibition_id: id },
        });

        if (deleted === 0) {
            logger.warn(`Delete failed: Exhibition with ID ${id} not found`);
            throw new Error(`Exhibition with ID ${id} not found`);
        }

        logger.info(`Exhibition with ID ${id} deleted successfully`);
        return { message: 'Exhibition deleted successfully', id };
    } catch (error) {
        const message = `Error deleting exhibition ${id}: ${error.message}`;
        logger.error(message);
        throw new Error(message);
    }
};

export const addPaintingsToExhibition = async (exhibition_id, painting_ids) => {
    logger.info(`Adding paintings to exhibition: ID=${exhibition_id}, paintingsCount=${painting_ids?.length || 0}`);

    try {
        const exhibition = await Exhibition.findByPk(exhibition_id);
        if (!exhibition) {
            logger.warn(`Exhibition not found: ID=${exhibition_id}`);
            throw new Error('Exhibition not found');
        }

        if (!Array.isArray(painting_ids) || painting_ids.length === 0) {
            logger.warn('Invalid painting_ids array provided');
            throw new Error('painting_ids must be a non-empty array');
        }

        await exhibition.addPaintings(painting_ids);

        logger.info(`Paintings added successfully to exhibition ID=${exhibition_id}`);

    } catch (error) {
        const message = `Error adding paintings to exhibition ID=${exhibition_id}: ${error.message}`;
        logger.error(message);
        throw new Error(message);
    }
};

export const getPaintingsByExhibition = async (exhibitionId, page = 1, limit = 6) => {
    logger.info(`Fetching paintings for exhibition ID=${exhibitionId}, page=${page}, limit=${limit}`);

    try {
        const offset = (page - 1) * limit;

        const paintings = await Painting.findAll({
            include: [{
                model: db.ExhibitionPainting,
                where: { exhibition_id: exhibitionId },
                required: true,
            }],
            limit,
            offset,
            attributes: ['painting_id', 'paintingPic_url', 'painting_title'],
        });

        const total = await Painting.count({
            include: [{
                model: db.ExhibitionPainting,
                where: { exhibition_id: exhibitionId },
                required: true,
            }],
        });

        const paintingsPlain = paintings.map(p => p.get({ plain: true }));

        logger.info(`Fetched ${paintingsPlain.length} paintings out of total ${total} for exhibition ID=${exhibitionId}`);

        return {
            paintings: paintingsPlain,
            total,
        };

    } catch (error) {
        const message = `Error fetching paintings for exhibition ID=${exhibitionId}: ${error.message}`;
        logger.error(message);
        throw new Error(message);
    }
};

export async function getPaintingsWithAvailability(
    exhibitionId,
    rangeStart,
    rangeEnd,
    user = {},
    attachedPaintingIds = [],
    page = 1,
    limit = 24
) {
    logger.info(`Fetching paintings with availability for exhibitionId=${exhibitionId}, date range=${rangeStart} to ${rangeEnd}, user=${user.id || 'guest'}, page=${page}, limit=${limit}`);

    try {
        const { Painting, Exhibition, ExhibitionPainting, User } = db;
        const joinTable = ExhibitionPainting.getTableName();
        const offset = (page - 1) * limit;

        // Build conflict subquery if date range provided
        let conflictSubquery = null;
        if (rangeStart && rangeEnd) {
            const start = new Date(rangeStart).toISOString();
            const end = new Date(rangeEnd).toISOString();
            const excludeSelf = exhibitionId
                ? `AND ep.exhibition_id != ${exhibitionId}`
                : '';

            conflictSubquery = Sequelize.literal(`
            EXISTS (
              SELECT 1
              FROM "${joinTable}" ep
              JOIN "exhibitions" e 
                ON ep.exhibition_id = e.exhibition_id
              WHERE ep.painting_id = "Painting".painting_id
                ${excludeSelf}
                AND e.start_date <= '${end}'
                AND e.end_date   >= '${start}'
            )
          `);
        }

        // Available paintings filter
        const baseAvailableWhere = attachedPaintingIds.length
            ? { painting_id: { [Op.notIn]: attachedPaintingIds } }
            : {};

        const availableWhere = user.role === 'curator'
            ? {
                [Op.and]: [
                    baseAvailableWhere,
                    {
                        [Op.or]: [
                            { user_id: user.id },
                            Sequelize.literal(`"createdBy"."museum_id" = ${user.museum_id}`)
                        ]
                    }
                ]
            }
            : baseAvailableWhere;

        // Fetch available paintings
        const available = await Painting.findAll({
            where: availableWhere,
            include: [
                {
                    model: User,
                    as: 'createdBy',
                    attributes: [],
                    required: user.role === 'curator'
                }
            ],
            attributes: ['painting_id', 'paintingPic_url', 'painting_title'],
            limit,
            offset,
        });

        // Fetch unavailable paintings if date range given
        let unavailableRows = [];
        if (conflictSubquery) {
            unavailableRows = await Painting.findAll({
                where: conflictSubquery,
                include: [
                    {
                        model: User,
                        as: 'createdBy',
                        attributes: [],
                        required: user.role === 'curator'
                    },
                    {
                        model: Exhibition,
                        as: 'exhibitions',
                        attributes: ['start_date', 'end_date', 'exhibition_name']
                    }
                ],
                attributes: ['painting_id', 'paintingPic_url', 'painting_title'],
            });
        }

        // Format unavailable paintings with their unavailable ranges
        const unavailable = unavailableRows.map(p => {
            const plain = p.get({ plain: true });
            return {
                ...plain,
                unavailable_ranges: (plain.exhibitions || []).map(e => ({
                    start: e.start_date,
                    end: e.end_date,
                    name: e.exhibition_name
                }))
            };
        });

        logger.info(`Fetched ${available.length} available and ${unavailable.length} unavailable paintings for exhibitionId=${exhibitionId}`);

        return { available, unavailable };

    } catch (error) {
        const message = `Error fetching paintings with availability for exhibitionId=${exhibitionId}: ${error.message}`;
        logger.error(message);
        throw new Error(message);
    }
}

export const removePaintingsFromExhibition = async (exhibition_id, painting_ids) => {
    try {
        logger.info(`Removing paintings from exhibition: exhibition_id=${exhibition_id}, painting_ids=${painting_ids}`);

        const ex = await Exhibition.findByPk(exhibition_id);
        if (!ex) {
            logger.warn(`Exhibition not found: exhibition_id=${exhibition_id}`);
            throw new Error('Exhibition not found');
        }

        await ex.removePaintings(painting_ids);

        logger.info(`Paintings removed successfully from exhibition_id=${exhibition_id}`);
    } catch (error) {
        const message = `Error removing paintings from exhibition_id=${exhibition_id}: ${error.message}`;
        logger.error(message);
        throw new Error(message);
    }
};

export const getCuratorExhibitionStats = async (curatorId) => {
    if (!curatorId) throw new Error('Curator ID is required');

    const today = new Date();

    const total = await Exhibition.count({ where: { user_id: curatorId } });
    const published = await Exhibition.count({ where: { user_id: curatorId, is_published: true } });
    const unpublished = await Exhibition.count({ where: { user_id: curatorId, is_published: false } });

    const past = await Exhibition.count({
        where: {
            user_id: curatorId,
            end_date: { [Op.lt]: today }
        }
    });

    const ongoing = await Exhibition.count({
        where: {
            user_id: curatorId,
            start_date: { [Op.lte]: today },
            end_date: { [Op.gte]: today }
        }
    });

    const upcoming = await Exhibition.count({
        where: {
            user_id: curatorId,
            start_date: { [Op.gt]: today }
        }
    });

    return {
        total,
        published,
        unpublished,
        past,
        ongoing,
        upcoming
    };
};