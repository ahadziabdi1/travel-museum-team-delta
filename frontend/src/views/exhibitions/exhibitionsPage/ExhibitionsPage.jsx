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
import { debounce } from "lodash";
import { useSearchParams } from "react-router-dom";
import { normalizeUrl } from "@/utils/normalizeUrl";


const ExhibitionsPage = () => {
  const [exhibitions, setExhibitions] = useState([]);
  const [selectedFilter, setSelectedFilter] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [totalPages, setTotalPages] = useState(1);
  const [placeholderText, setPlaceholderText] = useState("Search exhibitions");

  const [searchParams, setSearchParams] = useSearchParams();
  const initialPage = parseInt(searchParams.get('page')) || 1;
  const [currentPage, setCurrentPage] = useState(initialPage);

  const exhibitionsPerPage = 5;
  const filters = ["All", "Past", "Ongoing", "Upcoming"];
  const socketRef = useRef(null);


  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth == 768) {
        setPlaceholderText("Search...");
      } else {
        setPlaceholderText("Search exhibitions");
      }
    };

    handleResize();
    window.addEventListener("resize", handleResize);

    return () => window.removeEventListener("resize", handleResize);
  }, []);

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

    socketRef.current.on("exhibitionCreated", (newExhibition) => {
      setExhibitions((prev) => [newExhibition, ...prev]);
    });

    socketRef.current.on("exhibitionUpdated", (updatedExhibition) => {
      setExhibitions((prev) =>
        prev.map((ex) =>
          ex.exhibition_id === updatedExhibition.exhibition_id
            ? updatedExhibition
            : ex
        )
      );
    });

    socketRef.current.on("exhibitionPublished", (publishedExhibition) => {
      setExhibitions((prev) =>
        prev.map((ex) =>
          ex.exhibition_id === publishedExhibition.exhibition_id
            ? { ...ex, published: true }
            : ex
        )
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

  const handleSearchDebounced = useRef(
    debounce((value) => {
      setSearchQuery(value);
      setCurrentPage(1);
    }, 700)
  ).current;

  useEffect(() => {
    return () => {
      handleSearchDebounced.cancel();
    };
  }, []);

  const handleSearchChange = (value) => {
    handleSearchDebounced(value);
  };

  const handlePageChange = (page) => {
    setCurrentPage(page);
    const newSearchParams = new URLSearchParams(searchParams);
    newSearchParams.set('page', page);
    setSearchParams(newSearchParams);
  };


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
            onChange={handleSearchChange}
            placeholder={placeholderText}
          />
        </Col>
      </Row>

      {error ? (
        <Container className="mt-5">
          <Alert variant="danger">{error}</Alert>
        </Container>
      ) : (
        <>
          <div className="w-100 px-0 px-sm-2 px-md-3 position-relative">
            {loading && (
              <div className="position-absolute top-0 start-0 w-100 h-100 d-flex justify-content-center align-items-center bg-white bg-opacity-75 z-1">
                <Spinner animation="border" />
              </div>
            )}
            {exhibitions.length > 0 ? (
              exhibitions.map((exhibition) => (
                <ExhibitionBlock
                  key={exhibition.exhibition_id}
                  id={exhibition.exhibition_id}
                  images={
                    Array.isArray(exhibition.images)
                      ? exhibition.images.map(normalizeUrl)
                      : []
                  }                  
                  name={exhibition.exhibition_name}
                  date={`${exhibition.start_date.slice(0, 10).replace(/-/g, '/')} - ${exhibition.end_date.slice(0, 10).replace(/-/g, '/')}`}
                  description={exhibition.exhibition_description}
                  onDelete={deleteExhibition}
                />
              ))
            ) : (
              !loading && (
                <div className="dark-text text-center my-5 text-muted fs-5">
                  No exhibitions found.
                </div>
              )
            )}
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
        </>
      )}
    </Container>
  );
};

export default ExhibitionsPage;
