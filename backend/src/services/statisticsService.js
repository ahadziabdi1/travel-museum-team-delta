import { User, Exhibition, Painting, Museum, Review, Artist } from "../models/index.js";
import { subDays } from "date-fns";
import { Sequelize, Op } from "sequelize";
import logger from "../services/loggerService.js";

const countUsersByRole = async (excludeUserId) => {
  logger.info("Counting users by role", { excludeUserId });

  try {
    const primaryKey = 'user_id';

    const rolesCount = await User.findAll({
      attributes: [
        'role',
        [Sequelize.fn('COUNT', Sequelize.col(primaryKey)), 'count'],
      ],
      where: {
        [primaryKey]: {
          [Sequelize.Op.ne]: excludeUserId,
        },
      },
      group: ['role'],
      raw: true,
    });

    const byRole = {};
    let total = 0;

    rolesCount.forEach((entry) => {
      const count = parseInt(entry.count);
      byRole[entry.role] = count;
      total += count;
    });

    logger.info("User roles counted successfully", { total, byRole });

    return { total, byRole };
  } catch (error) {
    const message = `Error in countUsersByRole: ${error.message}`;
    logger.error(message);
    throw new Error(message);
  }
};

export const getStatisticsData = async (user) => {
  logger.info("Getting statistics data", { userId: user?.id, role: user?.role });

  try {
    if (!user || !user.role) {
      logger.warn("User is not authenticated or has no role");
      return {
        users: 0,
        exhibitions: 0,
        paintings: 0,
        museums: 0,
        reviews: 0,
      };
    }

    if (user.role === "admin") {
      const excludeUserId = user.user_id || user.id;

      const [userCounts, totalExhibitions, totalPaintings, totalMuseums] = await Promise.all([
        countUsersByRole(excludeUserId),
        Exhibition.count(),
        Painting.count(),
        Museum.count(),
      ]);

      logger.info("Admin statistics fetched");

      return {
        users: userCounts.total,
        usersByRole: userCounts.byRole,
        exhibitions: totalExhibitions,
        paintings: totalPaintings,
        museums: totalMuseums,
        reviews: 0,
      };
    }

    if (user.role === "curator") {
      const curatorExhibitions = await Exhibition.findAll({
        where: { user_id: user.id },
        attributes: ["exhibition_id"],
      });

      const exhibitionIds = curatorExhibitions.map((e) => e.exhibition_id);

      const [curatorPaintings, reviewCount] = await Promise.all([
        Painting.count({ where: { user_id: user.id } }),
        Review.count({
          where: {
            exhibition_id: exhibitionIds.length > 0 ? exhibitionIds : [-1],
          },
        }),
      ]);

      logger.info("Curator statistics fetched", { curatorId: user.id });

      return {
        users: 0,
        exhibitions: curatorExhibitions.length,
        paintings: curatorPaintings,
        museums: 0,
        reviews: reviewCount,
      };
    }

    logger.warn("Unknown role for user", { role: user.role });

    return {
      users: 0,
      exhibitions: 0,
      paintings: 0,
      museums: 0,
      reviews: 0,
    };
  } catch (error) {
    const message = `Error in getStatisticsData: ${error.message}`;
    logger.error(message);
    throw new Error(message);
  }
};

export async function getCuratorsStats() {
  logger.info("Fetching curator statistics");

  try {
    const curators = await User.findAll({ where: { role: 'curator' } });
    logger.info(`Found ${curators.length} curators`);

    const statsPromises = curators.map(async (curator) => {
      try {
        const paintingsCount = await Painting.count({ where: { user_id: curator.user_id } });
        const exhibitionsCount = await Exhibition.count({
          where: { user_id: curator.user_id, is_published: true },
        });
        const artistsCount = await Artist.count({ where: { user_id: curator.user_id } });

        logger.debug(`Stats for curator ${curator.name} (ID: ${curator.user_id})`, {
          paintingsCount,
          exhibitionsCount,
          artistsCount,
        });

        return {
          user_id: curator.user_id,
          name: curator.name,
          paintings_count: paintingsCount,
          exhibitions_count: exhibitionsCount,
          artists_count: artistsCount,
        };
      } catch (curatorError) {
        logger.error(`Error collecting stats for curator ${curator.user_id}`, { error: curatorError });
        throw curatorError;
      }
    });

    const results = await Promise.all(statsPromises);
    logger.info("Successfully fetched curator statistics");

    return results;
  } catch (error) {
    const message = `Error in getCuratorsStats: ${error.message}`;
    logger.error(message);
    throw new Error(message);
  }
}

