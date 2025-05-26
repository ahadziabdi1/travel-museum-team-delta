import React from "react";
import { Col, Row } from "react-bootstrap";
import DashboardCard from "@/components/dashboard/workspace/dataDashboardOverview/dashboardCard/DashboardCard";

export default function CuratorDashboardCards({ stats }) {
    return (
        <Row className="pt-3">
            <Col md={6} lg={4}>
                <DashboardCard icon="easel" label="Exhibitions" value={stats.exhibitions} tabKey="exhibitions" />
            </Col>
            <Col md={6} lg={4}>
                <DashboardCard icon="brush" label="Paintings" value={stats.paintings} tabKey="paintings" />
            </Col>
            <Col md={6} lg={4}>
                <DashboardCard icon="person" label="Artists" value={stats.artists} tabKey="artists" />
            </Col>
        </Row>
    );
}
