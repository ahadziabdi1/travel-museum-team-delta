import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { Card, Col, Row, Container, Image } from "react-bootstrap";
import CustomCarousel from '../../components/common/carouselFade/CarouselFade';
import CustomMapAll from '../../components/googleMaps/CustomMapAll';
import ContactForm from '@/components/common/contactForm/ContactForm';
import TitleText from "@common/sectionTitle/SectionTitle";
import Description from "@common/description/Description";
import Label from '@/components/common/label/Label';
import IconImage from '@/components/common/IconImage/IconImage';
import StatNumber from '@/components/common/StatNumber';
import textImageData from '../../data/TextImage';
import Title from '@/components/common/title/Title';
import { getAllPaintings } from '@/api/PaintingApi';


const API_BASE = import.meta.env.VITE_API_BASE_URL || "http://localhost:5050";

const iconData = [
  { icon: "palette", label: "Exhibitions", path: "/exhibitions" },
  { icon: "brush", label: "Paintings", path: "/paintings" },
  { icon: "bank", label: "Museums", path: "/museums" },
  { icon: "person-video3", label: "Artists", path: "/artists" },
];

const StatsSection = () => {
  return (
    <div className="stats-section-wrapper">
      <Row className="sameEdit align-items-center text-center justify-content-center gap-2 mx-0 w-100 py-5">
        <Col md={2} className="text-md-start text-center mb-4 mb-md-0 px-0">
          <TitleText>
            Museum in<br />numbers
          </TitleText>
        </Col>

        {[
          { number: '10+', label: 'years of experience' },
          { number: '60+', label: 'visits' },
          { number: '2345+', label: 'paintings' },
          { number: '10+', label: 'locations' }
        ].map((item, idx) => (
          <Col key={idx} md={2} className="px-0">
            <div className="stats-bar mx-auto mb-2" />
            <StatNumber>{item.number}</StatNumber>
            <Label>{item.label}</Label>
          </Col>
        ))}
      </Row>
    </div>
  );
};

function LandingPage() {
  const navigate = useNavigate();
  const [carouselData, setCarouselData] = useState({
    images: [],
    name: 'Current Exhibition',
    startDate: null,
    endDate: null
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
            populate: '*'
          },
          cancelToken: source.token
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
            name: "Current Exhibition",
            startDate: null,
            endDate: null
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
        console.error("Failed to fetch landing paintings:", error);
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
        exhibitionName={carouselData?.exhibition_name || "Current Exhibition"}
        startDate={carouselData?.start_date}
        endDate={carouselData?.end_date}
        linkTo="/exhibitions"
        fullWidth={true}
        showOverlay={true}
      />

      <div className="container-fluid bg-light-subtle py-5 px-3 px-md-5">

        <Row className="text-center mb-5">
          <Col>
            <Title className="custTitle fs-1 p-1">About Travel Museum</Title>
            <Card.Text className="fs-5 text-muted">
              Interested in our museum history? Check out our story and the latest news about our exhibitions, artists, and more.
            </Card.Text>
          </Col>
        </Row>
        <Container className="bg-white rounded-4 shadow-lg p-4 p-md-5 mx-auto">
          <Description className="text-muted lh-lg fs-6">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nulla facilisi. Fusce sit amet metus at nulla ultricies vestibulum. Morbi nec lectus id justo pharetra laoreet. Vestibulum sed neque ac felis viverra fermentum. Mauris interdum, lacus vel dictum faucibus, arcu felis volutpat ligula, et placerat libero turpis id erat. Nam eu justo nec risus auctor imperdiet. Suspendisse potenti. Sed convallis, tortor vel condimentum lacinia, turpis nisi vulputate augue, a malesuada metus nulla a nunc.
            Aenean congue nunc eu tellus convallis, eget consectetur nulla vehicula. Sed lobortis, libero eget faucibus malesuada, urna magna elementum metus, ac rhoncus lorem elit. Morbi nec lectus id justo pharetra laoreet. Vestibulum sed neque ac felis viverra.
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
                <Label>{item.label}</Label>
              </Col>
            ))}
          </Row>
        </div>
      </div>

      <div className="py-5 px-3 px-md-5">
        {landingPaintings.map((item, index) => (
          <Row
            key={item.id}
            className={`align-items-center mb-5 flex-column flex-md-row ${index % 2 !== 0 ? 'flex-md-row-reverse' : ''
              }`}
          >
            <Col
              md={6}
              className="d-flex justify-content-center p-0 mb-4 mb-md-0"
              data-aos="fade-up"
            >
              <Image
                src={`${API_BASE}/${item.imageUrl}`}
                alt={item.title}
                className="img-fluid rounded-4 shadow-sm"
              />

            </Col>

            <Col md={6} className="d-flex align-items-center justify-content-center px-4">
              <Container className="bg-white rounded-4 shadow-lg p-4 p-md-5 border border-light-subtle" data-aos="fade-left">
                <TitleText className="mb-3 text-center fs-3 text-dark">
                  {item.title}
                </TitleText>

                <Description className="text-muted fs-6 lh-lg text-justify-custom">
                  {item.description || "No description available."}
                </Description>

              </Container>
            </Col>
          </Row>
        ))}
      </div>


      <StatsSection />
      <div className="text-white py-5 border backgroundCustom">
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
