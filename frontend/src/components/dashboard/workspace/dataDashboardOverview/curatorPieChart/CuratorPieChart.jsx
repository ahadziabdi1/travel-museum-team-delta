import React, { useEffect, useState } from "react";
import { PieChart, Pie, Tooltip, ResponsiveContainer, Cell } from "recharts";
import { getCuratorExhibitionStats } from "@api/StatisticsApi";

const COLORS = ['#E4C59E', '#803D3B', '#322C2B', '#AF8260', '#8E7E7B'];

const CuratorPieChart = ({ curatorId, onDataReady }) => {
    const [data, setData] = useState([]);

    useEffect(() => {
        const fetchStats = async () => {
            try {
                const stats = await getCuratorExhibitionStats(curatorId);
                const { published, unpublished, past, ongoing, upcoming } = stats;

                const formatted = [
                    { name: "Published", value: published },
                    { name: "Unpublished", value: unpublished },
                    { name: "Past", value: past },
                    { name: "Ongoing", value: ongoing },
                    { name: "Upcoming", value: upcoming },
                ];

                setData(formatted);
                if (onDataReady) onDataReady(formatted);
            } catch (error) {
                console.error("Failed to fetch curator stats:", error);
            }
        };

        if (curatorId) {
            fetchStats();
        }
    }, [curatorId, onDataReady]);

    return (
        <ResponsiveContainer width="100%" height={300}>
            <PieChart>
                <Pie
                    data={data}
                    dataKey="value"
                    nameKey="name"
                    cx="50%"
                    cy="50%"
                    outerRadius={100}
                    fill="#8884d8"
                    label={({ name }) => `${name}`}
                >
                    {data.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                </Pie>
                <Tooltip />
            </PieChart>
        </ResponsiveContainer>
    );
};

export default CuratorPieChart;
