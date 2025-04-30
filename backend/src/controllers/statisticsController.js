import * as statisticsService from "../services/statisticsService.js";

export const getStatistics = async (req, res) => {
  try {
    const user = req.user; 

    const data = await statisticsService.getStatisticsData(user);

    res.status(200).json(data);
  } catch (error) {
    console.error("Statistics error:", error);
    res.status(500).json({ error: "Failed to load statistics" });
  }
};
