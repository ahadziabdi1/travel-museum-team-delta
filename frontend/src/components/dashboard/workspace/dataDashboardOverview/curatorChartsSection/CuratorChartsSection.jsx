import React, { useState } from "react";
import { Row, Col, Card } from "react-bootstrap";
import CuratorBarChart from "@components/dashboard/workspace/dataDashboardOverview/curatorBarChart/CuratorBarChart";
import * as XLSX from "xlsx";
import { Button } from 'react-bootstrap';
import { BsDownload } from 'react-icons/bs';

const exportCuratorStatsToXLSX = (data, filename = "curator_stats.xlsx") => {
    if (!data || data.length === 0) return;

    const formattedData = data.map(({ name, value }) => ({
        Metric: name,
        Count: value,
    }));

    const worksheet = XLSX.utils.json_to_sheet(formattedData);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, "Curator Stats");

    XLSX.writeFile(workbook, filename);
};

export default function CuratorChartsSection({ curatorId }) {

    const [chartData, setChartData] = useState([]);

    const handleExport = () => {
        const filename = `curator_${curatorId}_stats.xlsx`;
        exportCuratorStatsToXLSX(chartData, filename);
    };

    return (
        <Row>
            <Col md={6}>
                <div className="p-3 border rounded bg-white shadow-sm" id="user-growth-chart-wrapper">
                    <div className="d-flex justify-content-between align-items-center mx-4 mb-4">
                        <Card.Title className="mb-0 dark-text">Performance Metrics</Card.Title>
                        <div className="d-flex align-items-center gap-2">
                            <Button
                                variant="secondary"
                                className="download-btn display-flex align-items-center justify-content-center"
                                size="lg"
                                onClick={handleExport}
                                disabled={chartData.length === 0}
                            >
                                <BsDownload className="download-icon" />
                            </Button>
                        </div>
                    </div>
                    <CuratorBarChart curatorId={curatorId} onDataReady={setChartData} />
                </div>
            </Col>
        </Row>
    );
}
