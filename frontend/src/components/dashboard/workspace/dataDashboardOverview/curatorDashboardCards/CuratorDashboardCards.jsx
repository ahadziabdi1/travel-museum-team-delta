import React from "react";
import { Col, Row } from "react-bootstrap";
import DashboardCard from "@/components/dashboard/workspace/dataDashboardOverview/dashboardCard/DashboardCard";

const curatorCards = [
    { icon: "easel", label: "My Exhibitions", valueKey: "exhibitions", tabKey: "exhibitions" },
    { icon: "brush", label: "My Paintings", valueKey: "paintings", tabKey: "paintings" },
    { icon: "chat-dots", label: "Exhibition Reviews", valueKey: "reviews", tabKey: "exhibitions" },
];

export default function CuratorDashboardCards({ stats }) {
    return (
        <Row>
            {curatorCards.map(({ icon, label, valueKey, tabKey }) => (
                <Col md={6} lg={4} key={label}>
                    <DashboardCard
                        icon={icon}
                        label={label}
                        value={stats[valueKey] || 0}
                        tabKey={tabKey}
                    />
                </Col>
            ))}
        </Row>
    );
}
