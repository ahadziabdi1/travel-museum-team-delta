import React from "react";
import { Col, Row } from "react-bootstrap";
import DashboardCard from "@/components/dashboard/workspace/dataDashboardOverview/dashboardCard/DashboardCard";

export default function AdminDashboardCards({ stats }) {
    return (
        <Row className="pt-3">
            <Col md={6} lg={3}>
                <DashboardCard icon="people" label="Users" value={stats.users} tabKey="users" />
            </Col>
            <Col md={6} lg={3}>
                <DashboardCard icon="easel" label="Exhibitions" value={stats.exhibitions} tabKey="exhibitions" />
            </Col>
            <Col md={6} lg={3}>
                <DashboardCard icon="bank" label="Museums" value={stats.museums} tabKey="museums" />
            </Col>
            <Col md={6} lg={3}>
                <DashboardCard icon="brush" label="Paintings" value={stats.paintings} tabKey="paintings" />
            </Col>
        </Row>
    );
}
