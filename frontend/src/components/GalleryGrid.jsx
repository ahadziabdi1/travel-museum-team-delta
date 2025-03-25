import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import paintings from "../data/Paintings";
import { Container, Row, Col, Button, Image } from "react-bootstrap";

const GalleryGrid = ({ exhibition }) => {
  const navigate = useNavigate();
  const [colsPerRow, setColsPerRow] = useState(4);

  const updateColsPerRow = () => {
    setColsPerRow(
      window.innerWidth >= 1200 ? 4 : window.innerWidth >= 768 ? 3 : 2
    );
  };

  useEffect(() => {
    updateColsPerRow();
    window.addEventListener("resize", updateColsPerRow);
    return () => window.removeEventListener("resize", updateColsPerRow);
  }, []);

  const handleImageClick = (imageUrl) => {
    const painting = paintings.find((p) => p.image_url === imageUrl);
    painting
      ? navigate(`/painting/${painting.painting_id}`)
      : alert("No details found for this painting.");
  };

  return (
    <Container className="d-flex justify-content-center">
      <div className="d-flex flex-column justify-content-start mx-auto">
        <h2 className="pt-3 pb-3 titleHeader">Paintings</h2>
        <Row className="w-100 d-flex justify-content-center">
          {exhibition.images.map((image, index) => (
            <Col
              key={index}
              xs={12 / colsPerRow}
              className="mb-3 d-flex justify-content-center"
              onClick={() => handleImageClick(image)}
            >
              <Image
                src={image}
                alt={`Painting ${index + 1}`}
                fluid
                rounded
                className="shadow-sm object-fit-cover painting"
                style={{ cursor: "pointer" }}
              />
            </Col>
          ))}
        </Row>
        <div className="d-flex justify-content-end mt-3 pb-3">
          <Button
            variant="custom"
            className="mt-3 viewMoreBtn"
            onClick={() => navigate(`/all-paintings`)}
          >
            View More
          </Button>
        </div>
      </div>
    </Container>
  );
};

export default GalleryGrid;
