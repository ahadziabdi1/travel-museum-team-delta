import React from "react";
import { useParams } from "react-router-dom";
import { artistData } from "../../../data/ArtistsData";
import { Container, Card, Row, Col, Image } from "react-bootstrap";
import { FaPaintBrush } from "react-icons/fa";


const ArtistDetails = () => {
    const { artist_id } = useParams();
    const artist = artistData.find((a) => a.artist_id === parseInt(artist_id));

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
                    <Col xs={12} md={5}>
                        <Card.Body className="p-0">
                            <div className="ratio ratio-1x1 overflow-hidden">
                                <Image
                                    src={artist.imageUrl}
                                    alt={artist.name}
                                    fluid
                                    className="object-fit-cover rounded-3"
                                />
                            </div>
                        </Card.Body>
                    </Col>
                    <Col xs={12} md={7} className="ps-md-3">
                        <Card.Title className="fs-4 fw-bold mb-3">{artist.name}</Card.Title>
                        <Card.Text className="text-muted small">
                            Born: {`${artist.birthDate}`}
                        </Card.Text>

                        {artist.deathDate && (
                            <Card.Text className="text-muted small">
                                Death: {`${artist.deathDate}`}
                            </Card.Text>
                        )}

                        <Card.Text className="dark-text">
                            Nationality: {`${artist.nationality}`}
                        </Card.Text>

                        <Card.Text className="dark-text">
                  {artist.biography}
                        </Card.Text>
                    </Col>
                </Row>
            </Card>

            {/* Notable Works */}
            <Card className="shadow-lg p-3 border-0">
                <Card.Body>
                    <Card.Title className="fs-4 d-flex align-items-center gap-2 mb-4">
                        <FaPaintBrush /> Notable Works
                    </Card.Title>
                    <Row xs={1} md={2} lg={3} className="g-4">
                        {artist.paintings.map((painting) => (
                            <Col key={painting.id}>
                                <Card className="h-100 shadow-sm border-0">
                                    <Card.Img
                                        variant="top"
                                        src={painting.imageUrl}
                                        alt={painting.title}
                                        style={{ height: "200px", objectFit: "cover" }}
                                    />
                                    <Card.Body>
                                        <Card.Title>{painting.title}</Card.Title>
                                        <Card.Subtitle className="text-muted small mb-2">
                                            {painting.year}
                                        </Card.Subtitle>
                                        <Card.Text className="small">
                                            {painting.description}
                                        </Card.Text>
                                    </Card.Body>
                                </Card>
                            </Col>
                        ))}
                    </Row>
                </Card.Body>
            </Card>
        </Container>
    );
};

export default ArtistDetails;
