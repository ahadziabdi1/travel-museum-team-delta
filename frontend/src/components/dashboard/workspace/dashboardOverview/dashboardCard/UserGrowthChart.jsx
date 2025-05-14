import React, { useEffect, useState } from "react";
import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
} from "recharts";
import { getUserMonthlyChart } from "@/api/StatisticsApi";


const UserGrowthChart = () => {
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

  return (
    <div className="p-4 bg-white rounded shadow-sm mt-4">
      <h5 className="mb-3">User Growth Over Time</h5>
      <ResponsiveContainer width="100%" height={300}>
        <LineChart
          data={chartData}
          margin={{ top: 20, right: 30, left: 0, bottom: 5 }}
        >
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="month" stroke="#666" />
          <YAxis allowDecimals={false} stroke="#666" />
          <Tooltip />
          <Line
            type="monotone"
            dataKey="count"
            stroke="#4e79a7"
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
