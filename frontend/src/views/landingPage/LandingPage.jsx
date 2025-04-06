import React from 'react';
<<<<<<< HEAD
<<<<<<< HEAD
// import Header from '../components/Header';
// import StatsSection from '../components/StatsSection';
// import Footer from '../components/Footer';
// import LandingPageIcons from '../components/LandingPageIcons';
import CustomCarousel from '../../components/common/carouselFade';
import { carouselImages } from '../../data/carouselImages'
=======
=======
>>>>>>> 408c4ae9775e693e3a9878eee53c121ca5522680
// import Header from '../../components/common/header/Header';

// import StatsSection from '../components/StatsSection';
// import Footer from '../components/Footer';
// import LandingPageIcons from '../components/LandingPageIcons';
import CustomCarousel from '../../components/common/carouselFade/CarouselFade';
import { carouselImages } from '../../data/CarouselImages'
<<<<<<< HEAD
>>>>>>> 408c4ae9775e693e3a9878eee53c121ca5522680
=======
>>>>>>> 408c4ae9775e693e3a9878eee53c121ca5522680
// import TextImage from '../components/TextImage';
// import AboutMuseum from '../components/AboutMuseum';
// import MuseumContactForm from '../components/landingSections/MuseumContactForm';

function LandingPage() {
  return (
    <div>
      {/* <Header /> */}
<<<<<<< HEAD
<<<<<<< HEAD
      <CustomCarousel images={carouselImages} />
=======
      <CustomCarousel images={carouselImages} linkTo="/exhibitions" fullWidth={true}/>
>>>>>>> 408c4ae9775e693e3a9878eee53c121ca5522680
=======
      <CustomCarousel images={carouselImages} linkTo="/exhibitions" fullWidth={true}/>
>>>>>>> 408c4ae9775e693e3a9878eee53c121ca5522680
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
