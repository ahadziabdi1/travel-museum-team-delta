import React, { useEffect, useState } from "react";
import { Container, Row, Col } from "react-bootstrap";
import MuseumCard from "@/components/museumSection/museumCard/MuseumCard";
import PaginationComponent from "@components/common/paginationComponent/PaginationComponent";
import axios from 'axios';
import Title from "@/components/common/title/Title";
import { useSearchParams } from "react-router-dom";

const MuseumsPage = () => {
  const [museums, setMuseums] = useState([]);
  const [totalMuseums, setTotalMuseums] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchParams, setSearchParams] = useSearchParams();

  const initialPage = parseInt(searchParams.get('page')) || 1;
  const [currentPage, setCurrentPage] = useState(initialPage);

  const museumsPerPage = 5;

  useEffect(() => {
    const fetchMuseums = async () => {
      setLoading(true);
      try {
        const response = await axios.get(`http://localhost:5050/api/museums?page=${currentPage}&limit=${museumsPerPage}`);
        setMuseums(response.data.data);
        setTotalMuseums(response.data.total);
        setLoading(false);
      } catch (err) {
        setError(err.message);
        setLoading(false);
      }
    };
    fetchMuseums();
  }, [currentPage]);

  const handlePageChange = (page) => {
    setCurrentPage(page);
    const newSearchParams = new URLSearchParams(searchParams);
    newSearchParams.set('page', page);
    setSearchParams(newSearchParams);
  };

  const totalPages = Math.ceil(totalMuseums / museumsPerPage);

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
            <Title className="text-color fs-1">In collaboration with</Title>
          </Col>
        </Row>
        <Row className="g-4">
          {Array.isArray(museums) && museums.map((museum, index) => (
            <Col key={index} xs={12}>
              <MuseumCard
                id={museum.museum_id}
                name={museum.museum_name}
                location={museum.museum_location}
                image={museum.museumPic_url}
                currentPage={currentPage} // Pass current page to MuseumCard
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
            setCurrentPage={handlePageChange}
          />
        </div>
      )}
    </Container>
  );
};

export default MuseumsPage;