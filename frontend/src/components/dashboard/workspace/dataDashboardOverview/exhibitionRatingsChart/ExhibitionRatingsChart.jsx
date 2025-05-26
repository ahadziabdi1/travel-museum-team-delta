import React from "react";
import { Bar } from "react-chartjs-2";
import {
    Chart,
    BarElement,
    CategoryScale,
    LinearScale,
    Tooltip,
    Legend,
} from "chart.js";

Chart.register(BarElement, CategoryScale, LinearScale, Tooltip, Legend);

const ExhibitionRatingsChart = ({ chartData, filter }) => {
    if (!chartData || chartData.length === 0) {
        return <div className="text-center my-4">No data available</div>;
    }

    const chartConfig = {
        labels: chartData.map((d) => d.name),
        datasets: [
            {
                label: filter === "averageRating" ? "Average Rating" : "Total Reviews",
                data: chartData.map((d) => d[filter]),
                backgroundColor: "#AF8260",
            },
        ],
    };

    const options = {
        scales: {
            y: {
                beginAtZero: true,
                max: filter === "averageRating" ? 5 : undefined,
                ticks: { stepSize: filter === "averageRating" ? 1 : undefined },
            },
        },
        responsive: true,
        plugins: {
            legend: { display: true, position: "bottom" },
            tooltip: { enabled: true },
        },
    };

    return (
        <div className="container my-4">
            <Bar data={chartConfig} options={options} />
        </div>
    );
};

export default ExhibitionRatingsChart;
