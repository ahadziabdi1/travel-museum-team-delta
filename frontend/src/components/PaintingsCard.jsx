import React from "react";
import { Row, Col, Card } from "react-bootstrap";
import IconImageClick from "./common/IconImageClick";
import PaintingTitle from "./common/PaintingTitle";

const PaintingsCard = ({ imageSrc, title, artist, description, location }) => {
    return (
        <Card className="border-0 shadow-sm p-3 painting_card">
            <Row className="align-items-center">
                {/* Image Section */}
                <Col xs={12} md={3} className="text-center">
                    <Card.Img src={imageSrc} className="img-fluid rounded painting_picture" />
                </Col>

                {/* Text Section */}
                <Col xs={12} md={8}>
                    <Card.Body>
                    <PaintingTitle className="painting-title-container">
                        <a href="#">{title}</a>
                        <Col md={1} className="icon-wrapper">
                            <div className="icon-container" onClick={() => console.log("Clicked!")}>
                                <IconImageClick iconClass="bookmark"/> 
                            </div>
                        </Col>
                    </PaintingTitle>

                        <p className="painting_artist">{artist}</p>
                        <p className="painting_description">{description}</p>
                        <p className="painting_location">{location}</p>
                    </Card.Body>
                </Col>
            </Row>
        </Card>
    );
};

export default PaintingsCard;
