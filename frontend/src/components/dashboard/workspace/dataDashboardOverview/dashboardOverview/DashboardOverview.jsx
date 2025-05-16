import React, { useState } from "react";
import { Spinner } from "react-bootstrap";
import useStatistics from "@/hooks/useStatistics";
import AdminDashboardCards from "@components/dashboard/workspace/dataDashboardOverview/adminDashboardCards/AdminDashboardCards";
import CuratorDashboardCards from "@components/dashboard/workspace/dataDashboardOverview/curatorDashboardCards/CuratorDashboardCards";
import AdminChartsSection from "@components/dashboard/workspace/dataDashboardOverview/adminChartsSection/AdminChartsSection";


export default function DashboardOverview({ role }) {
  const { stats: fetched, loading, error } = useStatistics();
  const [selectedMetric, setSelectedMetric] = useState("total");
  const [filter, setFilter] = useState("averageRating");

  if (loading) return <Spinner animation="border" className="my-4" />;

  const stats = error
    ? { users: 0, exhibitions: 0, museums: 0, paintings: 0, reviews: 0 }
    : fetched;

  const r = (role || "").toLowerCase();

  return (
    <div >
      {r === "admin" && <AdminDashboardCards stats={stats} />}
      {r === "curator" && <CuratorDashboardCards stats={stats} />}
      {r === "admin" && (
        <AdminChartsSection
          selectedMetric={selectedMetric}
          onMetricChange={setSelectedMetric}
          filter={filter}
          onFilterChange={setFilter}
        />
      )}
    </div>
  );
}
