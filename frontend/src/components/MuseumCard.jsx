import React from "react";
import { Card, Stack, Row, Col, Button } from "react-bootstrap";

const MuseumCard = ({ name, location, website, contact, description }) => {
  return (
    <Card className="museumCard h-100 p-4 border rounded-4">
      <Card.Body as={Stack} gap={3} className="h-100 justify-content-between">
        <Stack gap={1}>
          <Card.Title className="fw-bold fs-5 mb-1">{name}</Card.Title>
          <Card.Subtitle className="text-muted mb-2 small">
            {location}
          </Card.Subtitle>
          <Card.Text className="mb-3">
            {description}
          </Card.Text>
        </Stack>

        <Row className="d-flex justify-content-between align-items-center">
          <Col xs="auto">
            <Button
              variant="link"
              href={website}
              target="_blank"
              rel="noopener noreferrer"
              className="p-0 cardLink"
            >
              Website
            </Button>
          </Col>
          <Col xs="auto" className="text-end">
            <span className="cardContact">{contact}</span>
          </Col>
        </Row>
      </Card.Body>
    </Card>
  );
};

export default MuseumCard;
