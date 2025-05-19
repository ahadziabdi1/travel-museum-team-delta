import React, { useEffect, useState } from "react";
import { Bar } from "react-chartjs-2";
import {
  Chart as ChartJS,
  BarElement,
  CategoryScale,
  LinearScale,
  Tooltip,
  Legend,
} from "chart.js";
import { getCuratorStats } from "@api/StatisticsApi";

ChartJS.register(BarElement, CategoryScale, LinearScale, Tooltip, Legend);

const CuratorStatsBarChart = ({ curatorId, onDataReady }) => {
  const [chartData, setChartData] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      const res = await getCuratorStats();
      const curator = res?.data?.find((c) => c.user_id === Number(curatorId));

      if (!curator) {
        setChartData([]);
        onDataReady?.([]);
        return;
      }

      const counts = [
        { name: "Paintings", value: curator.paintings_count },
        { name: "Exhibitions", value: curator.exhibitions_count },
        { name: "Artists", value: curator.artists_count },
      ];

      counts.sort((a, b) => b.value - a.value);
      setChartData(counts);
      onDataReady?.(counts);
    };

    fetchData();
  }, [curatorId]);


  if (!chartData) return <div>Loading...</div>;
  if (chartData.length === 0) return <div>No data found for this curator.</div>;

  const barData = {
    labels: chartData.map((item) => item.name),
    datasets: [
      {
        label: "Workflow Metrics",
        data: chartData.map((item) => item.value),
        backgroundColor: "#E4C59E",
      },
    ],
  };

  const options = {
    responsive: true,
    plugins: {
      legend: { display: true, position: "bottom" },
    },
    scales: {
      y: {
        beginAtZero: true,
        ticks: { stepSize: 1 },
      },
    },
  };

  return (
    <div className="container my-4">
      <Bar data={barData} options={options} />
    </div>
  );
};

export default CuratorStatsBarChart;
