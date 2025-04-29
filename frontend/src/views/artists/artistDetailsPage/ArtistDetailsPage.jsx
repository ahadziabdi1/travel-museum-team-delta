import React from "react";
import { useParams } from "react-router-dom";
import { artistData } from "@data/ArtistsData";
import { Container, Row, Col, Image, Card } from "react-bootstrap";
import PlainCard from "@/components/common/plainCard/PlainCard";
import HorizontalScrollGallery from "@/components/horizontalScrollGallery/HorizontalScrollGallery";

const ArtistDetails = () => {
    const { artist_id } = useParams();
    const artist = artistData.find((a) => a.artist_id === parseInt(artist_id));
    const [firstName, ...lastNameParts] = artist.name.split(' ');
    const lastName = lastNameParts.join(' ');


    if (!artist) {
        return (
            <Container fluid className="p-3 p-md-5">
                <Row className="justify-content-center">
                    <Col xs={12} md={8} className="text-center">
                        <Card className="p-3 p-md-4 shadow-sm">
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
        <Container fluid className="px-0">
            <Container className="d-flex align-items-center justify-content-center py-3 py-md-5">
                <Row className="justify-content-center text-center w-100">
                    <Col xs={12} md={10} lg={8}>
                        <Card.Body className="px-2 px-md-0">
                            <Card.Text className="text-muted fs-6 fs-md-5">
                                {artist.birthDate} {artist.deathDate ? `- ${artist.deathDate}` : ''}
                            </Card.Text>
                            <Card.Title className="fw-bold mb-3 mb-md-4 display-4 display-md-1">
                                {firstName} <span className="d-inline-block">{lastName}</span>
                            </Card.Title>
                            <div className="d-flex justify-content-center">
                                <Image
                                    src={artist.imageUrl}
                                    alt={artist.name}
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
                        items={[...artist.paintings, ...artist.paintings, ...artist.paintings]}
                    />
                </Card.Body>
            </PlainCard>
        </Container>
    );
};

export default ArtistDetails;