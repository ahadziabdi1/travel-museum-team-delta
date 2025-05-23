import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useFavorites } from '@/hooks/useFavorites';
import { getCurrentUser, isLoggedIn } from '@/data/auth';
import { Card, Container, Row, Col, Spinner, Alert } from 'react-bootstrap';
import PageTitle from '@/components/common/pageTitle/PageTitle';
import { BsBookmarkFill, BsBookmark } from 'react-icons/bs';
import PaginationComponent from '@/components/common/paginationComponent/PaginationComponent';
import { normalizeUrl } from '@/utils/normalizeUrl';


const FAVORITES_PER_PAGE = 20;

const FavoritesPage = () => {
    const navigate = useNavigate();
    const [userId, setUserId] = useState(null);
    const [currentPage, setCurrentPage] = useState(1);
    const [hoveredPainting, setHoveredPainting] = useState(null);
    const [shouldRefetch, setShouldRefetch] = useState(false);

    const {
        favorites,
        loading,
        error,
        removeFavorite,
        totalPages,
        fetchFavorites
    } = useFavorites(userId, currentPage, FAVORITES_PER_PAGE);

    useEffect(() => {
        if (isLoggedIn()) {
            const user = getCurrentUser();
            setUserId(user?.id);
        } else {
            navigate('/login', { state: { from: '/favorites' } });
        }
    }, [navigate]);

    useEffect(() => {
        if (shouldRefetch) {
            fetchFavorites(userId, currentPage, FAVORITES_PER_PAGE);
            setShouldRefetch(false);
        }
    }, [shouldRefetch, fetchFavorites, userId, currentPage]);

    const handleBookmarkClick = async (paintingId) => {
        try {
            await removeFavorite(paintingId);

            // After removing, check if we need to refetch to fill the empty space
            if (favorites.length === FAVORITES_PER_PAGE && totalPages > currentPage) {
                setShouldRefetch(true);
            }

            // If we're not on page 1 and the page becomes empty, go to previous page
            if (currentPage > 1 && favorites.length === 1) {
                setCurrentPage(currentPage - 1);
            }
        } catch (error) {
            console.error("Failed to remove favorite:", error);
        }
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

    const handleCardClick = (paintingId) => {
        navigate(`/paintings/${paintingId}`);
    }

    return (
        <Container fluid className="pt-3 pb-3">
            <Row className="m-2 mb-3">
                <PageTitle>Your Favorite Paintings</PageTitle>
            </Row>

            {favorites.length === 0 ? (
                <Alert variant="info">You haven't added any favorites yet.</Alert>
            ) : (
                <>
                    <Row xs={1} sm={2} md={3} lg={4} className="g-4 px-3">
                        {favorites.map((painting) => (
                            <Col key={painting.id}>
                                <Card className="favorites-image-wrapper position-relative w-100 bg-white rounded shadow-sm border-0 overflow-hidden"
                                    onClick={() => handleCardClick(painting.id)}
                                >
                                    <Card.Img
                                        src={normalizeUrl(painting.imageUrl)}
                                        alt={painting.title}
                                        className="position-absolute top-0 start-0 w-100 h-100 object-fit-cover"
                                    />
                                    <Card.Body className="position-absolute bottom-0 start-0 w-100 d-flex justify-content-between align-items-center p-3 bg-white bg-opacity-100">
                                        <Card.Title className="fs-6 mb-0 text-truncate">
                                            {painting.title}
                                        </Card.Title>
                                        <div
                                            onMouseEnter={() => setHoveredPainting(painting.id)}
                                            onMouseLeave={() => setHoveredPainting(null)}
                                            onClick={(e) => e.stopPropagation()} // Prevent card click when clicking bookmark

                                        >
                                            {hoveredPainting === painting.id ? (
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
                                </Card>
                            </Col>
                        ))}
                    </Row>

                    {totalPages > 1 && (
                        <div className="w-100 d-flex justify-content-center mt-3 mt-sm-4">
                            <PaginationComponent
                                totalPages={totalPages}
                                currentPage={currentPage}
                                setCurrentPage={setCurrentPage}
                            />
                        </div>
                    )}
                </>
            )}
        </Container>
    );
};

export default FavoritesPage;