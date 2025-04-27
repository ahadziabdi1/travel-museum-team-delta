import React, { useRef, useEffect } from "react";
import { useParams } from "react-router-dom";
import { artistData } from "@data/ArtistsData";
import { Container, Row, Col, Image, Card } from "react-bootstrap";
import PlainCard from "@/components/common/plainCard/PlainCard";

const ArtistDetails = () => {
    const { artist_id } = useParams();
    const artist = artistData.find((a) => a.artist_id === parseInt(artist_id));

    const scrollRef = useRef();

    useEffect(() => {
        const el = scrollRef.current;
        const singleWidth = 300 + 16;

        const handleScroll = () => {
            if (el.scrollLeft >= el.scrollWidth - el.clientWidth - singleWidth) {
                el.scrollLeft = 0;
            }
        };
        el.addEventListener('scroll', handleScroll);
        return () => el.removeEventListener('scroll', handleScroll);
    }, []);

    if (!artist) {
        return (
            <Container fluid className="p-5">
                <Row className="justify-content-center">
                    <Col md={8} className="text-center">
                        <Card className="p-4 shadow-sm">
                            <Card.Body>
                                <Card.Title>Artist not found</Card.Title>
                            </Card.Body>
                        </Card>
                    </Col>
                </Row>
            </Container>
        );
    }

    return (
        <Container fluid className="p-0">
            {/* Artist Info Section */}
            <PlainCard className="mb-5 p-5 border-0 shadow-sm">
                <Row className="align-items-center">
                    <Col lg={6}>
                        <Card.Title className="display-1 fw-bold mb-4 dark-text">{artist.name}</Card.Title>
                        <Card.Text className="mb-2 text-muted fs-5">Nationality: {artist.nationality}</Card.Text>
                        <Card.Text className="mb-2 text-muted fs-5">Born: {artist.birthDate}</Card.Text>
                        {artist.deathDate && (
                            <Card.Text className="mb-2 text-muted fs-5">Death: {artist.deathDate}</Card.Text>
                        )}
                    </Col>
                    <Col lg={6}>
                        <div className="ratio ratio-1x1 rounded-4 overflow-hidden">
                            <Image
                                src={artist.imageUrl}
                                alt={artist.name}
                                fluid
                            />
                        </div>
                    </Col>
                </Row>
            </PlainCard>

            {/* Biography Section */}
            <Card className="w-100 p-5 border-0 shadow-sm bg-light dark-text">
                <Card.Body>
                    <Card.Title className="mb-3 fs-2 text-center">Biography</Card.Title>
                    <Card.Text>{artist.biography}</Card.Text>
                </Card.Body>
            </Card>

            {/* Paintings Section */}
            <PlainCard className="w-100 p-5 border-0 shadow-sm mt-5">
                <Card.Body>
                    <Card.Title className="mb-4 fs-2">Paintings</Card.Title>
                    <div
                        ref={scrollRef}
                        className="d-flex no-scrollbar gap-4 paintings-scroll-container"
                    >
                        {[...artist.paintings, ...artist.paintings, ...artist.paintings].map((painting, idx) => (
                            <div
                                key={painting.id + '-' + idx}
                                className="painting-item"
                            >
                                <div className="ratio ratio-4x3 overflow-hidden rounded-3">
                                    <Image
                                        src={painting.imageUrl}
                                        alt={painting.title}
                                        fluid
                                    />
                                </div>
                            </div>
                        ))}
                    </div>
                </Card.Body>
            </PlainCard>
        </Container>
    );
};

export default ArtistDetails;