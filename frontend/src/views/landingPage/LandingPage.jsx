import React from 'react';
import Header from '../../components/header/Header';

// import StatsSection from '../components/StatsSection';
// import Footer from '../components/Footer';
// import LandingPageIcons from '../components/LandingPageIcons';
import CustomCarousel from '../../components/common/carouselFade/CarouselFade';
import AboutMuseum from '../../components/landingSections/aboutMuseum/AboutMuseum';
import LandingPageIcons from '../../components/landingSections/landingIcons/LandingIcons';
import TextImage from '../../components/landingSections/textImage/TextImage';
import StatsSection from '../../components/landingSections/statsSection/StatsSection';
import LandingContactForm from '../../components/landingSections/landingContactForm/LandingContactForm';
import Footer from '../../components/footer/Footer';
import { carouselImages } from '../../data/CarouselImages';

function LandingPage() {
  return (
    <div>
      <Header />
      <CustomCarousel images={carouselImages} linkTo="/exhibitions" fullWidth={true}/>
      <AboutMuseum />
      <LandingPageIcons />
      <TextImage />
      <StatsSection />
      <LandingContactForm />
      <Footer />
    </div>
  );
}

export default LandingPage;