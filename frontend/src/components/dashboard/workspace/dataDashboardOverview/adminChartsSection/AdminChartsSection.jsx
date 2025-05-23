import React, { useState, useEffect } from "react";
import { Row, Col, Card } from "react-bootstrap";
import DropdownFilter from "@/components/common/dropDownFilter/DropDownFilter";
import UserGrowthChart from "@/components/dashboard/workspace/dataDashboardOverview/userGrowthChart/UserGrowthChart";
import ExhibitionRatingsChart from "@/components/dashboard/workspace/dataDashboardOverview/exhibitionRatingsChart/ExhibitionRatingsChart";
import TopFavoritedPaintingsChart from "@/components/dashboard/workspace/dataDashboardOverview/topFavoritedPaintingsChart/TopFavoritedPaintingsChart";
import CuratorStatsBarChart from "@/components/dashboard/workspace/dataDashboardOverview/curatorStatsBarChart/CuratorStatsBarChart";
import { getUserMonthlyChart, getMostFavoritedPaintings, getAllExhibitions, getReviewSummaryByExhibition, getCuratorStats } from "@api/StatisticsApi";
import * as XLSX from "xlsx";
import { Button } from 'react-bootstrap';
import { BsDownload } from 'react-icons/bs';
import UserHeatmap from "@components/dashboard/workspace/dataDashboardOverview/userHeatmap/UserHeatmap";
import BlockedUsersChart from "@/components/dashboard/workspace/dataDashboardOverview/blockedUsersChart/BlockedUsersChart";

function exportTotalUserOverview(data, selectedMetric) {
    const exportData = data.map((row) => ({
        Month: row.month,
        [selectedMetric]: row[selectedMetric],
    }));

    const worksheet = XLSX.utils.json_to_sheet(exportData);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, "User Growth");

    XLSX.writeFile(workbook, "user-growth-chart.xlsx");
}

function exportFavoritedPaintingsToExcel(data) {
    const exportData = data.map((row) => ({
        Title: row.title,
        Favorites: row.count,
    }));

    const worksheet = XLSX.utils.json_to_sheet(exportData);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, "Top Favorited Paintings");

    XLSX.writeFile(workbook, "top-favorited-paintings.xlsx");
}

function exportExhibitionRatingsToExcel(data, filter) {
    const exportData = data.map((row) => ({
        Exhibition: row.name,
        [filter === "averageRating" ? "Average Rating" : "Total Reviews"]: row[filter],
    }));

    const worksheet = XLSX.utils.json_to_sheet(exportData);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, "Exhibition Ratings");

    XLSX.writeFile(workbook, "exhibition-ratings.xlsx");
}

function exportCuratorStatsToExcel(data, filter) {
    const labelMap = {
        paintings: "Paintings",
        exhibitions: "Exhibitions",
        artists: "Artists",
    };

    const exportData = data.map((row) => ({
        Curator: row.name,
        [labelMap[filter]]: row.value,
    }));

    const worksheet = XLSX.utils.json_to_sheet(exportData);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, "Curator Stats");

    XLSX.writeFile(workbook, "curator-stats.xlsx");
}

function exportActiveUsersToExcel(data) {
    if (!data || data.length === 0) return;

    const exportData = data.map(({ date, count }) => ({
        Date: date,
        "Active Users": count,
    }));

    const worksheet = XLSX.utils.json_to_sheet(exportData);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, "Active Users");

    XLSX.writeFile(workbook, "active-users.xlsx");
}

function exportBlockedUsersToExcel(data) {
    if (!data) return;

    const exportData = [
        {
            Role: 'Visitor',
            Active: data.visitor.active,
            Blocked: data.visitor.blocked,
        },
        {
            Role: 'Curator',
            Active: data.curator.active,
            Blocked: data.curator.blocked,
        },
    ];

    const worksheet = XLSX.utils.json_to_sheet(exportData);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, "Blocked Users");

    XLSX.writeFile(workbook, "blocked-users.xlsx");
}


const metricOptions = [
    { value: "total", label: "Total Users" },
    { value: "visitor", label: "Users" },
    { value: "curator", label: "Curators" },
];

const curatorFilterOptions = [
    { value: "paintings", label: "Paintings" },
    { value: "exhibitions", label: "Exhibitions" },
    { value: "artists", label: "Artists" },
];

