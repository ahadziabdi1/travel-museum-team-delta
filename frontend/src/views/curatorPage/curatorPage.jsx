import React, { useState } from "react";
import { Container, Row, Col } from "react-bootstrap";
import Sidebar from "../components/Sidebar";
import Table from "../components/Table";
import { exhibitionsData, usersData } from "../../data/TableData";

const AdminPage = () => {
  const [selected, setSelected] = useState("exhibitions");

  // user
  const user = {
    id: 2,
    museumId: 2,
    role: "curator" // ili curator
  };

  const rawData = {
    exhibitions: exhibitionsData,
    users: usersData
  };

  return (
    <Container fluid className="gx-0 min-vh-100">
      <Row className="flex-lg-nowrap flex-wrap h-100">
        <Col xs="12" lg="auto" className="p-0">
          <Sidebar role="curator" onSelect={setSelected} />
        </Col>
        <Col className="p-4 bg-page">
          <h3 className="mb-4 text-capitalize">{selected}</h3>
          <Table flag={selected} data={rawData[selected]} role={user.role} user={user} />
        </Col>
      </Row>

    </Container>

  );
};

export default AdminPage;
