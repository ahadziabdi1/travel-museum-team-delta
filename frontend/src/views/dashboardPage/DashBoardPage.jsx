import React from "react";
import { Container, Row, Col } from "react-bootstrap";

import Sidebar from "@/components/dashboard/sidebar/Sidebar";
import Workspace from "@/components/dashboard/workspace/Workspace";

const DashboardPage = () => {
  return (
    <Container fluid className="gx-0 min-vh-100 overflow-hidden bg-page">
      <Row className="flex-lg-nowrap flex-wrap h-100">
        <Col xs={12} lg="auto" className="p-0">
          <Sidebar />
        </Col>
        <Col className="workspace-wrapper ps-0">
          <Workspace />
        </Col>
      </Row>
    </Container>
  );
};

export default DashboardPage;
