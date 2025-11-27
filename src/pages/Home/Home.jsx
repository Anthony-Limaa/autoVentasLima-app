import React from 'react';
import HeroSection from '../../components/HeroSection/HeroSection';
import FeaturedCatalog from '../../components/FeaturedCatalog/FeaturedCatalog';
import ServicesSection from '../../components/ServicesSection/ServicesSection';
import styles from './Home.module.css';

const Home = () => {
  return (
    <div className={styles.home}>
      <HeroSection />
      <FeaturedCatalog />
      <ServicesSection />
    </div>
  );
};

export default Home;
