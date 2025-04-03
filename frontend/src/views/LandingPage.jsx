import React from 'react';
import Header from '../components/Header';
import StatsSection from '../components/StatsSection';
import Footer from '../components/Footer';
import LandingPageIcons from '../components/LandingPageIcons';
import Carousel from '../components/CarouselFade';
import { carouselImages } from '../data/CarouselImages';
import TextImage from '../components/TextImage';
import AboutMuseum from '../components/AboutMuseum';
import MuseumContactForm from '../components/landingSections/MuseumContactForm';

function LandingPage() {
  return (
    <div>
      <Header />
      <Carousel images={carouselImages} linkTo="/exhibitions" />
      <AboutMuseum />
      <LandingPageIcons />
      <TextImage />
      <StatsSection />
      <MuseumContactForm />
      <Footer />
    </div>
  );
}

export default LandingPage;
