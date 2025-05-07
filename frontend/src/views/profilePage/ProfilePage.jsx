import React from 'react';
import { Card, Col, Container, Form, Image, Row } from 'react-bootstrap';
import profileImage from '../../assets/images/Profile.jpg';
import Title from '@/components/common/Title';
import Button from '../../components/common/button/Button';
import Label from '@/components/common/Label';
import styles from './ProfilePage.module.css';

const ProfilePage = () => {
  return (
    <>
      <div className="liked-images-section border-top border-bottom border-1 py-4 pb-5">
        <Container className="p-4">
          <Row className="align-items-center justify-content-center rounded shadow mx-auto p-4 bg-white">
            <Col xs={12} md={4} className="text-center mb-4 mb-md-0 p-2 p-md-4">
              <div className="position-relative d-inline-block ratio ratio-1x1 w-75 w-sm-75 w-md-0 w-lg-75 mx-auto">
                <Image
                  src={profileImage}
                  className="border-dark shadow-lg rounded-circle w-100 h-100 object-fit-cover"
                  fluid
                />
              </div>
              <Label className="mt-3 text-muted fw-semibold fs-6">
                Profile Picture
              </Label>
            </Col>
            <Col xs={12} md={5}>
              <Form>
                <Form.Group controlId="profileName" className="mb-4">
                  <Form.Label className="fw-bold">Name</Form.Label>
                  <Form.Control
                    type="text"
                    placeholder="Amina Srna"
                    className="border border-2 rounded-3"
                  />
                </Form.Group>
                <Form.Group controlId="profileEmail" className="mb-4">
                  <Form.Label className="fw-bold">Email</Form.Label>
                  <Form.Control
                    type="email"
                    placeholder="aminasrna@gmail.com"
                    className="border border-2 rounded-3"
                  />
                </Form.Group>
              </Form>
              <div className="mt-5 text-center text-md-start">
                <Button variant="brown" size="md" className="px-4 py-2">
                  Change Password
                </Button>
              </div>
            </Col>
          </Row>
        </Container>
      </div>


      <div className="bg-white py-4 border-top">
        <Title className="custTitle text-center mb-5 fs-3 fs-sm-2 fs-md-1">
          Recently Liked Paintings
        </Title>
        <Container>
          <Row className="g-4 justify-content-center">
            {[1, 2, 3, 4].map((_, idx) => (
              <Col
                key={idx}
                xs={10}
                sm={6}
                md={4}
                lg={3}
                className="d-flex justify-content-center"
              >
                <Card className="border-0 shadow-sm w-100 hover-zoom transition">
                  <div className="ratio ratio-4x3">
                    <Image
                      src={profileImage}
                      fluid
                      className="w-100 h-100 object-fit-cover rounded"
                    />
                  </div>
                </Card>
              </Col>
            ))}
          </Row>
          <div className="d-flex justify-content-center mt-5">
            <Button
              href="/favorites"
              variant="brown"
              size="md"
              className="px-4 py-2 mb-4"
            >
              View More
            </Button>
          </div>
        </Container>
      </div>


      <div className="py-3 border-top backgroundCustom">
        <Title className="custTitle text-center mb-5 fs-3 fs-sm-2 fs-md-1">
          Your Reviews
        </Title>
        <Container className="pt-4">
          <Row className="g-3 g-md-4 justify-content-center">
            {[
              {
                painting: 'Starry Night',
                rating: 5,
                comment: 'Absolutely stunning! The colors are mesmerizing.',
                reviewer: 'Amina S.',
              },
              {
                painting: 'Mona Lisa',
                rating: 4,
                comment: 'Iconic piece. Loved seeing it in person!',
                reviewer: 'John D.',
              },
              {
                painting: 'The Scream',
                rating: 4,
                comment: 'Very emotional and impactful artwork.',
                reviewer: 'Emily R.',
              },
            ].map((review, idx) => (
              <Col key={idx} xs={11} sm={6} md={4} className="mb-5 mb-md-0">
                <Card className="border-0 shadow-sm text-center h-100 py-4 position-relative">
                  <div
                    className={`
              circleCustom
              position-absolute top-0 start-50 translate-middle
              rounded-circle text-white
              d-flex align-items-center justify-content-center
              shadow ${styles.circleSize}
            `}
                  >
                    {review.reviewer.charAt(0)}
                  </div>

                  <Card.Body className="d-flex flex-column justify-content-between mt-4">
                    <div className="mb-3">
                      {Array.from({ length: review.rating }).map((_, i) => (
                        <span key={i} className="text-warning">&#9733;</span>
                      ))}
                      {Array.from({ length: 5 - review.rating }).map((_, i) => (
                        <span key={i} className="text-muted">&#9733;</span>
                      ))}
                    </div>

                    <Card.Title className="fw-bold mb-3">{review.painting}</Card.Title>

                    <Card.Text className="fst-italic mb-4 px-3">
                      "{review.comment}"
                    </Card.Text>

                    <Label className="fw-bold text-muted mb-0 fs-6">
                      {review.reviewer}
                    </Label>
                  </Card.Body>
                </Card>
              </Col>
            ))}
          </Row>
        </Container>
        <div className="d-flex justify-content-center mt-3 mt-md-5">
          <Button
            href="/reviews"
            variant="brown"
            size="md"
            className="px-4 py-2 mb-4"
          >
            View All Reviews
          </Button>
        </div>
      </div>
    </>
  );
};

export default ProfilePage;
