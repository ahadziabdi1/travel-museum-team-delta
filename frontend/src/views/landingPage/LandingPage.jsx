import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { Card, Col, Row, Container, Image } from 'react-bootstrap';
import CustomCarousel from '../../components/common/carouselFade/CarouselFade';
import CustomMapAll from '../../components/googleMaps/CustomMapAll';
import ContactForm from '@/components/common/contactForm/ContactForm';
import TitleText from '@common/sectionTitle/SectionTitle';
import Description from '@common/description/Description';
import Label from '@/components/common/label/Label';
import IconImage from '@/components/common/IconImage/IconImage';
import StatNumber from '@/components/common/StatNumber';
import textImageData from '../../data/TextImage';
import Title from '@/components/common/title/Title';
import { getAllPaintings } from '@/api/PaintingApi';
import { FaRegClock, FaUsers, FaImage, FaMapMarkerAlt } from 'react-icons/fa';

const API_BASE = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5050';

const iconData = [
  { icon: 'palette', label: 'Exhibitions', path: '/exhibitions' },
  { icon: 'brush', label: 'Paintings', path: '/paintings' },
  { icon: 'bank', label: 'Museums', path: '/museums' },
  { icon: 'person-video3', label: 'Artists', path: '/artists' },
];

const StatsSection = () => {
  const stats = [
    { icon: <FaRegClock size={32} />, number: '10+', label: 'years of experience' },
    { icon: <FaUsers size={32} />, number: '60+', label: 'visits' },
    { icon: <FaImage size={32} />, number: '2345+', label: 'paintings' },
    { icon: <FaMapMarkerAlt size={32} />, number: '10+', label: 'locations' },
  ];

  return (
    <div className="stats-section-wrapper py-5 customBackground-color">
      <Container>
        <Row className="justify-content-center text-center g-4">
          <Row className="text-center mb-5 custRow">
            <Col>
              <Title className="fs-2 p-1">Museum In Numbers</Title>
              <Card.Text className="fs-5 custRow">
                Interested in our museum history? Check out our story and the latest news about our exhibitions,
                artists, and more.
              </Card.Text>
            </Col>
          </Row>

          {stats.map((item, idx) => (
            <Col key={idx} xs={6} md={3}>
              <div className="p-3 rounded-4 shadow-sm bg-white h-100 d-flex flex-column align-items-center justify-content-center hover-shadow">
                {/* Icon can be enabled if needed: <div className="mb-3 text-primary">{item.icon}</div> */}
                <StatNumber className="fs-2 fw-bold">{item.number}</StatNumber>
                <Label className="text-muted">{item.label}</Label>
              </div>
            </Col>
          ))}
        </Row>
      </Container>
    </div>
  );
};

