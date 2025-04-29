import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Spinner } from 'react-bootstrap';
import CustomCarousel from '../../components/common/carouselFade/CarouselFade';
import AboutMuseum from '../../components/landingSections/aboutMuseum/AboutMuseum';
import LandingPageIcons from '../../components/landingSections/landingIcons/LandingIcons';
import TextImage from '../../components/landingSections/textImage/TextImage';
import StatsSection from '../../components/landingSections/statsSection/StatsSection';
import LandingContactForm from '../../components/landingSections/landingContactForm/LandingContactForm';
import CustomMapAll from '../../components/googleMaps/CustomMapAll';
import ContactForm from '@/components/common/contactForm/ContactForm';

const API_BASE = import.meta.env.VITE_API_BASE_URL || "http://localhost:5050";

function LandingPage() {
  const [carouselImages, setCarouselImages] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [, setError] = useState(null);

  useEffect(() => {
    const source = axios.CancelToken.source();

    const fetchLastExhibitionImages = async () => {
      try {
        const response = await axios.get(`${API_BASE}/api/exhibitions`, {
          params: {
            sort: 'createdAt:desc',
            limit: 1
          },
          cancelToken: source.token
        });

        if (!response.data.exhibitions || response.data.exhibitions.length === 0) {
          throw new Error('No exhibitions found');
        }

        const lastExhibition = response.data.exhibitions[0];

        if (!lastExhibition.images || lastExhibition.images.length === 0) {
          throw new Error('No images found in exhibition');
        }

        setCarouselImages(lastExhibition.images.slice(0, 3));

      } catch (err) {
        if (!axios.isCancel(err)) {
          console.error('Failed to fetch exhibition images:', err);
          setError(err.message);
          setCarouselImages([]);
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

  if (isLoading) {
    return (
      <div className="d-flex justify-content-center align-items-center">
        <Spinner animation="border" role="status">
          <span className="visually-hidden">Loading...</span>
        </Spinner>
      </div>
    );
  }

  return (
    <div>
      {carouselImages.length > 0 ? (
        <CustomCarousel
          images={carouselImages}
          linkTo="/exhibitions"
          fullWidth={true}
        />
      ) : (
        <div className="bg-light py-5 text-center">
          <p>No exhibition images available</p>
        </div>
      )}
      <AboutMuseum />
      <LandingPageIcons />
      <TextImage />
      <StatsSection />
      <ContactForm />
      <CustomMapAll />
    </div>
  );
}

export default LandingPage;