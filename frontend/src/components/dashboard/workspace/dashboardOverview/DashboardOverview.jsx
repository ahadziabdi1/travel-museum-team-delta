import React, { useEffect, useState, useContext } from "react";
import { SocketContext } from "@/context/SocketContext";
import { getStatistics } from "@/api/StatisticsApi";
import DashboardCard from "../dashboardOverview/dashboardCard/DashboardCard";
import { Row, Col } from "react-bootstrap";

const DashboardOverview = ({ role }) => {
  const socket = useContext(SocketContext);

  const [stats, setStats] = useState({
    users: 0,
    exhibitions: 0,
    museums: 0,
    paintings: 0,
    reviews: 0,
  });

  useEffect(() => {
    getStatistics()
      .then((data) => {
        console.log("Initial stats:", data);
        setStats(data);
      })
      .catch((err) => {
        console.error("Failed to fetch initial statistics", err);
      });
  }, []);
  

  useEffect(() => {
    const handleUpdate = (newStats) => {
      console.log("Received stats:", newStats);
      setStats(newStats);
    };

    socket.on("statistics_updated", handleUpdate);

    return () => {
      socket.off("statistics_updated", handleUpdate);
    };
  }, [socket]);

  return (
    <Row className="g-3">
      {role === "admin" && (
        <>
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
        </>
      )}

      {role === "curator" && (
        <>
          <Col md={6} lg={4}>
            <DashboardCard icon="easel" label="My Exhibitions" value={stats.exhibitions} tabKey="exhibitions" />
          </Col>
          <Col md={6} lg={4}>
            <DashboardCard icon="brush" label="My Paintings" value={stats.paintings} tabKey="paintings" />
          </Col>
          <Col md={6} lg={4}>
            <DashboardCard icon="chat-dots" label="Exhibition Reviews" value={stats.reviews} tabKey="exhibitions" />
          </Col>
        </>
      )}
    </Row>
  );
};

export default DashboardOverview;
