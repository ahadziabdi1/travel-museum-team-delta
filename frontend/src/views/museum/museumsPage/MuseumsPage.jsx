import React, { useEffect, useState } from "react";
import { Container, Row, Col } from "react-bootstrap";
import MuseumCard from "@components/museumSection/museumCard";
import PaginationComponent from "@components/common/paginationComponent/PaginationComponent";
import axios from 'axios';

const MuseumsPage = () => {
  const [museums, setMuseums] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const museumsPerPage = 5;

  useEffect(() => {
    axios
      .get("http://localhost:5050/api/museums")
      .then((response) => {
        setMuseums(response.data);
        console.log("Received:", response.data);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, []);


  const indexOfLastMuseum = currentPage * museumsPerPage;
  const indexOfFirstMuseum = indexOfLastMuseum - museumsPerPage;
  const currentMuseums = Array.isArray(museums)
    ? museums.slice(indexOfFirstMuseum, indexOfLastMuseum)
    : [];

  const totalPages = Math.ceil(museums.length / museumsPerPage);

  if (loading) {
    return <div>Loading...</div>;
  }

  if (error) {
    return <div>Error: {error}</div>;
  }

  return (
    <Container fluid className="pt-3 pb-5">
      <div className="centered-content">
        <Row className="mb-3">
          <Col>
            <div className="text-color fs-1">In collaboration with</div>
          </Col>
        </Row>

        <Row className="g-4">
          {Array.isArray(currentMuseums) && currentMuseums.map((museum, index) => (
            <Col key={index} xs={12}>
              <MuseumCard
                id={museum.museum_id}
                name={museum.museum_name}
                location={museum.museum_location}
                image={museum.museumPic_url}
              />
            </Col>
          ))}
        </Row>
      </div>

      {totalPages > 1 && (
        <div className="w-100 d-flex justify-content-center mt-3 mt-sm-4">
          <PaginationComponent
            totalPages={totalPages}
            currentPage={currentPage}
            setCurrentPage={setCurrentPage}
          />
        </div>
      )}
    </Container>
  );
};

export default MuseumsPage;
