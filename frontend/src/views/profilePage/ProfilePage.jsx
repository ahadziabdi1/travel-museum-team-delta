import React, { useState, useEffect, useRef } from 'react';

import { Badge, Card, Col, Container, Form, Image, Row, Modal, Spinner, Toast, ToastContainer } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';

import Title from '@/components/common/title/Title';
import Button from '../../components/common/button/Button';
import Label from '@/components/common/label/Label';
import defaultProfileImage from '@/assets/images/defaultProfileImage.jpg';

import styles from './ProfilePage.module.css';

import { getCurrentUser, updateCurrentUser, changePassword, uploadProfilePicture } from '@/api/UserApi';
import { getRecentFavorites } from '@/api/FavoritesApi';
import { getUserReviews } from '@/api/ReviewsApi';

const ProfilePage = () => {
  const navigate = useNavigate();
  const fileInputRef = useRef();

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const [profile, setProfile] = useState({ name: '', email: '', profilePic_url: '' });
  const [editedName, setEditedName] = useState(profile.name);
  const [isEditing, setIsEditing] = useState(false);
  const [showConfirmModal, setShowConfirmModal] = useState(false);

  const [formData, setFormData] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: ''
  });
  const [showModal, setShowModal] = useState(false);
  const [passwordSuccess, setPasswordSuccess] = useState('');
  const [passwordError, setPasswordError] = useState('');

  const [reviews, setReviews] = useState([]);
  const [showAllReviews, setShowAllReviews] = useState(false);
  const [likedPaintings, setLikedPaintings] = useState([]);

  const [newProfileImage, setNewProfileImage] = useState(null);
  const [newProfileImagePreview, setNewProfileImagePreview] = useState("");
  const API_BASE = import.meta.env.VITE_API_BASE_URL || "http://localhost:5050";


  // F E T C H I N G P R O F I L E D A T A


  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const profileRes = await getCurrentUser();
        const profileData = profileRes.data;

        setProfile({
          name: profileData.data.name,
          email: profileData.data.email,
          profilePic_url: profileData.data.profilePic_url
        });
        setEditedName(profileData.data.name);

        const favoritesRes = await getRecentFavorites(profileData.data.user_id);
        const favoritesData = favoritesRes.data;
        const lastFourPaintings = favoritesData
          .map(fav => fav.Painting)
          .filter(Boolean)
          .slice(-4)
          .reverse();
        setLikedPaintings(lastFourPaintings);

        const reviewsRes = await getUserReviews();
        setReviews(reviewsRes.data);
      } catch (err) {
        console.error(err);
        setError(err.response?.data?.message || 'Failed to load profile and reviews');
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, []);


  // F U N C T I O N S


  const handleShow = () => setShowModal(true);

  const handleClose = () => {
    setShowModal(false);
    setError('');
    setSuccess('');
    setPasswordSuccess('');
    setPasswordError('');
    setFormData({ currentPassword: '', newPassword: '', confirmPassword: '' });
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setPasswordError('');
    setPasswordSuccess('');

    try {
      await changePassword(formData);
      setPasswordSuccess('Password changed successfully');
      setTimeout(handleClose, 1500);
    } catch (err) {
      setPasswordError(err.response?.data?.message || 'Password change failed');
    }
  };


  const handleCardClick = (exhibitionId) => {
    navigate(`/exhibitions/${exhibitionId}`);
  };

  const handleSaveName = async () => {
    try {
      if (newProfileImage) {
        const formData = new FormData();
        formData.append('profilePic', newProfileImage);

        const imageRes = await uploadProfilePicture(formData);
        const imageData = imageRes.data;

        setProfile(prev => ({ ...prev, profilePic_url: imageData.data.profilePic_url }));
        setNewProfileImage(null);
        setNewProfileImagePreview('');
      }

      if (editedName !== profile.name) {
        const nameRes = await updateCurrentUser({ name: editedName });
        const nameData = nameRes.data;

        setProfile(prev => ({ ...prev, name: nameData.name }));
      }

      setIsEditing(false);
      setSuccess('Profile updated successfully!');
      setTimeout(() => setSuccess(''), 3000);
    } catch (err) {
      setError(err.response?.data?.message || err.message || 'Profile update failed');
      setTimeout(() => setError(''), 3000);
    }
  };

  const handleFileSelect = (e) => {
    const file = e.target.files[0];
    if (file) {
      setNewProfileImage(file);
      setNewProfileImagePreview(URL.createObjectURL(file));
    }
  };


  if (loading) {
    return (
      <div className="d-flex justify-content-center align-items-center vh-100">
        <Spinner animation="border" role="status">
          <span className="visually-hidden">Loading...</span>
        </Spinner>
      </div>
    );
  }

  // R E T U R N

  return (
    <>
      <Modal show={showModal} onHide={handleClose} centered>
        <Modal.Header closeButton>
          <Modal.Title>Change Password</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          {passwordError && <div className="text-danger mb-2">{passwordError}</div>}
          {passwordSuccess && <div className="text-success mb-2">{passwordSuccess}</div>}

          <Form onSubmit={handleSubmit}>
            <Form.Group controlId="currentPassword" className="mb-3">
              <Form.Control
                type="password"
                name="currentPassword"
                placeholder="Current password"
                value={formData.currentPassword}
                onChange={handleChange}
              />
            </Form.Group>
            <Form.Group controlId="newPassword" className="mb-3">
              <Form.Control
                type="password"
                name="newPassword"
                placeholder="New password"
                value={formData.newPassword}
                onChange={handleChange}
              />
            </Form.Group>
            <Form.Group controlId="confirmPassword" className="mb-3">
              <Form.Control
                type="password"
                name="confirmPassword"
                placeholder="Confirm new password"
                value={formData.confirmPassword}
                onChange={handleChange}
              />
            </Form.Group>
            {!passwordSuccess && (
              <Button type="submit" variant="brown" size="md" className="px-4 py-2">
                Save
              </Button>
            )}
          </Form>
        </Modal.Body>
      </Modal>

      <Modal show={showConfirmModal} onHide={() => setShowConfirmModal(false)} centered>
        <Modal.Header closeButton>
          <Modal.Title>Confirm Name Change</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Label>
            Are you sure you want to change your name to "<strong>{editedName}</strong>"?
          </Label>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShowConfirmModal(false)}>
            Cancel
          </Button>
          <Button
            variant="brown"
            onClick={() => {
              handleSaveName();
              setShowConfirmModal(false);
            }}
          >
            Yes
          </Button>
        </Modal.Footer>
      </Modal>

      <ToastContainer position="top-center" className="p-3">
        <Toast
          show={!!success || !!error}
          onClose={() => {
            setSuccess('');
            setError('');
          }}
          bg={success ? 'success' : 'danger'}
          delay={3000}
          autohide
        >
          <Toast.Body className="text-white">{success || error}</Toast.Body>
        </Toast>
      </ToastContainer>

      <div className="liked-images-section border-top border-bottom py-4 pb-5">
        <Container className="p-4">
          <Row className="align-items-center justify-content-center rounded shadow mx-auto p-4 bg-white">
            <Col xs={12} md={4} className="text-center mb-4 mb-md-0 p-2 p-md-4">
              <div className="d-flex flex-column align-items-center position-relative">
                <div
                  className={`position-relative rounded-circle overflow-hidden mx-auto ratio ratio-1x1 w-75 w-md-50 w-lg-25 ${isEditing ? 'cursor-pointer' : ''}`}
                  onClick={() => isEditing && fileInputRef.current.click()}
                >
                  <Image
                    src={
                      newProfileImagePreview ||
                      (profile.profilePic_url
                        ? (profile.profilePic_url.startsWith('http')
                          ? profile.profilePic_url
                          : `${API_BASE}${profile.profilePic_url}`
                        )
                        : defaultProfileImage)
                    }
                    alt="Profile"
                    className="w-100 h-100 object-fit-cover"
                    roundedCircle
                  />

                  {isEditing && (
                    <div className="position-absolute top-0 start-0 w-100 h-100 d-flex justify-content-center align-items-center bg-black bg-opacity-50 text-white fw-bold small">
                      Click to Change
                    </div>
                  )}
                </div>

                <input
                  type="file"
                  accept="image/*"
                  ref={fileInputRef}
                  className="d-none"
                  onChange={handleFileSelect}
                />
              </div>
            </Col>

            <Col xs={12} md={5}>
              <Form>
                <Form.Group controlId="profileName" className="mb-4">
                  <Form.Label className="fw-bold">Name</Form.Label>
                  <Form.Control
                    type="text"
                    value={isEditing ? editedName : profile.name}
                    readOnly={!isEditing}
                    onChange={(e) => setEditedName(e.target.value)}
                    className={`border border-2 rounded-3 ${!isEditing ? 'no-focus-style' : ''}`}
                  />
                </Form.Group>
                <Form.Group controlId="profileEmail" className="mb-4">
                  <Form.Label className="fw-bold">Email</Form.Label>
                  <Form.Control
                    type="email"
                    value={profile.email}
                    readOnly
                    className={`border border-2 rounded-3 ${!isEditing ? 'no-focus-style' : ''}`}
                  />
                </Form.Group>
              </Form>

              <div className="mt-5 text-center text-md-start">
                {isEditing ? (
                  <>
                    <Button
                      variant="brown"
                      size="md"
                      className="px-4 py-2"
                      onClick={() => {
                        if (editedName !== profile.name) {
                          setShowConfirmModal(true);
                        } else {
                          handleSaveName();
                        }
                      }}
                    >
                      Save
                    </Button>
                    <Button
                      variant="secondary"
                      size="md"
                      className="mx-2 px-4 py-2"
                      onClick={() => {
                        setIsEditing(false);
                        setEditedName(profile.name);
                        setNewProfileImage(null);
                        setNewProfileImagePreview('');
                      }}
                    >
                      Cancel
                    </Button>
                  </>
                ) : (
                  <div className="d-flex flex-column flex-md-row justify-content-start align-items-stretch">
                    <Button
                      variant="brown"
                      size="md"
                      className="w-md-auto px-4 py-2 mb-2 mb-md-0 me-md-2"
                      onClick={() => setIsEditing(true)}
                    >
                      Edit
                    </Button>
                    <Button
                      variant="brown"
                      size="md"
                      className="w-md-auto px-4 py-2"
                      onClick={handleShow}
                    >
                      Change Password
                    </Button>
                  </div>

                )}
              </div>
            </Col>
          </Row>
        </Container>
      </div>

      <div className="bg-white py-4 border-top">
        <Title className="custTitle text-center mb-5 fs-3 fs-sm-2 fs-md-1 pt-4">
          Recently Liked Paintings
        </Title>
        <Container>
          <Row className="g-4 justify-content-center">
            {likedPaintings.length === 0 ? (
              <Label className="text-center text-muted">You haven't added any favorite paintings yet.</Label>
            ) : (
              <Row className="g-4 justify-content-center">
                {likedPaintings.map((painting) => (
                  <Col
                    key={painting.painting_id}
                    xs={10}
                    sm={6}
                    md={4}
                    lg={3}
                    className="d-flex justify-content-center"
                  >
                    <Card className="border-0 shadow-sm w-100 hover-zoom transition">
                      <div className="ratio ratio-4x3">
                        <Image
                          src={painting.paintingPic_url}
                          alt={painting.painting_title}
                          fluid
                          className="w-100 h-100 object-fit-cover rounded"
                        />
                      </div>
                    </Card>
                  </Col>
                ))}
              </Row>
            )}
          </Row>
          <div className="d-flex justify-content-center mt-5">
            <Button href="/favorites" variant="brown" size="md" className="px-4 py-2 mb-4">
              View More
            </Button>
          </div>
        </Container>
      </div>

      <div className="py-3 border-top backgroundCustom">
        <Title className="custTitle text-center mb-5 fs-3 fs-sm-2 fs-md-1 pt-4">
          Your Reviews
        </Title>
        <Container className="pt-4">
          <Row className="g-3 g-md-4 justify-content-center align-items-stretch">
            {(showAllReviews ? reviews : reviews.slice(0, 3)).map((review, idx) => (
              <Col key={idx} xs={12} sm={6} md={4} className="d-flex p-3">
                <Card
                  className="bg-white shadow rounded-4 d-flex flex-column text-center p-4 clickable-card w-100"
                  onClick={() => handleCardClick(review.exhibition?.exhibition_id)}
                  onMouseEnter={(e) => e.currentTarget.classList.add('shadow-lg')}
                  onMouseLeave={(e) => e.currentTarget.classList.remove('shadow-lg')}
                >
                  <div
                    className={`
                      circleCustom position-absolute top-0 start-50 translate-middle
                      rounded-circle text-white d-flex align-items-center justify-content-center
                      shadow ${styles.circleSize}
                    `}
                  >
                    {review.author?.name?.charAt(0) ?? 'A'}
                  </div>
                  <Card.Body className="d-flex flex-column justify-content-between flex-grow-1 mt-4">
                    <div className="mb-4 d-flex justify-content-center flex-nowrap flex-md-nowrap gap-1">
                      {Array.from({ length: review.rating }).map((_, i) => (
                        <Badge
                          key={`filled-${i}`}
                          bg="light"
                          text="dark"
                          className="rounded-pill fs-6"
                        >
                          ★
                        </Badge>
                      ))}
                      {Array.from({ length: 5 - review.rating }).map((_, i) => (
                        <Badge
                          key={`empty-${i}`}
                          bg="light"
                          text="secondary"
                          className="rounded-pill fs-6"
                        >
                          ☆
                        </Badge>
                      ))}
                    </div>
                    <Card.Title className="fw-bold mb-5 text-center fs-5 fs-md-3">
                      {review.exhibition?.exhibition_name ?? 'Exhibition'}
                    </Card.Title>

                    <Card.Text className="fst-italic mb-5 px-3 flex-grow-1">
                      "{review.comment || 'No comment.'}"
                    </Card.Text>
                    <Label className="fw-bold text-muted mb-0 fs-6">
                      {review.author?.name ?? 'Anonymous'}
                    </Label>
                  </Card.Body>
                </Card>
              </Col>
            ))}
          </Row>
          <div className="d-flex justify-content-center mt-3 mt-md-5">
            <Button
              variant="brown"
              size="md"
              className="px-4 py-2 mb-4"
              onClick={() => setShowAllReviews(!showAllReviews)}
            >
              {showAllReviews ? 'Hide All Reviews' : 'View All Reviews'}
            </Button>
          </div>
        </Container>
      </div>
    </>
  );

};

export default ProfilePage;