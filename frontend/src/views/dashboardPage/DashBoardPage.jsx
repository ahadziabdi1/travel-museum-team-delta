import React from "react";
import { Container } from "react-bootstrap";

import Sidebar from "@/components/dashboard/sidebar/Sidebar";
import Workspace from "@/components/dashboard/workspace/Workspace";

const DashboardPage = () => (
  <Container
    fluid
    className="d-flex p-0 min-vh-100 bg-page">
    <div className="flex-shrink-0">
      <Sidebar />
    </div>
    <div className="flex-grow-1">
      <Workspace />
    </div>
  </Container>
);

export default DashboardPage;
