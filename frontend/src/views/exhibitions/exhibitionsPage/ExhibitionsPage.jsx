import React, { useEffect, useState, useCallback, useRef } from "react";
import ExhibitionBlock from "@components/exhibition/exhibitionBlock/ExhibitionBlock";
import {
  Button,
  ButtonGroup,
  Row,
  Col,
  Container,
  Spinner,
  Alert,
} from "react-bootstrap";
import SearchBar from "@components/common/searchBar/SearchBar";
import PaginationComponent from "@components/common/paginationComponent/PaginationComponent";
import axios from "axios";
import { io } from "socket.io-client";

const ExhibitionsPage = () => {
  const [exhibitions, setExhibitions] = useState([]);
  const [selectedFilter, setSelectedFilter] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [totalPages, setTotalPages] = useState(1);

  const exhibitionsPerPage = 5;
  const filters = ["All", "Past", "Ongoing", "Upcoming"];

  const socketRef = useRef(null);

  const fetchData = useCallback(async () => {
    setLoading(true);
    try {
      const res = await axios.get("http://localhost:5050/api/exhibitions", {
        params: {
          page: currentPage,
          limit: exhibitionsPerPage,
          filter: selectedFilter === "All" ? undefined : selectedFilter,
          search: searchQuery || undefined,
        },
      });
      setExhibitions(res.data.exhibitions);
      setTotalPages(res.data.totalPages);
      setLoading(false);
    } catch {
      setError("Failed to load exhibitions");
      setLoading(false);
    }
  }, [currentPage, selectedFilter, searchQuery]);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  useEffect(() => {
    socketRef.current = io("http://localhost:5050");

    socketRef.current.on("exhibitionDeleted", (deletedId) => {
      setExhibitions((prev) =>
        prev.filter((ex) => ex.exhibition_id !== parseInt(deletedId))
      );
    });

    return () => {
      socketRef.current.disconnect();
    };
  }, []);

  const deleteExhibition = async (id) => {
    try {
      await axios.delete(`http://localhost:5050/api/exhibitions/${id}`);
    } catch (error) {
      console.error("Failed to delete exhibition", error);
    }
  };

  if (loading) {
    return (
      <div className="text-center my-5">
        <Spinner animation="border" />
      </div>
    );
  }

  if (error) {
    return (
      <Container className="mt-5">
        <Alert variant="danger">{error}</Alert>
      </Container>
    );
  }

  return (
    <Container className="d-flex flex-column align-items-center justify-content-center px-3 px-sm-4 px-md-5">
      <Row className="align-items-center mt-3 mt-sm-4 mb-3 mb-sm-4 w-100 justify-content-between">
        <Col xs={12} md="auto" className="px-0 px-sm-2 px-md-3 mb-3 mb-md-0">
          <ButtonGroup className="d-flex flex-wrap gap-1">
            {filters.map((filter) => (
              <Button
                key={filter}
                onClick={() => {
                  setSelectedFilter(filter);
                  setCurrentPage(1);
                }}
                variant="custom"
                className={`fw-medium border-0 transition dark-text cursor-pointer text-center px-2 px-sm-3 py-1 py-sm-2 ${selectedFilter === filter
                    ? "filterActive dark-text rounded-0 pb-1"
                    : ""
                  }`}
              >
                {filter}
              </Button>
            ))}
          </ButtonGroup>
        </Col>

        <Col xs={12} md={4} lg={4} className="px-0 px-sm-2 px-md-3">
          <SearchBar
            className="w-100"
            onSearch={(query) => {
              setSearchQuery(query);
              setCurrentPage(1);
            }}
            onChange={(query) => setSearchQuery(query)}
          />
        </Col>
      </Row>

      <div className="w-100 px-0 px-sm-2 px-md-3">
        {exhibitions.length > 0 ? (
          exhibitions.map((exhibition) => (
            <ExhibitionBlock
              key={exhibition.exhibition_id}
              id={exhibition.exhibition_id}
              images={exhibition.images}
              name={exhibition.exhibition_name}
              date={`${exhibition.start_date.slice(0, 10)} - ${exhibition.end_date.slice(0, 10)}`}
              description={exhibition.exhibition_description}
              onDelete={deleteExhibition}
            />
          ))
        ) : (
          <div className="dark-text text-center my-5 text-muted fs-5">
            No exhibitions found.
          </div>
        )}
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

export default ExhibitionsPage;
