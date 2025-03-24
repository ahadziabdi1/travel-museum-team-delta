import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import paintings from "../data/Paintings";
import { Container, Row, Col } from "react-bootstrap";

const GalleryGrid = ({ exhibition }) => {
  const navigate = useNavigate();
  const [colsPerRow, setColsPerRow] = useState(4); 

  const updateColsPerRow = () => {
    if (window.innerWidth >= 1200) {
      setColsPerRow(4); 
    } else if (window.innerWidth >= 768) {
      setColsPerRow(3); 
    } else {
      setColsPerRow(2);
    }
  };

  useEffect(() => {
    updateColsPerRow(); 
    window.addEventListener("resize", updateColsPerRow); 

    return () => {
      window.removeEventListener("resize", updateColsPerRow); 
    };
  }, []);

  const handleImageClick = (imageUrl) => {
    const painting = paintings.find((p) => p.image_url === imageUrl);

    if (painting) {
      navigate(`/painting/${painting.painting_id}`);
    } else {
      alert("No details found for this painting.");
    }
  };

  const rows = [];
  for (let i = 0; i < exhibition.images.length; i += colsPerRow) {
    rows.push(exhibition.images.slice(i, i + colsPerRow));
  }

  return (
    <Container className="d-flex justify-content-center">
      <div className="d-flex flex-column justify-content-start mx-auto styleContainer">
        <h2 className="pt-3 pb-3 titleHeader">Paintings</h2>
        {rows.map((row, rowIndex) => (
          <Row key={rowIndex} className="mb-3">
            {row.map((image, colIndex) => (
              <Col key={colIndex}>
                <div
                  className="w-100 h-100 d-flex align-items-center justify-content-center position-relative"
                  onClick={() => handleImageClick(image)}
                >
                  <img
                    src={image}
                    alt={`Exhibition Image ${rowIndex * colsPerRow + colIndex + 1}`}
                    className="w-100 h-100 object-fit-cover"
                  />
                </div>
              </Col>
            ))}
          </Row>
        ))}
        <div className="d-flex justify-content-end mt-3 pb-3">
          <button className="btn viewMoreBtn" onClick={() => navigate(`/all-paintings`)}>View More</button>
        </div>
      </div>
    </Container>
  );
};

export default GalleryGrid;
