import React, { useState } from "react";
import { Row, Col, Card, Button } from "react-bootstrap";
import { BsDownload } from "react-icons/bs";
import * as XLSX from "xlsx";

import CuratorBarChart from "@components/dashboard/workspace/dataDashboardOverview/curatorBarChart/CuratorBarChart";
import CuratorPieChart from "@components/dashboard/workspace/dataDashboardOverview/curatorPieChart/CuratorPieChart";
import CuratorActivityHeatmap from "@components/dashboard/workspace/dataDashboardOverview/curatorActivityHeatmap/CuratorActivityHeatmap";

const exportPerformanceMetrics = (data, filename = "curator_stats.xlsx") => {
    if (!data || data.length === 0) return;

    const formattedData = data.map(({ name, value }) => ({
        Metric: name,
        Count: value,
    }));

    const worksheet = XLSX.utils.json_to_sheet(formattedData);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, "Performance Metrics");

    XLSX.writeFile(workbook, filename);
};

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

export default function CuratorChartsSection({ curatorId }) {
    const [performanceMetricsData, setPerformanceMetricsData] = useState([]);
    const [exhibitionsOverviewData, setExhibitionsOverviewData] = useState([]);
    const [heatmapData, setHeatmapData] = useState([]);

    const handleExportPerformance = () => {
        const filename = `curator_${curatorId}_performance_metrics.xlsx`;
        exportPerformanceMetrics(performanceMetricsData, filename);
    };

    const handleExportExhibitions = () => {
        const filename = `curator_${curatorId}_exhibitions_overview.xlsx`;
        exportExhibitionsOverview(exhibitionsOverviewData, filename);
    };

    const handleExportHeatmap = () => {
        const filename = `curator_${curatorId}_activity_heatmap.xlsx`;
        exportHeatmapData(heatmapData, filename);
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
                    <div className="p-3 border rounded bg-white shadow-sm" id="performance-metrics-chart-wrapper">
                        <div className="d-flex justify-content-between align-items-center mx-4 mb-4">
                            <Card.Title className="mb-0 dark-text">Performance Metrics</Card.Title>
                            <div className="d-flex align-items-center gap-2">
                                <Button
                                    variant="secondary"
                                    className="download-btn display-flex align-items-center justify-content-center"
                                    size="lg"
                                    onClick={handleExportPerformance}
                                    disabled={performanceMetricsData.length === 0}
                                >
                                    <BsDownload className="download-icon" />
                                </Button>
                            </div>
                        </div>
                        <CuratorBarChart
                            curatorId={curatorId}
                            onDataReady={setPerformanceMetricsData}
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
