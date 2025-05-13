import React, { useState, useEffect } from 'react';
import axios from 'axios';
import CustomCarousel from '../../components/common/carouselFade/CarouselFade';
import LandingPageIcons from '../../components/landingSections/landingIcons/LandingIcons';
import TextImage from '../../components/landingSections/textImage/TextImage';
import StatsSection from '../../components/landingSections/statsSection/StatsSection';
import LandingContactForm from '../../components/landingSections/landingContactForm/LandingContactForm';
import CustomMapAll from '../../components/googleMaps/CustomMapAll';
import ContactForm from '@/components/common/contactForm/ContactForm';
import TitleText from "@common/sectionTitle/SectionTitle";
import Description from "@common/description/Description";
import { Container } from 'react-bootstrap';
import Label from '@/components/common/label/Label';

const API_BASE = import.meta.env.VITE_API_BASE_URL || "http://localhost:5050";

function LandingPage() {
  const [carouselData, setCarouselData] = useState({
    images: [],
    name: 'Current Exhibition',
    startDate: null,
    endDate: null
  });
  const [, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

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
        const exhibitionData = lastExhibition;

        setCarouselData(exhibitionData);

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

    fetchLastExhibitionImages();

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
        <Container className="bg-white rounded-4 shadow-lg p-4 p-md-5 mx-auto">
          <div className="text-center mb-4">
            <TitleText className="fw-bold mb-2">About Museum</TitleText>
            <Label className="text-muted mb-0 fs-6">Discover the story behind our heritage</Label>
          </div>
          <Description className="text-muted lh-lg fs-6">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nulla facilisi. Fusce sit amet metus at nulla ultricies vestibulum. Morbi nec lectus id justo pharetra laoreet. Vestibulum sed neque ac felis viverra fermentum. Mauris interdum, lacus vel dictum faucibus, arcu felis volutpat ligula, et placerat libero turpis id erat. Nam eu justo nec risus auctor imperdiet. Suspendisse potenti. Sed convallis, tortor vel condimentum lacinia, turpis nisi vulputate augue, a malesuada metus nulla a nunc.
            Aenean congue nunc eu tellus convallis, eget consectetur nulla vehicula. Sed lobortis, libero eget faucibus malesuada, urna magna elementum metus, ac rhoncus lorem elit. Morbi nec lectus id justo pharetra laoreet. Vestibulum sed neque ac felis viverra.
          </Description>
        </Container>
      </div>

      <LandingPageIcons />
      <TextImage />
      <StatsSection />
      <ContactForm />
      <CustomMapAll />
    </div>
  );
}

export default LandingPage;