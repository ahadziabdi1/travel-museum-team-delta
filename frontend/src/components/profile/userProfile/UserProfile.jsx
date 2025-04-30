import React from 'react';
import { Container, Row, Col, Image, Card } from 'react-bootstrap';
import user from '../../../data/User';
import profileImage from '../../../assets/images/Profile.jpg';
import ProfileField from '../../common/ProfileField';
import Button from '../../common/button/Button';
import Title from '../../common/Title';

const UserProfile = () => {
  return (
    <Container className="px-3 px-md-5 d-flex justify-content-center">
      <div className="profile-wrapper w-100" >
        <div className="text-center mb-4">
          <Title>Profile</Title>
        </div>

        <Card className="profile-card shadow">
          <Row className="gy-4 flex-column flex-md-row align-items-start">

            {/* Profile Image */}
            <Col
              xs={12}
              md={4}
              className="d-flex justify-content-start justify-content-md-center"
            >
              <Image
                src={profileImage}
                alt="Profile"
                className="profile-image"
              />
            </Col>

            {/* Profile Info */}
            <Col
              xs={12}
              md={8}
              className="d-flex flex-column justify-content-center pt-md-3"
            >
              <ProfileField
                label="Name:"
                value={<div className="profile-value-box">{user.name}</div>}
              />
              <ProfileField
                label="Email:"
                value={<div className="profile-value-box">{user.email}</div>}
              />
            </Col>
          </Row>

          {/* Edit Button */}
          <div className="edit-button-bottom">
            <Button variant="secondary" className="custom-edit-button">
              Edit Profile
            </Button>
          </div>
        </Card>
      </div>
    </Container>
  );
};

export default UserProfile;
