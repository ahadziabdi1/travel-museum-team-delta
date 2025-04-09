import React from "react";
import {
  Card,
  Row,
  Col,
  Stack,
  Image,
  Button,
} from "react-bootstrap";
import { ArrowRight } from "react-bootstrap-icons";

const MuseumCard = ({
  name,
  // location,
  // website,
  // contact,
  description,
  image,
}) => {
  return (
    <Card className="border-0 shadow-sm rounded-4 overflow-hidden bg-light">
      <Row className="g-0 h-100">
        <Col md={6}>
          <Image
            src={image || "https://via.placeholder.com/600x400"} // Fallback image
            alt="Museum Visual"
            fluid
            className="h-100 w-100 object-fit-cover"
          />
        </Col>

        <Col md={6} className="p-4 d-flex flex-column justify-content-between">
          <Stack gap={2}>
            <Card.Subtitle className="text-uppercase text-muted small">
              Travel
            </Card.Subtitle>

            <Card.Title className="fw-bold fs-4">{name}</Card.Title>

            <Card.Text className="text-muted small">{description}</Card.Text>
          </Stack>

          <Row className="align-items-center justify-content-between mt-4">
            <Col xs="auto">
              <Button variant="light" className="rounded-circle shadow-sm p-2">
                <ArrowRight />
              </Button>
            </Col>
          </Row>
        </Col>
      </Row>
    </Card>
  );
};

export default MuseumCard;