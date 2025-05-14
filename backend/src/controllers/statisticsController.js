import * as statisticsService from "../services/statisticsService.js";
import { getUserMonthlyStats } from "../services/statisticsService.js";
import { startOfMonth, endOfMonth, subMonths } from "date-fns";
import User from "../models/users.model.js";
import { Op } from "sequelize";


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


export const getUserMonthlyChart = async (req, res) => {
  try {
    const today = new Date();
    const result = [];

    // Last 6 months
    for (let i = 5; i >= 0; i--) {
      const start = startOfMonth(subMonths(today, i));
      const end = endOfMonth(subMonths(today, i));

      const count = await User.count({
        where: {
          createdAt: {
            [Op.between]: [start, end],
          },
        },
      });

      result.push({
        month: start.toLocaleString("default", { month: "short", year: "2-digit" }), // e.g. "May '24"
        count,
      });
    }

    res.status(200).json(result);
  } catch (error) {
    console.error("Chart data error:", error.message);
    res.status(500).json({ error: "Failed to load chart data" });
  }
};


