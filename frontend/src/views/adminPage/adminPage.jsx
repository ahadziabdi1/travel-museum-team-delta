import React, { useState } from "react";
import { Container, Row, Col } from "react-bootstrap";
import Sidebar from "../../components/dashboard/sideBar";
import Table from "../../components/dashboard/table";
import { exhibitionsData, usersData } from "../../data/TableData";

const CuratorPage = () => {
  const [selected, setSelected] = useState("exhibitions");

  // user
  const user = {
    id: 2,
    museumId: 2,
    role: "admin" // ili curator
  };

  const rawData = {
    exhibitions: exhibitionsData,
    users: usersData
  };

  return (
    <Container fluid className="gx-0 min-vh-100">
      <Row className="flex-lg-nowrap flex-wrap h-100">
        <Col xs="12" lg="auto" className="p-0">
          <Sidebar role="admin" onSelect={setSelected} />
        </Col>
        <Col className="p-4 bg-page">
          <h3 className="mb-4 text-capitalize">{selected}</h3>
          <Table flag={selected} data={rawData[selected]} role={user.role} user={user} />
        </Col>
      </Row>

    </Container>

  );
};

export default CuratorPage;