export const getActiveUserTimestamps = async (excludeUserId) => {
  logger.info("Fetching active user timestamps", { excludeUserId });

  try {
    const now = new Date();
    const thirtyDaysAgo = subDays(now, 30);

    const whereClause = {
      updatedAt: { [Op.gte]: thirtyDaysAgo },
      role: { [Op.in]: ["visitor", "curator"] },
    };

    if (excludeUserId) {
      whereClause.user_id = { [Op.ne]: excludeUserId };
    }

    const events = await User.findAll({
      attributes: ['user_id', 'role', 'updatedAt'],
      where: whereClause,
      raw: true,
    });

    logger.info(`Found ${events.length} active users in the past 30 days`);

    const mappedEvents = events.map(event => {
      const timestamp = new Date(event.updatedAt);
      return {
        user_id: event.user_id,
        role: event.role,
        timestamp: timestamp.toISOString(),
        dayOfWeek: timestamp.toLocaleString('en-US', { weekday: 'short' }),
        hour: timestamp.getHours(),
      };
    });

    logger.debug("Mapped active user timestamps", { sample: mappedEvents.slice(0, 5) });

    return mappedEvents;
  } catch (error) {
    const message = `Error in getActiveUserTimestamps: ${error.message}`;
    logger.error(message);
    throw new Error(message);
  }
};

export const getBlockedStatusStats = async (excludeUserId) => {
  logger.info("Fetching blocked status stats", { excludeUserId });

  try {
    const primaryKey = 'user_id';

    const whereClause = {
      role: {
        [Op.in]: ['visitor', 'curator'],
      },
    };

    if (excludeUserId) {
      whereClause[primaryKey] = { [Op.ne]: excludeUserId };
    }

    const statusCounts = await User.findAll({
      attributes: [
        'role',
        'is_blocked',
        [Sequelize.fn('COUNT', Sequelize.col(primaryKey)), 'count'],
      ],
      where: whereClause,
      group: ['role', 'is_blocked'],
      raw: true,
    });

    logger.info("Blocked status data retrieved", { entries: statusCounts.length });

    const result = {
      visitor: { active: 0, blocked: 0 },
      curator: { active: 0, blocked: 0 },
    };

    statusCounts.forEach(entry => {
      const role = entry.role;
      const status = entry.is_blocked ? 'blocked' : 'active';
      const count = parseInt(entry.count, 10);

      if (result[role]) {
        result[role][status] += count;
      }
    });

    logger.debug("Blocked status breakdown", result);

    return result;
  } catch (error) {
    const message = `Error in getBlockedStatusStats: ${error.message}`;
    logger.error(message);
    throw new Error(message);
  }
};

export const getTopFavoritedPaintingsByCurator = async (curatorId, limit = 5) => {
  logger.info("Fetching top favorited paintings by curator", { curatorId, limit });

  try {
    const paintings = await Painting.findAll({
      where: { user_id: curatorId },
      attributes: [
        'painting_id',
        'painting_title',
        [Sequelize.fn('COUNT', Sequelize.col('favoritedBy->Favorite.user_id')), 'favorite_count']
      ],
      include: [{
        model: User,
        as: 'favoritedBy',
        attributes: [],
        through: {
          attributes: []
        },
        required: false
      }],
      group: ['Painting.painting_id'],
      order: [[Sequelize.literal('favorite_count'), 'DESC']],
      limit,
      subQuery: false
    });

    const results = paintings.map(painting => ({
      painting_id: painting.painting_id,
      painting_title: painting.painting_title,
      favorite_count: parseInt(painting.get('favorite_count')) || 0
    }));

    logger.debug("Top favorited paintings result", {
      curatorId,
      results: results.slice(0, 3),
    });

    return results;
  } catch (error) {
    const message = `Error in getTopFavoritedPaintingsByCurator: ${error.message}`;
    logger.error(message);
    throw new Error(message);
  }
};

export const getCuratorActivityHeatmapData = async (curatorId) => {
  try {
    logger.info("Generating curator activity heatmap", { curatorId });

    const [exhibitions, artists, paintings] = await Promise.all([
      Exhibition.findAll({ where: { user_id: curatorId }, attributes: ['createdAt'] }),
      Artist.findAll({ where: { user_id: curatorId }, attributes: ['createdAt'] }),
      Painting.findAll({ where: { user_id: curatorId }, attributes: ['createdAt'] }),
    ]);

    const activityMap = {};

    const addToActivity = (items) => {
      items.forEach(item => {
        const dateStr = item.createdAt.toISOString().split('T')[0];
        activityMap[dateStr] = (activityMap[dateStr] || 0) + 1;
      });
    };

    addToActivity(exhibitions);
    addToActivity(artists);
    addToActivity(paintings);

    logger.debug("Curator heatmap data generated", {
      curatorId,
      daysActive: Object.keys(activityMap).length
    });

    return activityMap;
  } catch (error) {
    logger.error("Error generating curator activity heatmap", { curatorId, error });
    throw error;
  }
};
