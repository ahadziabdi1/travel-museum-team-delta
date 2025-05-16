import React, { useState } from "react";
import { Row, Col, Spinner, Card } from "react-bootstrap";
import useStatistics from "@/hooks/useStatistics";
import DashboardCard from "@/components/dashboard/workspace/dataDashboardOverview/dashboardCard/DashboardCard";
import UserGrowthChart from "@/components/dashboard/workspace/dataDashboardOverview/userGrowthChart/UserGrowthChart";
import DropdownFilter from "@/components/common/dropDownFilter/DropDownFilter";
import ExhibitionRatingsChart from "@/components/dashboard/workspace/dataDashboardOverview/exhibitionRatingsChart/ExhibitionRatingsChart";

export default function DashboardOverview({ role }) {
  const { stats: fetched, loading, error } = useStatistics();
  const [selectedMetric, setSelectedMetric] = useState("total");
  const [filter, setFilter] = useState('averageRating');

  const metricOptions = [
    { value: "total", label: "Total Users" },
    { value: "visitor", label: "Users" },
    { value: "curator", label: "Curators" },
  ];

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
      {r === "admin" && (
        <>
          {/* User Overview Card Chart */}
          <Col xs={12}>
            <div className="p-3 border rounded bg-white shadow-sm">
              <div className="d-flex justify-content-between align-items-center mx-4 mb-4">
                <Card.Title className="mb-0 dark-text">Total User Overview</Card.Title>
                <DropdownFilter
                  label="Select Metric"
                  value={selectedMetric}
                  options={metricOptions}
                  onChange={(val) => setSelectedMetric(val)}
                />
              </div>
              <UserGrowthChart selectedMetric={selectedMetric} />
            </div>
          </Col>

          {/* Exhibition Ratings Chart */}
          <Col xs={12} className="mt-4">
            <div className="p-3 border rounded bg-white shadow-sm">
              <div className="d-flex justify-content-between align-items-center mx-4 mb-4">
                <Card.Title className="mb-0 dark-text">
                  Top 8 Exhibitions by {filter === 'averageRating' ? 'Average Rating' : 'Total Reviews'}
                </Card.Title>
                <DropdownFilter
                  label="Sort By"
                  value={filter}
                  options={[
                    { value: 'averageRating', label: 'Average Rating' },
                    { value: 'totalReviews', label: 'Total Reviews' },
                  ]}
                  onChange={(val) => setFilter(val)}
                />
              </div>
              <ExhibitionRatingsChart filter={filter} onFilterChange={setFilter} /> </div>
          </Col>
        </>
      )}

    </Row>
  );
}
