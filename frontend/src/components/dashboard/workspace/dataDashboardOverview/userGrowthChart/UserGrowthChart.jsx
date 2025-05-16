import React, { useEffect, useState } from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";
import { getUserMonthlyChart } from "@api/StatisticsApi";

const UserGrowthChart = ({ selectedMetric }) => {

  const [chartData, setChartData] = useState([]);

  useEffect(() => {
    const fetchChartData = async () => {
      try {
        const data = await getUserMonthlyChart();
        setChartData(data);
      } catch (err) {
        console.error("Chart fetch failed", err);
      }
    };

    fetchChartData();
  }, []);

  const metricColors = {
    total: "#0F0F0F",
    curator: "#0F0F0F",
    visitor: "#0F0F0F",
  };

  const metricLabels = {
    total: "Total Users",
    curator: "Curators",
    visitor: "Users",
  };

  return (
    <div>
      <ResponsiveContainer width="100%" height={300}>
        <LineChart
          data={chartData}
          margin={{ top: 40, right: 30, left: 0, bottom: 30 }}
        >
          <CartesianGrid stroke="#e0e0e0" strokeDasharray="3 3" vertical={false} />
          <XAxis dataKey="month" stroke="#0F0F0F" />
          <YAxis allowDecimals={false} stroke="#0F0F0F" />
          <Tooltip />
          <Legend verticalAlign="bottom" height={36} />

          <Line
            type="monotone"
            dataKey={selectedMetric}
            name={metricLabels[selectedMetric]}
            stroke={metricColors[selectedMetric]}
            strokeWidth={3}
            dot={{ r: 5 }}
            activeDot={{ r: 7 }}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
};

export default UserGrowthChart;
