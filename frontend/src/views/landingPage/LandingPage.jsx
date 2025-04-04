import React from 'react';
import Header from '../../components/common/header/Header';

// import StatsSection from '../components/StatsSection';
// import Footer from '../components/Footer';
// import LandingPageIcons from '../components/LandingPageIcons';
import CustomCarousel from '../../components/common/carouselFade/CarouselFade';
import { carouselImages } from '../../data/CarouselImages'
import CustomCarousel from '../../components/common/carouselFade/CarouselFade';
import { carouselImages } from '../../data/CarouselImages'
// import TextImage from '../components/TextImage';
// import AboutMuseum from '../components/AboutMuseum';
// import MuseumContactForm from '../components/landingSections/MuseumContactForm';

function LandingPage() {
  return (
    <div>
      <Header />
      {/* <CustomCarousel images={carouselImages} linkTo="/exhibitions" fullWidth={true}/> */}
      {/* <AboutMuseum /> */}
      {/* <LandingPageIcons /> */}
      {/* <TextImage /> */}
      {/* <StatsSection /> */}
      {/* <MuseumContactForm /> */}
      {/* <Footer /> */}
    </div>
  );
}

export default LandingPage;
