import React from 'react';
import PropTypes from 'prop-types';
import Label from './Label';
import { Row, Col } from 'react-bootstrap';

const ProfileField = ({ label, value }) => (
  <Row className="mb-3">
    <Col xs={12} className="profile-label text-start">
      <Label>{label}</Label>
    </Col>
    <Col xs={12}>
      {value}
    </Col>
  </Row>
);

ProfileField.propTypes = {
  label: PropTypes.string.isRequired,
  value: PropTypes.node.isRequired,
};

export default ProfileField;
