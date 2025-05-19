import React, { useEffect, useState } from 'react';
import CalendarHeatmap from 'react-calendar-heatmap';
import 'react-calendar-heatmap/dist/styles.css';
import { subDays } from 'date-fns';
import { getCuratorActivityHeatmap } from "@api/StatisticsApi";
import { Tooltip as ReactTooltip } from 'react-tooltip';

const CuratorActivityHeatmap = ({ curatorId, onDataReady }) => {
    const [heatmapData, setHeatmapData] = useState([]);

    useEffect(() => {
        const fetchHeatmap = async () => {
            try {
                const data = await getCuratorActivityHeatmap(curatorId);
                const formattedData = Object.entries(data).map(([date, count]) => ({
                    date,
                    count,
                }));
                setHeatmapData(formattedData);
                if (onDataReady) onDataReady(formattedData);
            } catch (error) {
                console.error("Failed to load curator activity heatmap:", error);
            }
        };

        fetchHeatmap();
    }, [curatorId]);

    const today = new Date();
    const startDate = subDays(today, 180); // Last 6 months

    return (
        <div className=" container my-4 bg-white dark:bg-gray-900 rounded-xl shadow-md heatmapSmall">
            <CalendarHeatmap
                startDate={startDate}
                endDate={today}
                values={heatmapData}
                className="react-calendar-heatmap-small"
                classForValue={(value) => {
                    if (!value || value.count === 0) return 'color-empty';
                    if (value.count < 6) return 'color-scale-1';
                    if (value.count < 12) return 'color-scale-2';
                    if (value.count < 18) return 'color-scale-3';
                    return 'color-scale-4';
                }}
                tooltipDataAttrs={(value) =>
                    value.date ? {
                        'data-tooltip-id': 'curator-activity-tooltip',
                        'data-tooltip-content': `${value.date}: ${value.count} activities`
                    } : {}
                }
                showWeekdayLabels={false}
            />

            <ReactTooltip id="curator-activity-tooltip" />
            <div className="d-flex justify-content-end">
                <div className="d-flex align-items-center mt-3 gap-2">
                    <div className='dark-text'>Less</div>
                    <div className="rounded color-empty legend-square"></div>
                    <div className="rounded color-scale-1 legend-square"></div>
                    <div className="rounded color-scale-2 legend-square"></div>
                    <div className="rounded color-scale-3 legend-square"></div>
                    <div className="rounded color-scale-4 legend-square"></div>
                    <div className='dark-text'>More</div>
                </div>
            </div>
        </div>
    );
};

export default CuratorActivityHeatmap;
