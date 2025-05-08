import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { Container, Row, Col, Image, Card, Spinner, Alert } from "react-bootstrap";
import PlainCard from "@/components/common/plainCard/PlainCard";
import HorizontalScrollGallery from "@/components/horizontalScrollGallery/HorizontalScrollGallery";

const ArtistDetails = () => {
    const { artist_id } = useParams();
    const [artist, setArtist] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchArtist = async () => {
            try {
                const response = await fetch(`http://localhost:5050/api/artists/${artist_id}`);
                if (!response.ok) throw new Error("Failed to fetch artist data");
                const data = await response.json();
                setArtist(data);
            } catch (err) {
                setError(err.message);
            } finally {
                setLoading(false);
            }
        };

        fetchArtist();
    }, [artist_id]);

    if (loading) {
        return (
            <Container className="text-center p-5">
                <Spinner animation="border" />
            </Container>
        );
    }

    if (error) {
        return (
            <Container className="p-5">
                <Alert variant="danger">Error: {error}</Alert>
            </Container>
        );
    }

    if (!artist) {
        return (
            <Container className="p-5 text-center">
                <Card>
                    <Card.Body>
                        <Card.Title>Artist not found</Card.Title>
                    </Card.Body>
                </Card>
            </Container>
        );
    }

    const [firstName, ...lastNameParts] = artist.artist_name.split(" ");
    const lastName = lastNameParts.join(" ");

    const paintings = artist?.paintings?.map(p => ({
        id: p.painting_id,
        imageUrl: p.paintingPic_url,
        title: p.painting_title || 'Untitled',
    })) || [];

    return (
        <Container fluid className="px-0">
            <Container className="d-flex align-items-center justify-content-center py-3 py-md-5">
                <Row className="justify-content-center text-center w-100">
                    <Col xs={12} md={10} lg={8}>
                        <Card.Body className="px-2 px-md-0">
                            <Card.Text className="text-muted fs-6 fs-md-5">
                                {artist.birth_year} {artist.death_year ? `- ${artist.death_year}` : ""}
                            </Card.Text>
                            <Card.Title className="fw-bold mb-3 mb-md-4 display-4 display-md-1 dark-text">
                                {firstName} <div style={{ display: "inline-block" }}>{lastName}</div>                            
                                </Card.Title>
                            <div className="d-flex justify-content-center">
                                <Image
                                    src={artist.artistPic_url}
                                    alt={artist.artist_name}
                                    className="rounded-circle mx-auto shadow artist-image"
                                    fluid
                                />
                            </div>
                        </Card.Body>
                    </Col>
                </Row>
            </Container>
            <Row>
                <Col xs={12}>
                    <Card className="w-100 p-5 border-0 shadow-sm bg-light dark-text">
                        <Card.Body className="d-flex justify-content-center">
                            <Col xs={12} md={8} lg={8}>
                                <Card.Title className="mb-3 fs-2 text-center">Biography</Card.Title>
                                <Card.Text>{artist.biography}</Card.Text>
                            </Col>
                        </Card.Body>
                    </Card>
                </Col>
            </Row>
            <PlainCard className="w-100 p-3 p-md-5 border-0 shadow-sm mt-3 mt-md-5">
                <Card.Body>
                    <Card.Title className="mb-3 mb-md-4 fs-3 fs-md-2">Paintings</Card.Title>
                    <HorizontalScrollGallery
                        items={paintings}
                        renderItem={(item) => (
                            <Link to={`/paintings/${item.id}`} className="text-decoration-none">
                                <div className="ratio ratio-4x3 overflow-hidden rounded-3">
                                    <Image
                                        src={item.imageUrl}
                                        alt={item.title}
                                        fluid
                                        className="w-100 h-100 object-fit-cover"
                                    />
                                </div>
                            </Link>
                        )}
                    />
                </Card.Body>
            </PlainCard>
        </Container>
    );
};

export default ArtistDetails;