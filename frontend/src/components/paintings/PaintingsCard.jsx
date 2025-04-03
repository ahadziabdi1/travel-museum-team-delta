import React, { useState } from "react";
import { Card, Button, Modal } from "react-bootstrap";

const PaintingsCard = ({ imageSrc, title, artist, description, location }) => {
    

    return (
        <>
            <Card className="painting_card border-0 shadow-sm">
                <div className="painting_card_inner">
                    <Card.Img src={imageSrc} className="img-fluid painting_picture" />
                    <Card.Body className="text-center">
                        <Card.Title className="painting_title">{title}</Card.Title>
                    </Card.Body>
                    <div className="overlay">
                        <Button variant="dark" className="view-details-btn">View Details</Button>
                    </div>
                </div>
            </Card>
            
            
        </>
    );
};

export default PaintingsCard;