function LandingPage() {
  const navigate = useNavigate();

  const [carouselData, setCarouselData] = useState({
    images: [],
    name: 'Current Exhibition',
    startDate: null,
    endDate: null,
  });
  const [, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const [landingPaintings, setLandingPaintings] = useState([]);

  useEffect(() => {
    const source = axios.CancelToken.source();

    const fetchLastExhibitionImages = async () => {
      try {
        const response = await axios.get(`${API_BASE}/api/exhibitions`, {
          params: {
            sort: 'createdAt:desc',
            limit: 1,
            populate: '*',
          },
          cancelToken: source.token,
        });

        if (!response.data.exhibitions || response.data.exhibitions.length === 0) {
          throw new Error('No exhibitions found');
        }

        const lastExhibition = response.data.exhibitions[0];
        setCarouselData(lastExhibition);
      } catch (err) {
        if (!axios.isCancel(err)) {
          console.error('Failed to fetch exhibition images:', err);
          setError(err.message);
          setCarouselData({
            images: ['/fallback-exhibition-image.jpg'],
            name: 'Current Exhibition',
            startDate: null,
            endDate: null,
          });
        }
      } finally {
        setIsLoading(false);
      }
    };

    const fetchLandingPaintings = async () => {
      try {
        const response = await getAllPaintings(1, 2);
        setLandingPaintings(response.paintings || []);
      } catch (error) {
        console.error('Failed to fetch landing paintings:', error);
      }
    };

    fetchLastExhibitionImages();
    fetchLandingPaintings();

    return () => {
      source.cancel('Component unmounted, request canceled');
    };
  }, []);

  if (error) {
    return (
      <div className="alert alert-danger m-3">
        Error loading exhibition data: {error}
      </div>
    );
  }

  return (
    <div>
      <CustomCarousel
        images={carouselData?.images?.length > 0 ? carouselData.images : ['/fallback-exhibition-image.jpg']}
        exhibitionName={carouselData?.exhibition_name || 'Current Exhibition'}
        startDate={carouselData?.start_date}
        endDate={carouselData?.end_date}
        linkTo="/exhibitions"
        fullWidth={true}
        showOverlay={true}
      />

      <div className="container-fluid bg-white shadow-lg p-4 p-md-5 mx-auto">
        <Row className="text-center mb-5">
          <Col>
            <Title className="custTitle fs-1 p-1">About Travel Museum</Title>
            <Card.Text className="fs-5 text-muted">
              Interested in our museum history? Check out our story and the latest news about our exhibitions, artists, and
              more.
            </Card.Text>
          </Col>
        </Row>
        <Container className="bg-white rounded-4 shadow-lg p-4 p-md-5 mx-auto">
          <Description className="text-muted lh-lg fs-6">
            The Travel Museum is dedicated to preserving and showcasing the rich history of exploration and adventure
            from around the world. Our extensive collections include artifacts, personal stories, and immersive
            exhibitions that highlight the incredible journeys of travelers across different cultures, continents, and
            time periods. Visitors can explore how travel has influenced the development of societies, inspired
            scientific and technological innovation, and fostered cultural exchange and understanding.
            From ancient explorers who charted unknown lands to modern adventurers who push the limits of human
            endurance, the Travel Museum celebrates the spirit of curiosity and discovery that drives us to venture
            beyond our horizons. Our exhibits not only feature historical artifacts but also provide engaging multimedia
            experiences that bring these stories to life.
            Whether you are an avid explorer, a history enthusiast, or simply curious about the world, the Travel Museum
            offers an inspiring and educational experience. It invites guests to reflect on the importance of travel in
            shaping our shared.
          </Description>
        </Container>
      </div>

      <div className="custom-background-color pt-4 pb-4">
        <div className="my-4 py-3 landingIcons">
          <Row className="custom-edit text-center justify-content-center gap-5">
            {iconData.map((item, idx) => (
              <Col
                key={idx}
                md={2}
                className="mb-2 icon-hover-effect"
                onClick={() => navigate(item.path)}
              >
                <div className="fs-1 mb-3 icon-hover-effect">
                  <IconImage iconClass={item.icon} />
                </div>
                <Label className="fw-bold">{item.label}</Label>
              </Col>
            ))}
          </Row>
        </div>
      </div>

      <div className="py-5 backgroundCustom">
        <Row className="text-center mb-5">
          <Col>
            <Title className="custTitle fs-1 p-1">Read more about Our Exhibitions</Title>
            <Card.Text className="fs-5 text-muted">
              Where we were, where we are going? Check out our story and the latest news about our exhibitons.
            </Card.Text>
          </Col>
        </Row>

        <div className="container-fluid px-3 px-md-5 mt-4">
          <Row className="justify-content-center mb-5 g-0">
            <Col lg={6} className="d-flex justify-content-end">
              <Image
                src={textImageData[0].imageSrc}
                alt={textImageData[0].heading}
                className="img-fluid shadow w-100"
              />
            </Col>
            <Col lg={6}>
              <div className="bg-white shadow p-4 p-md-5 h-100 d-flex flex-column justify-content-center">
                <TitleText className="mb-3 fs-3 text-dark text-center text-md-center">
                  {textImageData[0].heading}
                </TitleText>
                <Description className="text-muted fs-6 lh-lg text-justify-custom">
                  {textImageData[0].description}
                </Description>
              </div>
            </Col>
          </Row>

          <Row className="justify-content-center g-0">
            <Col lg={6} className="d-flex align-content-end">
              <div className="bg-light shadow p-4 p-md-5 w-100 d-flex flex-column justify-content-center">
                <TitleText className="mb-3 fs-3 text-dark text-center text-md-center">
                  {textImageData[1].heading}
                </TitleText>
                <Description className="text-muted fs-6 lh-lg text-justify-custom">
                  {textImageData[1].description}
                </Description>
              </div>
            </Col>
            <Col lg={6} className="d-flex justify-content-end">
              <Image
                src={textImageData[1].imageSrc}
                alt={textImageData[1].heading}
                className="img-fluid shadow w-100"
              />
            </Col>
          </Row>
        </div>
      </div>

      <StatsSection />

      <div className="text-white py-5 border bg-white shadow-lg">
        <Container>
          <Row className="text-center mb-5">
            <Col>
              <Title className="custTitle fs-1 p-1">Have some question for us? Hit us up!</Title>
              <Card.Text className="fs-4 text-muted">
                Stay updated with the latest news, events, and product launches. Subscribe to our newsletter for weekly updates.
              </Card.Text>
            </Col>
          </Row>
          <ContactForm />
        </Container>
      </div>

      <CustomMapAll />
    </div>
  );
}

export default LandingPage;
