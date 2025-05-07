import React from 'react';
import { Card, Row, Col, Image, Container } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';
import exhibitions from '../../../data/UserReviewData';
import Button from '../../common/button/Button';
import Title from '../../common/Title';

const renderStars = (count) => (
  <div className="d-flex gap-1 stars">
    {[...Array(5)].map((_, i) => (
      <span key={i} className={i < count ? 'star-filled' : 'star-empty'}>★</span>
    ))}
  </div>
);

const ProfileReview = () => {
  const navigate = useNavigate();

  return (
    <Container className="px-4 px-md-5 d-flex justify-content-center">
      <div className="review-wrapper w-100">
        <div className="text-center mb-4">
          <Title>Your Reviews</Title>
        </div>

        <div className="cards">
          {exhibitions.map((review) => (
            <Card key={review.id} className="review-card shadow-sm card p-4">
              <Row className="g-3 h-100">
                <Col md={4} className="image-container d-flex align-items-start justify-content-start">
                  <Image
                    src={review.images[0]}
                    alt={review.name}
                    className="rounded review-image"
                  />
                </Col>

                <Col md={8} className="d-flex flex-column justify-content-between">
                  <div>
                    <div className="d-flex justify-content-between align-items-start mb-2">
                      <div className="fw-bold review-title">{review.name}</div>
                      {renderStars(review.rating)}
                    </div>
                    <div className="text-muted review-text">{review.reviewText}</div>
                  </div>

                  <div className="d-flex justify-content-end mt-auto">
                    <Button
                      className="viewMoreBtn"
                      onClick={() => navigate(`/views/exhibitions/${review.id}`)}
                    >
                      View More
                    </Button>
                  </div>
                </Col>
              </Row>
            </Card>
          ))}
        </div>
      </div>
    </Container>
  );
};

export default ProfileReview;
