import React from 'react';
import { Col, Row } from 'react-bootstrap';
import TitleText from '../../common/sectionTitle/SectionTitle';
import StatNumber from '../../common/StatNumber';
import Label from '../../common/label/Label';

const StatsSection = () => {
  return (
    <div className="stats-section-wrapper">
      <Row className="sameEdit align-items-center text-center justify-content-center gap-2 mx-0 w-100 py-5">
        <Col md={2} className="text-md-start text-center mb-4 mb-md-0 px-0">
          <TitleText>
            Museum in<br />numbers
          </TitleText>
        </Col>

        {[
          { number: '10+', label: 'years of experience' },
          { number: '60+', label: 'visits' },
          { number: '2345+', label: 'paintings' },
          { number: '10+', label: 'locations' }
        ].map((item, idx) => (
          <Col key={idx} md={2} className="px-0">
            <div className="stats-bar mx-auto mb-2" />
            <StatNumber>{item.number}</StatNumber>
            <Label>{item.label}</Label>
          </Col>
        ))}
      </Row>
    </div>
  );
};

export default StatsSection;