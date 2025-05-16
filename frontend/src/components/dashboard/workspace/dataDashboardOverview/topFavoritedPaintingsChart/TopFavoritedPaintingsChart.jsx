import React, { useEffect, useState } from "react";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from "recharts";
import { getMostFavoritedPaintings } from "@/api/StatisticsApi";

const COLORS = ["#322C2B", "#AF8260", "#E4C59E", "#D8B48C", "#803D3B"];

const TopFavoritedPaintingsChart = () => {
    const [data, setData] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const dataFromAPI = await getMostFavoritedPaintings();
                const paintings = dataFromAPI.data || dataFromAPI;

                const formatted = paintings
                    .map((item, index) => ({
                        title: item.title,
                        count: item.count,
                        img: item.image || '',
                        fill: COLORS[index % COLORS.length],
                    }))
                    .sort((a, b) => b.count - a.count)
                    .slice(0, 5);

                setData(formatted);
            } catch (err) {
                console.error("Failed to fetch favorite paintings", err);
            } finally {
                setLoading(false);
            }
        };
        fetchData();
    }, []);


    if (loading) return <div className="text-center my-4">Loading chart...</div>;

    return (
        <div>
            <ResponsiveContainer width="100%" height={350}>
                <BarChart
                    layout="vertical"
                    data={data}
                    margin={{ top: 30, right: 30, left: 50, bottom: 20 }}
                >
                    <XAxis type="number" allowDecimals={false} />
                    <YAxis type="category" dataKey="title" width={150} />
                    <Tooltip formatter={(value) => [value, "Favorites"]} />
                    <Bar dataKey="count">
                        {data.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={entry.fill} />
                        ))}
                    </Bar>
                </BarChart>
            </ResponsiveContainer>
        </div>
    );
}

export default TopFavoritedPaintingsChart;