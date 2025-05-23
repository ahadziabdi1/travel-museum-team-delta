import React, { useEffect, useState } from 'react';
import CalendarHeatmap from 'react-calendar-heatmap';
import 'react-calendar-heatmap/dist/styles.css';
import { subDays, format } from 'date-fns';
import { getUserActivityHeatmap } from "@api/StatisticsApi";
import { Tooltip as ReactTooltip } from 'react-tooltip';

const UserHeatmap = ({ onDataLoaded }) => {
    const [heatmapData, setHeatmapData] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchHeatmap = async () => {
            try {
                setLoading(true);
                const rawData = await getUserActivityHeatmap();

                const countsByDate = rawData.reduce((acc, item) => {
                    const dateKey = format(new Date(item.timestamp), 'yyyy-MM-dd');
                    acc[dateKey] = (acc[dateKey] || 0) + 1;
                    return acc;
                }, {});

                const formattedData = Object.entries(countsByDate).map(([date, count]) => ({
                    date,
                    count
                }));

                setHeatmapData(formattedData);
                if (onDataLoaded) onDataLoaded(formattedData);  
            } catch (error) {
                console.error("Failed to load heatmap data:", error);
            } finally {
                setLoading(false);
            }
        };
        fetchHeatmap();
    }, [onDataLoaded]);

    const today = new Date();
    const startDate = subDays(today, 30); 

    if (loading) return <div className="p-4 text-center">Loading activity data...</div>;

    return (
        <div className="container my-4 bg-white dark:bg-gray-900 rounded-xl shadow-md heatmap-container">
            <CalendarHeatmap
                startDate={startDate}
                endDate={today}
                values={heatmapData}
                classForValue={(value) => {
                    if (!value || value.count === 0) return 'color-empty';
                    if (value.count < 6) return 'color-scale-1';
                    if (value.count < 12) return 'color-scale-2';
                    if (value.count < 18) return 'color-scale-3';
                    return 'color-scale-4';
                }}
                tooltipDataAttrs={(value) => ({
                    'data-tooltip-id': 'user-activity-tooltip',
                    'data-tooltip-content': value ? `${value.date}: ${value.count} activities` : 'No activity'
                })}
                showMonthLabels={false}
                showWeekdayLabels={true}
                gutterSize={1}
            />

            <ReactTooltip id="user-activity-tooltip" />

            <div className="d-flex justify-content-end">
                <div className="d-flex align-items-center gap-2">
                    <div className='dark-text'>Less</div>
                    <div className="rounded color-empty legend-square"></div>
                    <div className="rounded color-scale-1 legend-square"></div>
                    <div className="rounded color-scale-2 legend-square"></div>
                    <div className="rounded color-scale-3 legend-square"></div>
                    <div className="rounded color-scale-4 legend-square"></div>
                    <div className='dark-text'>More</div>
                </div>
            </div>

            <div className="text-end text-muted small mt-2">Last 30 days</div>
        </div>
    );
};

export default UserHeatmap;