import React, { useState } from "react";
import { Spinner } from "react-bootstrap";
import useStatistics from "@/hooks/useStatistics";
import useCuratorStatistics from "@/hooks/useCuratorStatistics";
import AdminDashboardCards from "@components/dashboard/workspace/dataDashboardOverview/adminDashboardCards/AdminDashboardCards";
import CuratorDashboardCards from "@components/dashboard/workspace/dataDashboardOverview/curatorDashboardCards/CuratorDashboardCards";
import AdminChartsSection from "@components/dashboard/workspace/dataDashboardOverview/adminChartsSection/AdminChartsSection";
import CuratorChartsSection from "@components/dashboard/workspace/dataDashboardOverview/curatorChartsSection/CuratorChartsSection";
import { useSelector } from "react-redux";
import { selectCurrentUser } from "@features/auth/AuthSlice";
import PageTitle from "@/components/common/pageTitle/PageTitle";

export default function DashboardOverview({ role }) {
  const user = useSelector(selectCurrentUser);
  const currentUserId = user?.id;

  const { stats: globalStats, loading: globalLoading, error } = useStatistics();
  const { stats: curatorStats, loading: curatorLoading } = useCuratorStatistics(currentUserId);

  const [selectedMetric, setSelectedMetric] = useState("total");
  const [filter, setFilter] = useState("averageRating");

  const r = (role || "").toLowerCase();

  if (
    (r === "admin" && globalLoading) ||
    (r === "curator" && (curatorLoading || !curatorStats))
  ) {
    return <Spinner animation="border" className="my-4" />;
  }

  const safeGlobalStats = error
    ? { users: 0, exhibitions: 0, museums: 0, paintings: 0, reviews: 0 }
    : globalStats;

  return (
    <div className="p-2">
      <PageTitle>Dashboard summary for {user?.name || "User"}</PageTitle>

      {r === "admin" && <AdminDashboardCards stats={safeGlobalStats} />}
      {r === "curator" && <CuratorDashboardCards stats={curatorStats} />}

      {r === "admin" && (
        <AdminChartsSection
          selectedMetric={selectedMetric}
          onMetricChange={setSelectedMetric}
          filter={filter}
          onFilterChange={setFilter}
        />
      )}
      {r === "curator" && (
        <CuratorChartsSection
          curatorId={currentUserId}
          selectedMetric={selectedMetric}
          onMetricChange={setSelectedMetric}
          filter={filter}
          onFilterChange={setFilter}
        />
      )}
    </div>
  );
}
