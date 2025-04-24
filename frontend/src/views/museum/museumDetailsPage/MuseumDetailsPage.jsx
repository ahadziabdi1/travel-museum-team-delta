import React, { useEffect, useState, useRef } from "react";
import { useParams } from "react-router-dom";
import { Container, Row, Col, Image, Card, Spinner } from "react-bootstrap";
import Title from "@/components/common/Title";
import CustomMap from "@/components/googleMaps/CustomMap";
import Description from "@/components/common/description/Description";
import Label from "@/components/common/Label";
import axios from "axios";

const API_BASE = import.meta.env.VITE_API_BASE_URL || "http://localhost:5050";


function isAbsoluteUrl(url) {
  return /^[a-z][a-z0-9+.-]*:\/\//i.test(url);
}

const MuseumDetailsPage = () => {
  const { id } = useParams();
  const [museum, setMuseum] = useState(null);
  const [loading, setLoading] = useState(true);
  const mapRef = useRef(null);

  const scrollToMap = () => {
    mapRef.current?.scrollIntoView({ behavior: "smooth" });
  };
  useEffect(() => {
    const fetchMuseum = async () => {
      try {
        const res = await axios.get(`${API_BASE}/api/museums/${id}`);
        setMuseum(res.data);
      } catch (error) {
        console.error("Error fetching museum:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchMuseum();
  }, [id]);

  if (loading) {
    return (
      <div className="text-center py-5">
        <Spinner animation="border" />
      </div>
    );
  }

  if (!museum) {
    return <div className="text-center py-5">Museum not found.</div>;
  }
  const heroSrc = museum.museumPic_url
    ? isAbsoluteUrl(museum.museumPic_url)
      ? museum.museumPic_url
      : `${API_BASE}${museum.museumPic_url}`
    : "/placeholder.png"; 

  return (
    <>
      {/* Hero image + title overlay */}
      <Container fluid className="p-0">
        <Row>
          <Col className="position-relative">
            <Image
              src={heroSrc}
              fluid
              className="w-100 museum-hero-img"
            />
            <div className="position-absolute top-50 start-50 translate-middle text-center">
              <div className="mt-6 text-white bg-dark bg-opacity-50 shadow-lg rounded-4 fw-bold px-4 py-2 explore-overlay-text fs-1">
                {museum.museum_name}
                {museum.museum_name}
              </div>
            </div>
          </Col>
        </Row>
      </Container>

      {/* About / Info cards */}
      <Container fluid className="bg-light pt-5 pb-5 px-3 px-md-5">
        <Row className="justify-content-center p-4 text-center">
          <Col lg={12} xl={12}>
            <Row className="gx-5 gy-4 align-items-stretch">
              {/* Description */}
              <Col xs={12} lg={7}>
                <Card className="p-5 bg-white shadow rounded-4 h-100">
                  <Title className="museumDetailName mb-4 text-center">
                    About the Museum
                  </Title>
                  <Description className="text-muted">
                    {museum.museum_description}
                    {museum.museum_description}
                  </Description>
                </Card>
              </Col>

              {/* Details */}
              <Col xs={12} lg={5}>
                <div className="d-flex flex-column gap-3 h-100">
                  {/* Location */}
                  <Card
                    className="p-5 bg-white shadow rounded-3 hover-card h-100 clickable-card"
                    onClick={scrollToMap}
                  >
                    <Label className="fw-semibold mb-2">Location</Label>
                    <Card.Text className="text-muted mb-0">
                      {museum.museum_location}
                      {museum.museum_location}
                    </Card.Text>
                  </Card>

                  {/* Website */}
                  {museum.website ? (
                    <a
                      href={museum.website}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-decoration-none text-reset"
                    >
                      <Card className="p-5 bg-white shadow rounded-3 hover-card h-100">
                        <Label className="fw-semibold mb-2">Website</Label>
                        <Card.Text className="text-muted mb-0">
                          Visit Website
                        </Card.Text>
                      </Card>
                    </a>
                  ) : (
                    <Card className="p-5 bg-white shadow rounded-3 hover-card h-100">
                      <Label className="fw-semibold mb-2">Website</Label>
                      <Card.Text className="text-muted mb-0">
                        Website not available
                      </Card.Text>
                    </Card>
                  )}

                  {/* Contact */}
                  <Card className="p-5 bg-white shadow rounded-3 hover-card h-100">
                    <Label className="fw-semibold mb-2">Contact</Label>
                    <Card.Text className="text-muted mb-0">
                      {museum.contact || "No contact available"}
                      {museum.contact || "No contact available"}
                    </Card.Text>
                  </Card>
                </div>
              </Col>
            </Row>
          </Col>
        </Row>
      </Container>

      {/* Map section */}
      <div ref={mapRef} className="map-container position-relative">
        <div className="position-absolute top-10 start-50 translate-middle-x text-white bg-dark bg-opacity-50 shadow rounded fw-bold px-4 py-2 map-overlay-text fs-4">
          Find me on the map!
        </div>
        <div className="custom-map-wrapper">
          <CustomMap lat={museum.latitude} lng={museum.longitude} />
        </div>
      </div>
    </>
  );
};
export default MuseumDetailsPage;
