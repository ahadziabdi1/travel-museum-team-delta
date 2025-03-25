import React, { useState } from "react";
import { Container, Row, Col } from "react-bootstrap";
import Sidebar from "../components/Sidebar";

const AdminPage = () => {
  const [selected, setSelected] = useState("profile");

  return (
    <Container fluid className="min-vh-100 gx-0">
      <Row className="flex-nowrap h-100">
        <Col xs="auto" className="sidebar-wrapper">
          <Sidebar role="admin" onSelect={setSelected} />
        </Col>
        <Col className="p-3">
          <h2>Admin Page - Selected: {selected}</h2>
        </Col>
      </Row>
    </Container>
  );
};

export default AdminPage;
