import React, { useRef, useEffect } from "react";
import { useParams } from "react-router-dom";
import { artistData } from "@data/ArtistsData";
import { Container, Row, Col, Image, Card } from "react-bootstrap";
import PlainCard from "@/components/common/plainCard/PlainCard";

const ArtistDetails = () => {
    const { artist_id } = useParams();
    const artist = artistData.find((a) => a.artist_id === parseInt(artist_id));
    const [firstName, ...lastNameParts] = artist.name.split(' ');
    const lastName = lastNameParts.join(' ');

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
            <Container className="d-flex align-items-center justify-content-center py-5">
                <Row className="justify-content-center text-center">
                    <Col md="auto">
                        <Card.Body>
                            <Card.Text className="text-muted fs-5">
                                {artist.birthDate} {artist.deathDate ? `- ${artist.deathDate}` : ''}
                            </Card.Text>
                            <Card.Title className="fw-bold mb-4 display-1">
                                {firstName} {lastName}
                            </Card.Title>
                            <Card.Img
                                variant="top"
                                src={artist.imageUrl}
                                alt={artist.name}
                                className="rounded-circle mx-auto mb-3 shadow artist-image"
                            />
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