import React from 'react';
import Header from '../components/Header';
import StatsSection from '../components/StatsSection';
import StatsSection from '../components/StatsSection';
import Footer from '../components/Footer';
import LandingPageIcons from '../components/LandingPageIcons';
import Carousel from '../components/CarouselFade';
import { carouselImages } from '../data/CarouselImages';

function LandingPage() {
  return (
    <div>
      <Header />
      <Carousel images={carouselImages} linkTo="/exhibitions" />
      <LandingPageIcons/>
      <StatsSection />
      <Footer />
    </div>
  );
}

export default LandingPage;
