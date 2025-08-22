import React from 'react';
import Hero from '../components/Hero';
import About from '../components/About';

/**
 * Home Page Component
 * Landing page featuring Hero section and About section
 */
const Home = () => {
  return (
    <div className="page-container">
      <Hero />
      <About />
    </div>
  );
};

export default Home; 