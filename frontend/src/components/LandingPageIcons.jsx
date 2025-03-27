import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import { useNavigate } from "react-router-dom";
import IconImage from "./common/IconImage";
import Label from "./common/Label";

const iconData = [
  { icon: "palette", label: "Exhibitions", path: "/exhibitions" },
  { icon: "brush", label: "Paintings", path: "/all-paintings" },
  { icon: "bank", label: "Museums", path: "/museums" },
  { icon: "person-video3", label: "Artists", path: "/artists" },
];

const LandingPageIcons = () => {
  const navigate = useNavigate();

  return (
    <Container className="my-5 py-5 border-top border-bottom">
      <Row className="custom-edit text-center justify-content-around">
        {iconData.map((item, idx) => (
          <Col
            key={idx}
            md={2}
            className="mb-4"
            onClick={() => navigate(item.path)}
            style={{ cursor: "pointer" }}
          >
            <div className="fs-1 mb-3">
              <IconImage iconClass={item.icon} />
            </div>
            <Label>{item.label}</Label>
          </Col>
        ))}
      </Row>
    </Container>
  );
};

export default LandingPageIcons;
