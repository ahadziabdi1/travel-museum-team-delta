import React from "react";
import { Col, Row } from "react-bootstrap";
import { useNavigate } from "react-router-dom";
import IconImage from "../../common/IconImage/IconImage";
import Label from "../../common/label/Label";

const iconData = [
  { icon: "palette", label: "Exhibitions", path: "/exhibitions" },
  { icon: "brush", label: "Paintings", path: "/all-paintings" },
  { icon: "bank", label: "Museums", path: "/museums" },
  { icon: "person-video3", label: "Artists", path: "/artists" },
];

const LandingPageIcons = () => {
  const navigate = useNavigate();

  return (
    <div className="custom-background-color pt-5 pb-5">
      <div className="my-4 py-3 landingIcons">
        <Row className="custom-edit text-center justify-content-center gap-5">
          {iconData.map((item, idx) => (
            <Col
              key={idx}
              md={2}
              className="mb-2"
              onClick={() => navigate(item.path)}
            >
              <div className="fs-1 mb-3">
                <IconImage iconClass={item.icon} />
              </div>
              <Label >{item.label}</Label>
            </Col>
          ))}
        </Row>
      </div>
    </div>
  );
};

export default LandingPageIcons;