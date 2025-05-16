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
import { getCuratorStats } from "@/api/StatisticsApi";

ChartJS.register(BarElement, CategoryScale, LinearScale, Tooltip, Legend);

const metricMap = {
    paintings: {
        key: "paintings_count",
        label: "Paintings",
    },
    exhibitions: {
        key: "exhibitions_count",
        label: "Exhibitions",
    },
    artists: {
        key: "artists_count",
        label: "Artists",
    },
};

export default function CuratorStatsBarChart({ filter }) {
    const [curatorStats, setCuratorStats] = useState([]);
    const [chartData, setChartData] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchStats = async () => {
            try {
                const res = await getCuratorStats();
                if (!res.success || !Array.isArray(res.data)) {
                    throw new Error("Invalid curator stats response");
                }
                setCuratorStats(res.data);
            } catch (err) {
                setError(err.message || "Failed to fetch curator stats");
            } finally {
                setLoading(false);
            }
        };

        fetchStats();
    }, []);

    useEffect(() => {
        if (!curatorStats || curatorStats.length === 0 || !filter || !metricMap[filter]) return;

        const { key, label } = metricMap[filter];

        const topCurators = [...curatorStats]
            .sort((a, b) => (b[key] || 0) - (a[key] || 0))
            .slice(0, 5);

        const labels = topCurators.map((item) => item.name);
        const values = topCurators.map((item) => item[key]);

        setChartData({
            labels,
            datasets: [
                {
                    label,
                    data: values,
                    backgroundColor: "#E4C59E",
                },
            ],
        });
    }, [curatorStats, filter]);

    const options = {
        responsive: true,
        plugins: {
            legend: {
                display: true,
                position: "bottom",
            },
        },
        scales: {
            y: {
                beginAtZero: true,
                ticks: {
                    stepSize: 1,
                },
            },
        },
    };

    if (loading) return <div className="text-center my-5">Loading curator stats...</div>;
    if (error) return <div className="alert alert-danger my-5">{error}</div>;
    if (!chartData) return <div className="text-center my-5">No chart data available</div>;

    return (
        <div className="container my-4">
            <Bar data={chartData} options={options} />
        </div>
    );
}
