import { User, Exhibition, Painting, Museum, Review } from "../models/index.js";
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

export const getUserMonthlyChart = async (req, res) => {
  try {
    const today = new Date();
    const excludeUserId = req.user?.user_id || req.user?.id;

    // Step 1: Build last 6 months array with default count 0
    const last6Months = [];
    for (let i = 5; i >= 0; i--) {
      const date = subMonths(today, i);
      const key = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`;
      last6Months.push({ month: key, count: 0 });
    }

    // Step 2: Query for grouped monthly counts - now including both "visitor" and "custos" roles
    const userCounts = await User.findAll({
      attributes: [
        [Sequelize.fn("DATE_TRUNC", "month", Sequelize.col("createdAt")), "month"],
        [Sequelize.fn("COUNT", Sequelize.col("user_id")), "count"],
      ],
      where: {
        user_id: { [Op.ne]: excludeUserId },
        role: { [Op.in]: ["visitor", "curator"] }, // Include both roles
        createdAt: {
          [Op.gte]: subMonths(today, 5),
        },
      },
      group: [Sequelize.fn("DATE_TRUNC", "month", Sequelize.col("createdAt"))],
      raw: true,
    });

    console.log("Database results:", userCounts); // Debug logging

    // Step 3: Merge counts into last6Months
    userCounts.forEach(entry => {
      const monthDate = new Date(entry.month);
      const key = `${monthDate.getFullYear()}-${String(monthDate.getMonth() + 1).padStart(2, '0')}`;
      const match = last6Months.find(m => m.month === key);
      if (match) {
        match.count = parseInt(entry.count);
      }
    });

    // Step 4: Format for frontend
    const result = last6Months.map(entry => {
      const [year, month] = entry.month.split('-');
      const date = new Date(year, month - 1);
      return {
        month: date.toLocaleString("default", {
          month: "short",
          year: "2-digit",
        }),
        count: entry.count,
      };
    });

    res.status(200).json(result);
  } catch (error) {
    console.error("Chart data error:", error.message);
    res.status(500).json({ error: "Failed to load chart data" });
  }
};