export default function AdminChartsSection({ selectedMetric, onMetricChange, filter, onFilterChange }) {
    const [curatorFilter, setCuratorFilter] = useState("paintings");
    const [userGrowthData, setUserGrowthData] = useState([]);
    const [favoritePaintingsData, setFavoritePaintingsData] = useState([]);
    const [exhibitionRatingsData, setExhibitionRatingsData] = useState([]);
    const [curatorStatsData, setCuratorStatsData] = useState([]);
    const [userHeatmapData, setUserHeatmapData] = useState([]);
    const [blockedUserStatsData, setBlockedUserStatsData] = useState(null);

    useEffect(() => {
        getUserMonthlyChart()
            .then(setUserGrowthData)
            .catch((err) => console.error("Failed to fetch user growth data", err));

        getMostFavoritedPaintings()
            .then((res) => {
                const raw = res.data || res;
                const formatted = raw
                    .map((item, index) => ({
                        title: item.title,
                        count: item.count,
                        fill: ["#322C2B", "#AF8260", "#E4C59E", "#D8B48C", "#803D3B"][index % 5],
                    }))
                    .sort((a, b) => b.count - a.count)
                    .slice(0, 5);

                setFavoritePaintingsData(formatted);
            })
            .catch((err) => console.error("Failed to fetch favorited paintings", err));
    }, []);

    useEffect(() => {
        getUserMonthlyChart()
            .then(setUserGrowthData)
            .catch((err) => console.error("Failed to fetch user growth data", err));
    }, []);

    const capitalizeFirstLetter = (string) =>
        string.charAt(0).toUpperCase() + string.slice(1);

    useEffect(() => {
        const fetchExhibitionRatings = async () => {
            try {
                const res = await getAllExhibitions();
                const exhibitions = res.exhibitions || [];

                const summaries = await Promise.all(
                    exhibitions.map((e) =>
                        getReviewSummaryByExhibition(e.exhibition_id).then((summary) => ({
                            id: e.exhibition_id,
                            name: e.exhibition_name,
                            ...summary,
                        }))
                    )
                );

                const sorted = [...summaries]
                    .sort((a, b) => b[filter] - a[filter])
                    .slice(0, 8);

                setExhibitionRatingsData(sorted);
            } catch (err) {
                console.error("Failed to fetch exhibition ratings", err);
            }
        };

        fetchExhibitionRatings();
    }, [filter]);

    useEffect(() => {
        const fetchCuratorStats = async () => {
            try {
                const res = await getCuratorStats();
                const raw = res.data || [];

                const metricKeyMap = {
                    paintings: "paintings_count",
                    exhibitions: "exhibitions_count",
                    artists: "artists_count",
                };

                const key = metricKeyMap[curatorFilter];

                const top = [...raw]
                    .sort((a, b) => (b[key] || 0) - (a[key] || 0))
                    .slice(0, 5)
                    .map((item) => ({
                        name: item.name,
                        value: item[key],
                    }));

                setCuratorStatsData(top);
            } catch (err) {
                console.error("Failed to fetch curator stats", err);
            }
        };

        fetchCuratorStats();
    }, [curatorFilter]);

    return (
        <>
            <Row>
                <Col md={4}>
                    <div className="p-3 border rounded bg-white shadow-sm" id="user-growth-chart-wrapper">
                        <div className="d-flex justify-content-between align-items-center mx-4 mb-4">
                            <Card.Title className="mb-0 dark-text">Active Users (Last 30 Days)</Card.Title>
                            <div className="d-flex align-items-center gap-2">
                                <Button
                                    variant="secondary"
                                    className="download-btn display-flex align-items-center justify-content-center"
                                    size="lg"
                                    onClick={() => exportActiveUsersToExcel(userHeatmapData)}
                                    disabled={userHeatmapData.length === 0}
                                >
                                    <BsDownload className="download-icon" />
                                </Button>
                            </div>
                        </div>
                        <UserHeatmap onDataLoaded={setUserHeatmapData} />
                    </div>
                </Col>

                <Col md={8}>
                    <div className="p-3 border rounded bg-white shadow-sm" id="user-growth-chart-wrapper">
                        <div className="d-flex justify-content-between align-items-center mx-4 mb-4">
                            <Card.Title className="mb-0 dark-text">Total User Overview</Card.Title>
                            <div className="d-flex align-items-center gap-2">
                                <DropdownFilter
                                    label="Select Metric"
                                    value={selectedMetric}
                                    options={metricOptions}
                                    onChange={onMetricChange}
                                />
                                <Button
                                    variant="secondary"
                                    className="download-btn display-flex align-items-center justify-content-center"
                                    size="lg"
                                    onClick={() => exportTotalUserOverview(userGrowthData, selectedMetric)}
                                >
                                    <BsDownload className="download-icon" />
                                </Button>
                            </div>
                        </div>
                        <UserGrowthChart selectedMetric={selectedMetric} chartData={userGrowthData} />
                    </div>
                </Col>
            </Row>

            <Row className="mt-4">
                <Col md={6}>
                    <div className="p-3 border rounded bg-white shadow-sm" id="user-growth-chart-wrapper">
                        <div className="d-flex justify-content-between align-items-center mx-4 mb-4">
                            <Card.Title className="mb-0 dark-text">User Block Status by Role</Card.Title>
                            <div className="d-flex align-items-center gap-2">
                                <Button
                                    variant="secondary"
                                    className="download-btn display-flex align-items-center justify-content-center"
                                    size="lg"
                                    onClick={() => exportBlockedUsersToExcel(blockedUserStatsData)}
                                    disabled={!blockedUserStatsData}
                                >
                                    <BsDownload className="download-icon" />
                                </Button>
                            </div>
                        </div>
                        <BlockedUsersChart onDataLoaded={setBlockedUserStatsData} />
                    </div>
                </Col>

                <Col md={6}>
                    <div className="p-3 border rounded bg-white shadow-sm">
                        <div className="d-flex justify-content-between align-items-center mx-4 mb-4">
                            <Card.Title className="mb-0 dark-text">
                                Top 5 Curators With Most {capitalizeFirstLetter(curatorFilter)}
                            </Card.Title>
                            <div className="d-flex align-items-center gap-2">
                                <DropdownFilter
                                    label="Filter by"
                                    value={curatorFilter}
                                    options={curatorFilterOptions}
                                    onChange={setCuratorFilter}
                                />
                                <Button
                                    variant="secondary"
                                    className="download-btn display-flex align-items-center justify-content-center"
                                    size="lg"
                                    onClick={() => exportCuratorStatsToExcel(curatorStatsData, curatorFilter)}
                                >
                                    <BsDownload className="download-icon" />
                                </Button>
                            </div>
                        </div>
                        <CuratorStatsBarChart chartData={curatorStatsData} filter={curatorFilter} />
                    </div>
                </Col>

            </Row>

            <Row className="mt-4">
                <Col md={8}>
                    <div className="p-3 border rounded bg-white shadow-sm h-100">
                        <div className="d-flex justify-content-between align-items-center mx-4 mb-4">
                            <Card.Title className="mb-0 dark-text">
                                Top 8 Exhibitions by {filter === "averageRating" ? "Average Rating" : "Total Reviews"}
                            </Card.Title>
                            <div className="d-flex align-items-center gap-2">
                                <DropdownFilter
                                    label="Sort By"
                                    value={filter}
                                    options={[
                                        { value: "averageRating", label: "Average Rating" },
                                        { value: "totalReviews", label: "Total Reviews" },
                                    ]}
                                    onChange={onFilterChange}
                                />
                                <Button
                                    variant="secondary"
                                    className="download-btn display-flex align-items-center justify-content-center"
                                    size="lg"
                                    onClick={() => exportExhibitionRatingsToExcel(exhibitionRatingsData, filter)}
                                >
                                    <BsDownload className="download-icon" />
                                </Button>
                            </div>
                        </div>
                        <ExhibitionRatingsChart chartData={exhibitionRatingsData} filter={filter} />
                    </div>
                </Col>

                <Col md={4}>
                    <div className="p-3 border rounded bg-white shadow-sm h-100">
                        <div className="d-flex justify-content-between align-items-center mx-4 mb-4">
                            <Card.Title className="mb-0 dark-text">Top 5 Most Favorited Paintings</Card.Title>
                            <Button
                                variant="secondary"
                                className="download-btn display-flex align-items-center justify-content-center"
                                size="lg"
                                onClick={() => exportFavoritedPaintingsToExcel(favoritePaintingsData)}
                            >
                                <BsDownload className="download-icon" />
                            </Button>
                        </div>
                        <TopFavoritedPaintingsChart chartData={favoritePaintingsData} />
                    </div>
                </Col>
            </Row>
        </>
    );
}