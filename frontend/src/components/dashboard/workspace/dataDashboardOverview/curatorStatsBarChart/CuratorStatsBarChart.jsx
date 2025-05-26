import React from "react";
import { Bar } from "react-chartjs-2";
import {
    Chart as ChartJS,
    BarElement,
    CategoryScale,
    LinearScale,
    Tooltip,
    Legend,
} from "chart.js";

ChartJS.register(BarElement, CategoryScale, LinearScale, Tooltip, Legend);

const CuratorStatsBarChart = ({ chartData, filter }) => {
    if (!chartData || chartData.length === 0) {
        return <div className="text-center my-4">No curator data available</div>;
    }

    const metricMap = {
        paintings: { label: "Paintings" },
        exhibitions: { label: "Exhibitions" },
        artists: { label: "Artists" },
    };

    const label = metricMap[filter]?.label || "Value";

    const barData = {
        labels: chartData.map((item) => item.name),
        datasets: [
            {
                label,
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
