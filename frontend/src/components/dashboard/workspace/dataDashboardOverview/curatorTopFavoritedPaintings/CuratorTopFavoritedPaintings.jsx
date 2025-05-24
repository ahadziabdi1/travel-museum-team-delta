import React, { useEffect, useState } from "react";
import {
    BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell
} from "recharts";
import { Spinner } from "react-bootstrap";
import { getCuratorMostFavoritedPaintings } from "@api/StatisticsApi";

const COLORS = ['#E4C59E', '#803D3B', '#322C2B', '#AF8260', '#8E7E7B'];

const TopFavoritedPaintingsChart = ({ curatorId, onDataReady = () => { } }) => {
    const [data, setData] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const res = await getCuratorMostFavoritedPaintings(curatorId);

                if (res.success && Array.isArray(res.data)) {
                    const sortedData = res.data
                        .map(item => ({
                            title: item.painting_title,
                            count: item.favorite_count,
                            id: item.painting_id
                        }))
                        .sort((a, b) => b.count - a.count);

                    setData(sortedData);
                    onDataReady(res.data); 
                } else {
                    setData([]);
                }
            } catch (error) {
                console.error("Failed to fetch curator favorites:", error);
                setData([]);
            } finally {
                setLoading(false);
            }
        };

        fetchData();
    }, [curatorId, onDataReady]);

    if (loading) {
        return <div className="text-center my-4"><Spinner animation="border" variant="primary" /></div>;
    }

    if (!data.length) {
        return <div className="text-center my-4">No data available</div>;
    }

    return (
        <div>
            <ResponsiveContainer width="100%" height={300}>
                <BarChart
                    layout="vertical"
                    data={data}
                    margin={{ top: 30, right: 30, left: 50, bottom: 20 }}                >
                    <XAxis
                        type="number"
                        allowDecimals={false}
                    />
                    <YAxis
                        type="category"
                        dataKey="title"
                        width={150}
                    />
                    <Tooltip
                        formatter={(value) => [`${value} favorites`, '']}
                        labelFormatter={(label) => `Painting: ${label}`}
                    />
                    <Bar
                        name="Favorite Count"
                        dataKey="count"
                        label={{ position: 'right' }}
                    >
                        {data.map((entry, index) => (
                            <Cell
                                key={`cell-${index}`}
                                fill={COLORS[index % COLORS.length]}
                            />
                        ))}
                    </Bar>
                </BarChart>
            </ResponsiveContainer>
        </div>

    );
};

export default TopFavoritedPaintingsChart;
