import React, { useState, useEffect } from 'react';
import axios from 'axios';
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