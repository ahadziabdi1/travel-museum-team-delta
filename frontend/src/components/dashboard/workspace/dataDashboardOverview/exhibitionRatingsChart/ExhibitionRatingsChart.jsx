import React, { useEffect, useState } from 'react';
import { Bar } from 'react-chartjs-2';
import { Chart, BarElement, CategoryScale, LinearScale, Tooltip, Legend } from 'chart.js';
import { getAllExhibitions, getReviewSummaryByExhibition } from '@/api/StatisticsApi';

Chart.register(BarElement, CategoryScale, LinearScale, Tooltip, Legend);

const ExhibitionRatingsChart = ({ filter }) => {
    const [exhibitionIds, setExhibitionIds] = useState([]);
    const [data, setData] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchExhibitions = async () => {
            try {
                const json = await getAllExhibitions();
                const exhibitionsArray = json.exhibitions;
                if (!Array.isArray(exhibitionsArray)) {
                    throw new Error('Invalid exhibitions response: exhibitions key is not an array');
                }
                setExhibitionIds(exhibitionsArray.map(e => ({ id: e.exhibition_id, name: e.exhibition_name })));

            } catch (err) {
                setError(err.message || 'Error fetching exhibitions');
                setLoading(false);
            }
        };

        fetchExhibitions();
    }, []);


    useEffect(() => {
        if (exhibitionIds.length === 0) {
            setLoading(false);
            return;
        }

        const fetchAllSummaries = async () => {
            setLoading(true);
            setError(null);
            try {
                const summaries = await Promise.all(
                    exhibitionIds.map(e =>
                        getReviewSummaryByExhibition(e.id).then(summary => ({
                            id: e.id,
                            name: e.name,
                            ...summary,
                        }))
                    )
                );
                setData(summaries);
            } catch (err) {
                setError(err.message || 'Error fetching review summaries');
            } finally {
                setLoading(false);
            }
        };

        fetchAllSummaries();
    }, [exhibitionIds]);


    const topData = [...data].sort((a, b) => b[filter] - a[filter]).slice(0, 8);

    const chartData = {
        labels: topData.map(d => d.name),
        datasets: [
            {
                label: filter === 'averageRating' ? 'Average Rating' : 'Total Reviews',
                data: topData.map(d => d[filter]),
                backgroundColor: '#AF8260',
            },
        ],
    };

    const options = {
        scales: {
            y: {
                beginAtZero: true,
                max: filter === 'averageRating' ? 5 : undefined,
                ticks: {
                    stepSize: filter === 'averageRating' ? 1 : undefined,
                },
            },
        },
        responsive: true,
        plugins: {
            legend: { display: true, position: 'bottom' },
            tooltip: { enabled: true },
        },
    };

    if (loading) return <div className="text-center my-5">Loading data...</div>;
    if (error) return <div className="alert alert-danger my-5">{error}</div>;

    return (
        <div className="container my-4">
            <Bar data={chartData} options={options} />
        </div>
    );
};

export default ExhibitionRatingsChart;
