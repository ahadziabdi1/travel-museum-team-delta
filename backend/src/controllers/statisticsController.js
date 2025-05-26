import * as statisticsService from "../services/statisticsService.js";
import User from "../models/users.model.js";
import { Sequelize, Op } from "sequelize";
import { subMonths } from "date-fns";

export const getStatistics = async (req, res) => {
  try {
    const user = req.user;

    const data = await statisticsService.getStatisticsData(user);

    res.status(200).json(data);
  } catch (error) {
    res.status(500).json({ error: "Failed to load statistics" });
  }
};

export const getUserMonthlyChart = async (req, res) => {
  try {
    const today = new Date();
    const excludeUserId = req.user?.user_id || req.user?.id;

    const last6Months = [];
    for (let i = 5; i >= 0; i--) {
      const date = subMonths(today, i);
      const key = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`;
      last6Months.push({
        month: key,
        visitor: 0,
        curator: 0,
        total: 0,
      });
    }

    const sixMonthsAgo = subMonths(today, 5);

    const whereClause = {
      createdAt: { [Op.gte]: sixMonthsAgo },
      role: { [Op.in]: ["visitor", "curator"] },
    };

    if (excludeUserId) {
      whereClause.user_id = { [Op.ne]: excludeUserId };
    }

    const userCounts = await User.findAll({
      attributes: [
        [Sequelize.fn("DATE_TRUNC", "month", Sequelize.col("createdAt")), "month"],
        "role",
        [Sequelize.fn("COUNT", Sequelize.col("user_id")), "count"],
      ],
      where: whereClause,
      group: [
        Sequelize.fn("DATE_TRUNC", "month", Sequelize.col("createdAt")),
        "role",
      ],
      raw: true,
    });

    userCounts.forEach(entry => {
      if (!entry.month || !entry.role) return;

      const monthDate = new Date(entry.month);
      const key = `${monthDate.getFullYear()}-${String(monthDate.getMonth() + 1).padStart(2, '0')}`;
      const match = last6Months.find(m => m.month === key);
      const count = parseInt(entry.count) || 0;

      if (match) {
        if (entry.role === 'visitor') {
          match.visitor = count;
        } else if (entry.role === 'curator') {
          match.curator = count;
        }
        match.total += count;
      }
    });

    const result = last6Months.map(entry => {
      const [year, month] = entry.month.split('-');
      const date = new Date(year, month - 1);
      return {
        month: date.toLocaleString("default", {
          month: "short",
          year: "2-digit",
        }),
        visitor: entry.visitor,
        curator: entry.curator,
        total: entry.total,
      };
    });

    res.status(200).json(result);
  } catch (error) {
    res.status(500).json({ error: "Failed to load chart data" });
  }
};

export async function getCuratorsStats(req, res) {
  try {
    const data = await statisticsService.getCuratorsStats();
    res.json({ success: true, data });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
}

export const getActiveUserTimestamps = async (req, res) => {
  try {
    const excludeUserId = req.user?.user_id || req.user?.id;
    const data = await statisticsService.getActiveUserTimestamps(excludeUserId);
    res.status(200).json(data);
  } catch (err) {
    res.status(500).json({ error: "Failed to load user activity timestamps" });
  }
};

export const getUserBlockStats = async (req, res) => {
  try {
    const excludeUserId = req.user?.user_id || req.user?.id;

    const data = await statisticsService.getBlockedStatusStats(excludeUserId);

    res.status(200).json({ success: true, data });
  } catch (err) {
    res.status(500).json({ success: false, message: "Failed to load blocked status statistics" });
  }
};

export const getCuratorPaintingsFavoriteStats = async (req, res) => {
  try {
    const { curatorId } = req.params;
    const data = await statisticsService.getTopFavoritedPaintingsByCurator(curatorId);
    res.json({ success: true, data });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const getCuratorActivityHeatmap = async (req, res) => {
  try {
    const curatorId = parseInt(req.params.id, 10);
    const data = await statisticsService.getCuratorActivityHeatmapData(curatorId);
    res.json(data);
  } catch (error) {
    res.status(500).json({ error: 'Server error' });
  }
};