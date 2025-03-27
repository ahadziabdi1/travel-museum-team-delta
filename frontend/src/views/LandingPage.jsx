import React from 'react';
import Header from '../components/Header';
import StatsSection from '../components/StatsSection';
import Footer from '../components/Footer';
import Carousel from '../components/CarouselFade';
import { carouselImages } from '../data/CarouselImages';

function LandingPage() {
  return (
    <div>
      {/* <Header /> */}
      {/* <StatsSection /> */}
      <Carousel images={carouselImages} linkTo="/exhibitions" />
      {/* <Footer /> */}
    </div>
  );
}

export default LandingPage;
