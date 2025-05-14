import { User, Exhibition, Painting, Museum, Review } from "../models/index.js";
import { Sequelize } from "sequelize";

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

  // if (user.role === "admin") {
  //   const [totalUsers, totalExhibitions, totalPaintings, totalMuseums] = await Promise.all([
  //     User.count(),
  //     Exhibition.count(),
  //     Painting.count(),
  //     Museum.count(),
  //   ]);

  //   return {
  //     users: totalUsers,
  //     exhibitions: totalExhibitions,
  //     paintings: totalPaintings,
  //     museums: totalMuseums,
  //     reviews: 0,
  //   };
  // }

  if (user.role === "admin") {
    const [totalUsers, totalExhibitions, totalPaintings, totalMuseums] = await Promise.all([
      User.count({
        where: {
          role: {
            [Sequelize.Op.notIn]: ['admin'],
          },
        },
      }),
      Exhibition.count(),
      Painting.count(),
      Museum.count(),
    ]);
  
    return {
      users: totalUsers,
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

export const getUserMonthlyStats = async () => {
  const userCounts = await User.findAll({
    attributes: [
      [Sequelize.fn("DATE_TRUNC", "month", Sequelize.col("createdAt")), "month"],
      [Sequelize.fn("COUNT", Sequelize.col("id")), "count"],
    ],
    group: [Sequelize.fn("DATE_TRUNC", "month", Sequelize.col("createdAt"))],
    order: [[Sequelize.fn("DATE_TRUNC", "month", Sequelize.col("createdAt")), "ASC"]],
    raw: true,
  });

  return userCounts.map(entry => ({
    month: entry.month.toISOString().slice(0, 7), 
    count: parseInt(entry.count),
  }));
};
