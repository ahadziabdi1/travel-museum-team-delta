import React from "react";
import { Container, Row, Col, Image, Table } from "react-bootstrap";
import Title from "@/components/common/Title";
import CustomMap from "@/components/googleMaps/CustomMap";
import Description from "@/components/common/description/Description";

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

      <div className="exploreCollab position-absolute top-50 start-50 translate-middle text-white bg-dark bg-opacity-75 shadow-lg rounded fw-bold px-4 explore-overlay-text">
        Explore our collaborators!
      </div>

      {/* <Title className="position-absolute end-0 bottom-0 text-white fw-bold bg-dark bg-opacity-75 shadow-lg rounded px-4 py-2 fs-1 tracking-wide">
        Heydar Aliyev Center
      </Title> */}
    </Col>
  </Row>
</Container>

<Container fluid className="bg-light pt-3 pb-5 px-5">
        <Row className="justify-content-center">
          <Col>
            <Title className="museumDetailName">Museum Name</Title>
            <Description>
            There are many variations of passages of Lorem Ipsum available, but the majority have suffered alteration in some form, by injected humour, or randomised words which don't look even slightly believable. If you are going to use a passage of Lorem Ipsum, you need to be sure there isn't anything embarrassing hidden in the middle of text. All the Lorem Ipsum generators on the Internet tend to repeat predefined chunks as necessary, making this the first true generator on the Internet. It uses a dictionary of over 200 Latin words, combined with a handful of model sentence structures, to generate Lorem Ipsum which looks reasonable. The generated Lorem Ipsum is therefore always free from repetition, injected humour, or non-characteristic words etc.There are many variations of passages of Lorem Ipsum available, but the majority have suffered alteration in some form, by injected humour, or randomised words which don't look even slightly believable. If you are going to use a passage of Lorem Ipsum, you need to be sure there isn't anything embarrassing hidden in the middle of text. All the Lorem Ipsum generators on the Internet tend to repeat predefined chunks as necessary, making this the first true generator on the Internet. It uses a dictionary of over 200 Latin words, combined with a handful of model sentence structures, to generate Lorem Ipsum which looks reasonable. The generated Lorem Ipsum is therefore always free from repetition, injected humour, or non-characteristic words etc.
            </Description>
          </Col>
        </Row>
      </Container>

      {/* <Container fluid className=" pt-3 pb-3 px-3">
        <Row className="justify-content-center">
          <Col xs={12} sm={12} md={12} lg={12} xl={12}>

            <div className="p-4 pt-3 bg-white shadow rounded-4">
              <Title className="museumDetailName mb-3 fs-2 fw-semibold text-center">
                Heyder Aliyev Center
              </Title>
              <Description className="text-muted p-3">
                There are many variations of passages of Lorem Ipsum available, but the majority have
                suffered alteration in some form, by injected humour, or randomised words which don't
                look even slightly believable. If you are going to use a passage of Lorem Ipsum, you
                need to be sure there isn't anything embarrassing hidden in the middle of text. All
                the Lorem Ipsum generators on the Internet tend to repeat predefined chunks as
                necessary, making this the first true generator on the Internet. It uses a dictionary
                of over 200 Latin words, combined with a handful of model sentence structures, to
                generate Lorem Ipsum which looks reasonable. The generated Lorem Ipsum is therefore
                always free from repetition, injected humour, or non-characteristic words etc.
                There are many variations of passages of Lorem Ipsum available, but the majority have
                suffered alteration in some form, by injected humour, or randomised words which don't
                look even slightly believable. If you are going to use a passage of Lorem Ipsum, you
                need to be sure there isn't anything embarrassing hidden in the middle of text. All
                the Lorem Ipsum generators on the Internet tend to repeat predefined chunks as
                necessary, making this the first true generator on the Internet. It uses a dictionary
                of over 200 Latin words, combined with a handful of model sentence structures, to
                generate Lorem Ipsum which looks reasonable. The generated Lorem Ipsum is therefore
                always free from repetition, injected humour, or non-characteristic words etc.
              </Description>
            </div>
          </Col>
        </Row>
      </Container> */}

      <Container fluid className="py-4 pt-4">
        <Row className="justify-content-center text-center g-4">
          <Col md={4}>
            <div className="p-4 bg-white shadow rounded-4 h-100">
              <h5 className="fw-semibold mb-2">Location</h5>
              <p className="text-muted">
                Discover past, current, and upcoming exhibitions that explore architecture, art, and culture.
              </p>
            </div>
          </Col>
          <Col md={4}>
            <div className="p-4 bg-white shadow rounded-4 h-100">
              <h5 className="fw-semibold mb-2">Website</h5>
              <p className="text-muted">
                Find opening hours, ticket prices, guided tours, and accessibility information for your visit.
              </p>
            </div>
          </Col>
          <Col md={4}>
            <div className="p-4 bg-white shadow rounded-4 h-100">
              <h5 className="fw-semibold mb-2">Contact</h5>
              <p className="text-muted">
                Attend lectures, workshops, and special events hosted at the Heydar Aliyev Center.
              </p>
            </div>
          </Col>
        </Row>
      </Container>

      <Container fluid className="p-0 pt-3">
        <Row>
          <Col md={6} className="p-0">
            <Image
              src="https://static.dezeen.com/uploads/2016/04/zaha-hadid-key-architecture-projects-photography-hufton-crow_dezeen_1568_12a.jpg"
              fluid
              className="w-100"
              alt="Heydar Aliyev Center 1"
            />
          </Col>
          <Col md={6} className="p-0">
            <Image
              src="https://static.dezeen.com/uploads/2016/04/zaha-hadid-key-architecture-projects-photography-hufton-crow_dezeen_1568_12a.jpg"
              fluid
              className="w-100"
              alt="Heydar Aliyev Center 2"
            />
          </Col>
        </Row>
      </Container>

      <Container>
        <Col>
          <Row>
            <Title>Find me on the map!</Title>
          </Row>
        </Col>
      </Container>

      <div className="custom-map-wrapper">
        <CustomMap />
      </div>
    </>
  );
};

export default MuseumsPage;
