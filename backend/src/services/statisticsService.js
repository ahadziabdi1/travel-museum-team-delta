import { User, Exhibition, Painting, Museum, Review } from "../models/index.js";

export const getStatisticsData = async (user) => {
    console.log("Fetching statistics for user:", user?.id, user?.role);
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
    const [totalUsers, totalExhibitions, totalPaintings, totalMuseums] = await Promise.all([
      User.count(),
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
      Painting.count({ where: { user_id: user.id } }), // ✅ this was created_by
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
