import React, { useState } from "react";
import { Row, Col, Card, Button } from "react-bootstrap";
import { BsDownload } from "react-icons/bs";
import * as XLSX from "xlsx";

import CuratorPieChart from "@components/dashboard/workspace/dataDashboardOverview/curatorPieChart/CuratorPieChart";
import CuratorActivityHeatmap from "@components/dashboard/workspace/dataDashboardOverview/curatorActivityHeatmap/CuratorActivityHeatmap";
import TopFavoritedPaintingsChart from "@components/dashboard/workspace/dataDashboardOverview/curatorTopFavoritedPaintings/CuratorTopFavoritedPaintings"; // Add this import

const exportExhibitionsOverview = (data, filename = "exhibitionsoverview_stats.xlsx") => {
    if (!data || data.length === 0) return;

    const formattedData = data.map(({ name, value }) => ({
        Metric: name,
        Count: value,
    }));

    const worksheet = XLSX.utils.json_to_sheet(formattedData);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, "Exhibitions Overview");

    XLSX.writeFile(workbook, filename);
};

const exportHeatmapData = (data, filename = "curator_activity_heatmap.xlsx") => {
    if (!data || data.length === 0) return;

    const worksheet = XLSX.utils.json_to_sheet(data);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, "Heatmap Activity");
    XLSX.writeFile(workbook, filename);
};

const exportFavoritePaintings = (data, filename = "favorite_paintings.xlsx") => {
    if (!data || data.length === 0) return;

    const formattedData = data.map(({ painting_id, painting_title, favorite_count }) => ({
        "Painting ID": painting_id,
        "Title": painting_title,
        "Favorite Count": favorite_count
    }));

    const worksheet = XLSX.utils.json_to_sheet(formattedData);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, "Favorite Paintings");
    XLSX.writeFile(workbook, filename);
};

export default function CuratorChartsSection({ curatorId }) {
    const [exhibitionsOverviewData, setExhibitionsOverviewData] = useState([]);
    const [heatmapData, setHeatmapData] = useState([]);
    const [favoritePaintingsData, setFavoritePaintingsData] = useState([]);

    const handleExportExhibitions = () => {
        const filename = `curator_${curatorId}_exhibitions_overview.xlsx`;
        exportExhibitionsOverview(exhibitionsOverviewData, filename);
    };

    const handleExportHeatmap = () => {
        const filename = `curator_${curatorId}_activity_heatmap.xlsx`;
        exportHeatmapData(heatmapData, filename);
    };

    const handleExportFavoritePaintings = () => {
        const filename = `curator_${curatorId}_favorite_paintings.xlsx`;
        exportFavoritePaintings(favoritePaintingsData, filename);
    };

    return (
        <>
            <Row>
                <Col>
                    <div className="p-3 border rounded bg-white shadow-sm" id="performance-metrics-chart-wrapper">
                        <div className="d-flex justify-content-between align-items-center mx-4 mb-4">
                            <Card.Title className="mb-0 dark-text">Activity (Last 6 Months)</Card.Title>
                            <div className="d-flex align-items-center gap-2">
                                <Button
                                    variant="secondary"
                                    className="download-btn display-flex align-items-center justify-content-center"
                                    size="lg"
                                    onClick={handleExportHeatmap}
                                    disabled={heatmapData.length === 0}
                                >
                                    <BsDownload className="download-icon" />
                                </Button>
                            </div>
                        </div>
                        <CuratorActivityHeatmap curatorId={curatorId} onDataReady={setHeatmapData} />
                    </div>
                </Col>
            </Row>
            <Row className="mt-4">
                <Col md={6}>
                    <div className="p-3 border rounded bg-white shadow-sm" id="favorite-paintings-chart-wrapper">
                        <div className="d-flex justify-content-between align-items-center mx-4 mb-4">
                            <Card.Title className="mb-0 dark-text">Most Favorited Paintings</Card.Title>
                            <div className="d-flex align-items-center gap-2">
                                <Button
                                    variant="secondary"
                                    className="download-btn display-flex align-items-center justify-content-center"
                                    size="lg"
                                    onClick={handleExportFavoritePaintings}
                                    disabled={favoritePaintingsData.length === 0}
                                >
                                    <BsDownload className="download-icon" />
                                </Button>
                            </div>
                        </div>
                        <TopFavoritedPaintingsChart
                            curatorId={curatorId}
                            onDataReady={setFavoritePaintingsData}
                        />
                    </div>
                </Col>

                <Col md={6}>
                    <div className="p-3 border rounded bg-white shadow-sm" id="exhibitions-overview-chart-wrapper">
                        <div className="d-flex justify-content-between align-items-center mx-4 mb-4">
                            <Card.Title className="mb-0 dark-text">Exhibitions Overview</Card.Title>
                            <div className="d-flex align-items-center gap-2">
                                <Button
                                    variant="secondary"
                                    className="download-btn display-flex align-items-center justify-content-center"
                                    size="lg"
                                    onClick={handleExportExhibitions}
                                    disabled={exhibitionsOverviewData.length === 0}
                                >
                                    <BsDownload className="download-icon" />
                                </Button>
                            </div>
                        </div>
                        <CuratorPieChart
                            curatorId={curatorId}
                            onDataReady={setExhibitionsOverviewData}
                        />
                    </div>
                </Col>
            </Row>
        </>
    );
}