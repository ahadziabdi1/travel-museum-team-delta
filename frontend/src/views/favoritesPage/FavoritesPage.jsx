import React, { useEffect, useState } from "react";
import { useFavorites } from "@/hooks/useFavorites";
import { getCurrentUser, isLoggedIn } from "@/data/auth";
import { Card, Container, Row, Col, Spinner, Alert } from "react-bootstrap";
import { useNavigate } from "react-router-dom";
import PageTitle from "@/components/common/PageTitle";
import { BsBookmarkFill, BsBookmark } from "react-icons/bs";

const FavoritesPage = () => {
    const navigate = useNavigate();
    const [userId, setUserId] = useState(null);
    const [hoveredId, setHoveredId] = useState(null);

    useEffect(() => {
        if (isLoggedIn()) {
            const user = getCurrentUser();
            setUserId(user?.id);
        } else {
            navigate('/login', { state: { from: '/favorites' } });
        }
    }, [navigate]);

    const { favorites, loading, error, removeFavorite } = useFavorites(userId);

    const handleBookmarkClick = (paintingId) => {
        removeFavorite(paintingId);
    };

    if (!userId || loading) {
        return (
            <Container className="text-center mt-5">
                <Spinner animation="border" role="status" />
                <div>Loading your favorites...</div>
            </Container>
        );
    }

    if (error) {
        return (
            <Container className="mt-5">
                <Alert variant="danger">
                    <Alert.Heading>Error loading favorites</Alert.Heading>
                    <div>{error.message}</div>
                    <div>Please try again later.</div>
                </Alert>
            </Container>
        );
    }

    return (
        <Container fluid className="pt-3 pb-3">
            <Row className="m-2 mb-3">
                <PageTitle>Your Favorite Paintings</PageTitle>
            </Row>
            {favorites.length === 0 ? (
                <Alert variant="info">
                    You haven't added any favorites yet.
                </Alert>
            ) : (
                <Row xs={1} sm={2} md={3} lg={4} className="g-4 px-3">
                    {favorites.map((painting) => (
                        <Col key={painting.id}>
                            <Card className="favorites-image-wrapper position-relative w-100 border-0">
                                <Card.Img
                                    src={painting.imageUrl}
                                    alt={painting.title}
                                    className="position-absolute top-0 start-0 w-100 h-100 object-fit-cover"
                                />
                            </Card>
                            <Card.Body className="d-flex align-items-center px-1 pt-2">
                                <Card.Title className="fs-5 mb-0 dark-text me-2">
                                    {painting.title}
                                </Card.Title>
                                <div
                                    className="ms-auto"
                                    onMouseEnter={() => setHoveredId(painting.id)}
                                    onMouseLeave={() => setHoveredId(null)}
                                >
                                    {hoveredId === painting.id ? (
                                        <BsBookmark
                                            color="#FFD700"
                                            className="cursor-pointer"
                                            onClick={() => handleBookmarkClick(painting.id)}
                                        />
                                    ) : (
                                        <BsBookmarkFill
                                            color="#FFD700"
                                            className="cursor-pointer"
                                            onClick={() => handleBookmarkClick(painting.id)}
                                        />
                                    )}
                                </div>

                            </Card.Body>
                        </Col>
                    ))}
                </Row>
            )}
        </Container>
    );
};

export default FavoritesPage;
