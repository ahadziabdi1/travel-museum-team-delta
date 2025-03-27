import React from 'react';
import Header from '../components/Header';
import StatsSection from '../components/StatsSection';
import Footer from '../components/Footer';
import LandingPageIcons from '../components/LandingPageIcons';


function LandingPage() {
  return (
    <div>
      <Header />
      <LandingPageIcons/>
      <StatsSection />
      <Footer />
    </div>
  );
}

export default LandingPage;
