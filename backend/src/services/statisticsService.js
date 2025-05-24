import { User, Exhibition, Painting, Museum, Review, Artist, Favorite } from "../models/index.js";
import { subDays } from "date-fns";
import { Sequelize, Op } from "sequelize";

const countUsersByRole = async (excludeUserId) => {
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

  return { total, byRole };
};

export const getStatisticsData = async (user) => {
  if (!user || !user.role) {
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

    return {
      users: 0,
      exhibitions: curatorExhibitions.length,
      paintings: curatorPaintings,
      museums: 0,
      reviews: reviewCount,
    };
  }

  return {
    users: 0,
    exhibitions: 0,
    paintings: 0,
    museums: 0,
    reviews: 0,
  };
};

export async function getCuratorsStats() {
  const curators = await User.findAll({ where: { role: 'curator' } });

  const statsPromises = curators.map(async (curator) => {
    const paintingsCount = await Painting.count({ where: { user_id: curator.user_id } });
    const exhibitionsCount = await Exhibition.count({ where: { user_id: curator.user_id, is_published: true } });
    const artistsCount = await Artist.count({ where: { user_id: curator.user_id } });

    return {
      user_id: curator.user_id,
      name: curator.name,
      paintings_count: paintingsCount,
      exhibitions_count: exhibitionsCount,
      artists_count: artistsCount
    };
  });

  return Promise.all(statsPromises);
}

export const getActiveUserTimestamps = async (excludeUserId) => {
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

  return events.map(event => {
    const timestamp = new Date(event.updatedAt);
    return {
      user_id: event.user_id,
      role: event.role,
      timestamp: timestamp.toISOString(),
      dayOfWeek: timestamp.toLocaleString('en-US', { weekday: 'short' }),
      hour: timestamp.getHours(),
    };
  });
};

export const getBlockedStatusStats = async (excludeUserId) => {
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

  return result;
};

export const getTopFavoritedPaintingsByCurator = async (curatorId, limit = 5) => {
  const paintings = await Painting.findAll({
    where: { user_id: curatorId }, // Paintings created by this curator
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

  return paintings.map(painting => ({
    painting_id: painting.painting_id,
    painting_title: painting.painting_title,
    favorite_count: parseInt(painting.get('favorite_count')) || 0
  }));
};

