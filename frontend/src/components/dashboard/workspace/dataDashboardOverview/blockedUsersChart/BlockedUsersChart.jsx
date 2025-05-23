import React, { useEffect, useState } from 'react';
import { Bar } from 'react-chartjs-2';
import {
    Chart as ChartJS,
    BarElement,
    CategoryScale,
    LinearScale,
    Legend,
    Title,
    Tooltip,
} from 'chart.js';
import { ResponsiveContainer } from "recharts";
import { getBlockedUserStats } from '@api/StatisticsApi';

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

const BlockedUsersChart = ({ onDataLoaded }) => {
    const [chartData, setChartData] = useState(null);

    useEffect(() => {
        getBlockedUserStats()
            .then((data) => {
                const stats = data.data;

                const labels = ['Visitor', 'Curator'];
                const activeData = [stats.visitor.active, stats.curator.active];
                const blockedData = [stats.visitor.blocked, stats.curator.blocked];

                setChartData({
                    labels,
                    datasets: [
                        {
                            label: 'Active',
                            data: activeData,
                            backgroundColor: '#D8B48C',
                        },
                        {
                            label: 'Blocked',
                            data: blockedData,
                            backgroundColor: '#803D3B',
                        },
                    ],
                });
                if (onDataLoaded) onDataLoaded(stats);
            })
            .catch((err) => console.error('Error fetching stats:', err));
    }, []);

    const options = {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
            legend: { position: 'bottom' },
            title: { display: false },
        },
    };

    if (!chartData) return <div>Loading...</div>;

    return (
        <div>
            <ResponsiveContainer width="100%" height={305}>
                <Bar data={chartData} options={options} />
            </ResponsiveContainer>
        </div>
    );
};

export default BlockedUsersChart;
