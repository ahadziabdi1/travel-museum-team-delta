import React from "react";
import { Container, Row, Col, Image, Card } from "react-bootstrap";
import Title from "@/components/common/Title";
import CustomMap from "@/components/googleMaps/CustomMap";
import Description from "@/components/common/description/Description";
import Label from "@/components/common/Label";

const MuseumsPage = () => {
  return (
    <>
      <Container fluid className="p-0">
        <Row>
          <Col className="position-relative">
            <Image
              src="https://static.dezeen.com/uploads/2016/04/zaha-hadid-key-architecture-projects-photography-hufton-crow_dezeen_1568_12a.jpg"
              fluid
              className="w-100 museum-hero-img"
            />
            <div className="position-absolute top-50 start-50 translate-middle text-center">
              <div className="mt-6 text-white bg-dark bg-opacity-50 shadow-lg rounded-4 fw-bold px-4 py-2 explore-overlay-text fs-1">
                The Metropolitan Museum of Art
              </div>
            </div>
          </Col>
        </Row>
      </Container>
      <Container fluid className="bg-light pt-5 pb-5 px-3 px-md-5">
        <Row className="justify-content-center p-4 text-center">
          <Col lg={12} xl={12}>
            <Row className="gx-5 gy-4 align-items-stretch">
              <Col xs={12} lg={7}>
                <div className="p-5 bg-white shadow rounded-4 h-100">
                  <Title className="museumDetailName mb-4 text-center">About the Museum</Title>
                  <Description className="text-muted">
                    There are many variations of passages of Lorem Ipsum available, but the majority have suffered alteration in some form, by injected humour, or randomised words which don't look even slightly believable. If you are going to use a passage of Lorem Ipsum, you need to be sure there isn't anything embarrassing hidden in the middle of text. All the Lorem Ipsum generators on the Internet tend to repeat predefined chunks as necessary, making this the first true generator on the Internet. It uses a dictionary of over 200 Latin words, combined with a handful of model sentence structures, to generate Lorem Ipsum which looks reasonable. The generated Lorem Ipsum is therefore always free from repetition, injected humour, or non-characteristic words etc.There are many variations of passages of Lorem Ipsum available, but the majority have suffered alteration in some form, by injected humour, or randomised words which don't look even slightly believable. If you are going to use a passage of Lorem Ipsum, you need to be sure there isn't anything embarrassing hidden in the middle of text. All the Lorem Ipsum generators on the Internet tend to repeat predefined chunks as necessary, making this the first true generator on the Internet. It uses a dictionary of over 200 Latin words, combined with a handful of model sentence structures, to generate Lorem Ipsum which looks reasonable. The generated Lorem Ipsum is therefore always free from repetition, injected humour, or non-characteristic words etc.
                  </Description>
                </div>
              </Col>
              <Col xs={12} lg={5}>
                <div className="d-flex flex-column gap-3 h-100">
                  <div className="p-5 bg-white shadow rounded-3 hover-card h-100">
                    <Label className="fw-semibold mb-2">Location</Label>
                    <Card.Text className="text-muted mb-0">
                      1000 5th Ave, New York, NY 10028, United States
                    </Card.Text>
                  </div>
                  <div className="p-5 bg-white shadow rounded-3 hover-card h-100">
                    <Label className="fw-semibold mb-2">Website</Label>
                    <Card.Text className="text-muted mb-0">www.metmuseum.org</Card.Text>
                  </div>
                  <div className="p-5 bg-white shadow rounded-3 hover-card h-100">
                    <Label className="fw-semibold mb-2">Contact</Label>
                    <Card.Text className="text-muted mb-0">
                      Phone: +1 212-535-7710<br />
                      Email: info@metmuseum.org
                    </Card.Text>
                  </div>
                </div>
              </Col>
            </Row>


          </Col>
        </Row>
      </Container>
      <div className="map-container position-relative">
        <div className="position-absolute top-10 start-50 translate-middle-x text-white bg-dark bg-opacity-50 shadow rounded fw-bold px-4 py-2 map-overlay-text fs-4">
          Find me on the map!
        </div>
        <div className="custom-map-wrapper">
          <CustomMap />
        </div>
      </div>
    </>
  );
};
export default MuseumsPage;