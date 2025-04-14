import React, { useEffect, useRef, useState } from "react";
import { useParams } from "react-router-dom";
import { artistData } from "@data/ArtistsData";
import { Container, Card, Row, Col, Image } from "react-bootstrap";

const ArtistDetails = () => {
    const { artist_id } = useParams();
    const artist = artistData.find((a) => a.artist_id === parseInt(artist_id));

    const [visiblePaintings, setVisiblePaintings] = useState(9);
    const loadMoreRef = useRef(null);

    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                const entry = entries[0];

                if (entry.isIntersecting && visiblePaintings < artist.paintings.length) {
                    setVisiblePaintings((prev) => Math.min(prev + 3, artist.paintings.length));
                }
            },
            {
                root: null,
                rootMargin: "0px",
                threshold: 1.0,
            }
        );

        const currentRef = loadMoreRef.current;
        if (currentRef) {
            observer.observe(currentRef);
        }

        return () => {
            if (currentRef) {
                observer.unobserve(currentRef);
            }
        };
    }, [visiblePaintings, artist.paintings.length]);

    if (!artist) {
        return (
            <Container className="py-5">
                <Card className="shadow-sm">
                    <Card.Body>
                        <Card.Text className="text-center">Artist not found</Card.Text>
                    </Card.Body>
                </Card>
            </Container>
        );
    }

    return (
        <Container className="py-5">
            <Card className="shadow-lg mb-4 p-3">
                <Row className="g-4">
                    <Col xs={12} lg={5}>
                        <div className="ratio ratio-1x1 overflow-hidden rounded-3">
                            <Image
                                src={artist.imageUrl}
                                alt={artist.name}
                                fluid
                                className="w-100 h-100 object-fit-cover"
                            />
                        </div>
                    </Col>
                    <Col xs={12} lg={7}>
                        <Card.Title className="fs-4 fw-bold mb-3">{artist.name}</Card.Title>
                        <Card.Text className="text-muted small">Born: {artist.birthDate}</Card.Text>
                        {artist.deathDate && (
                            <Card.Text className="text-muted small">Death: {artist.deathDate}</Card.Text>
                        )}
                        <Card.Text className="dark-text">Nationality: {artist.nationality}</Card.Text>
                        <Card.Text className="dark-text">{artist.biography}</Card.Text>
                    </Col>
                </Row>
            </Card>

            <Card className="p-3 w-100 gallery-bg rounded-3 shadow-lg">
                <Card.Title className="fw-bold fs-4 d-flex align-items-center w-100 dark-text ps-0">Paintings</Card.Title>
                <Row xs={1} md={2} lg={3} className="g-4">
                    {artist.paintings.slice(0, visiblePaintings).map((painting) => (
                        <Col key={painting.id}>
                            <Card className="h-100 shadow-sm border-0">
                                <div className="ratio ratio-4x3 overflow-hidden rounded-3">
                                    <Image
                                        src={painting.imageUrl}
                                        alt={painting.title}
                                        className="w-100 h-100 object-fit-cover"
                                        fluid
                                    />
                                </div>
                            </Card>
                        </Col>
                    ))}
                </Row>
                <div ref={loadMoreRef} />
            </Card>
        </Container>
    );
};

export default ArtistDetails;
