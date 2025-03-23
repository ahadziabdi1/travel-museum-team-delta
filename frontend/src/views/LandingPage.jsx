import React from 'react';
import Header from '../components/Header';
import styles from '../styles/Header.module.css';

function LandingPage() {
  return (
    <div className={styles.landingWrapper}>
      <Header />
    </div>
  );
}

export default LandingPage;
