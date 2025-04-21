import React from 'react';
import CustomCarousel from '../../components/common/carouselFade/CarouselFade';
import AboutMuseum from '../../components/landingSections/aboutMuseum/AboutMuseum';
import LandingPageIcons from '../../components/landingSections/landingIcons/LandingIcons';
import TextImage from '../../components/landingSections/textImage/TextImage';
import StatsSection from '../../components/landingSections/statsSection/StatsSection';
import LandingContactForm from '../../components/landingSections/landingContactForm/LandingContactForm';
import { carouselImages } from '../../data/CarouselImages';
import CustomMap from '../../components/googleMaps/CustomMap';

function LandingPage() {
  return (
    <div>
      <CustomCarousel images={carouselImages} linkTo="/exhibitions" fullWidth={true} />
      <AboutMuseum />
      <LandingPageIcons />
      <TextImage />
      <StatsSection />
      <LandingContactForm />
      <CustomMap />
    </div>
  );
}

export default LandingPage;