import React from "react";
import { Container, Row, Col, Image, Card } from "react-bootstrap";
import Label from "@/components/common/Label";
import IconImageClick from "@/components/common/IconImage/IconImageClick";

const PaintingDetails = ({ imageSrc, title, artist, year, location, description }) => {
  return (
    <Container className="my-5">
      <Card className="border p-4 bg-transparent shadow-sm position-relative bg_custom painting_details_card">
        <IconImageClick iconClass="bookmark" />
        <Row>
          <Col xs={12} md={4} className="mb-4 mb-md-0 center_picture">
            <Image src={imageSrc} fluid className="border picture" />
          </Col>
          <Col xs={12} md={8}>
            <Label className="painting_details_title">{title}</Label>
            <Card.Text>
              <span className="fw-bold painting_details_artist">Artist:</span> {artist}
            </Card.Text>
            <Card.Text>
              <span className="fw-bold painting_details_year">Year:</span> {year}
            </Card.Text>
            <Card.Text>
              <span className="fw-bold painting_details_location">Location:</span> {location}
            </Card.Text>
            <Card.Text>
              <span className="fw-bold painting_details_location">Description:</span> {description}
            </Card.Text>
          </Col>
        </Row>
      </Card>
    </Container>
  );
};

export default PaintingDetails;