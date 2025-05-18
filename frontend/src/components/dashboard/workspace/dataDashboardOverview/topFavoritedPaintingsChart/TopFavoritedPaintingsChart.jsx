import React from "react";
import {
    BarChart, Bar, XAxis, YAxis, Tooltip,
    ResponsiveContainer, Cell
} from "recharts";

const TopFavoritedPaintingsChart = ({ chartData = [] }) => {
    if (!chartData.length) {
        return <div className="text-center my-4">No data available</div>;
    }

    return (
        <div>
            <ResponsiveContainer width="100%" height={350}>
                <BarChart
                    layout="vertical"
                    data={chartData}
                    margin={{ top: 30, right: 30, left: 50, bottom: 20 }}
                >
                    <XAxis type="number" allowDecimals={false} />
                    <YAxis type="category" dataKey="title" width={150} />
                    <Tooltip formatter={(value) => [value, "Favorites"]} />
                    <Bar dataKey="count">
                        {chartData.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={entry.fill} />
                        ))}
                    </Bar>
                </BarChart>
            </ResponsiveContainer>
        </div>
    );
};

export default TopFavoritedPaintingsChart;
