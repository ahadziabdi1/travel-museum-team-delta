import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';
import TitleText from './common/SectionTitle'; 
import StatNumber from './common/StatNumber';
import StatLabel from './common/StatLabel';

const StatsSection = () => {
  return (
    <Container className="my-5 py-5 border-top border-bottom">
      <Row className="custom-edit align-items-center text-center justify-content-between">
        
        <Col md={2} className="text-md-start text-center mb-4 mb-md-0">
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
          <Col key={idx} md={2}>
            <div className="stats-bar mx-auto mb-2" />
            <StatNumber>{item.number}</StatNumber>
            <StatLabel>{item.label}</StatLabel>
          </Col>
        ))}
      </Row>
    </Container>
  );
};

export default StatsSection;
