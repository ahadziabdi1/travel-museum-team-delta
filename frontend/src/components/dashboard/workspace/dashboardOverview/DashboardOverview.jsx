import React from "react";
import { Row, Col, Spinner } from "react-bootstrap";
import useStatistics from "@/hooks/useStatistics";
import DashboardCard from "./dashboardCard/DashboardCard";
import UserGrowthChart from "./dashboardCard/UserGrowthChart";

export default function DashboardOverview({ role }) {
  const { stats: fetched, loading, error } = useStatistics();

  if (loading) return <Spinner animation="border" className="my-4" />;

  const stats = error
    ? { users: 0, exhibitions: 0, museums: 0, paintings: 0, reviews: 0 }
    : fetched;
  const r = (role || "").toLowerCase();
  return (
    <Row className="g-3">
      {r === "admin" && (
        <>
          <Col md={6} lg={3}>
            <DashboardCard
              icon="people"
              label="Users"
              value={stats.users}
              tabKey="users" />
          </Col>
          <Col md={6} lg={3}>
            <DashboardCard
              icon="easel"
              label="Exhibitions"
              value={stats.exhibitions}
              tabKey="exhibitions" />
          </Col>
          <Col md={6} lg={3}>
            <DashboardCard
              icon="bank"
              label="Museums"
              value={stats.museums}
              tabKey="museums" />
          </Col>
          <Col md={6} lg={3}>
            <DashboardCard
              icon="brush"
              label="Paintings"
              value={stats.paintings}
              tabKey="paintings" />
          </Col>
        </>
      )}

      {r === "curator" && (
        <>
          <Col md={6} lg={4}>
            <DashboardCard
              icon="easel"
              label="My Exhibitions"
              value={stats.exhibitions}
              tabKey="exhibitions"
            />
          </Col>
          <Col md={6} lg={4}>
            <DashboardCard
              icon="brush"
              label="My Paintings"
              value={stats.paintings}
              tabKey="paintings"
            />
          </Col>
          <Col md={6} lg={4}>
            <DashboardCard
              icon="chat-dots"
              label="Exhibition Reviews"
              value={stats.reviews}
              tabKey="exhibitions"
            />
          </Col>
        </>
      )}
      {r === "admin" && (<Col xs={12}>
        <div className="p-3 border rounded bg-white shadow-sm">
          <h5 className="mb-3">User Growth Over Time</h5>
          <UserGrowthChart />
        </div>
      </Col>)}
    </Row>
  );
}
