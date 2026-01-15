// frontend/src/pages/HomePage.js

import React from 'react';
import './Pages.css';
import { Link } from 'react-router-dom';
import heroImage from '../assets/hero-illustration.png';
import FeaturesSection from '../components/FeaturesSection';
import HowItWorksSection from '../components/HowItWorksSection';

const HomePage = () => {
  return (
    <>
      <section className="hero-section">
        <div className="hero-content">
          <h1>Find the Right Freelancer. Faster.</h1>
          <p>Post your project and get matched instantly with the best freelancers. No confusion, no wasted time.</p>
          <div className="hero-buttons">
            <Link to="/projects" className="btn btn-primary">Browse Projects</Link>
            {/* YEH WOH BADLAV HAI JISSE BUTTON NAYE PAGE PAR JAAYEGA */}
            <Link to="/freelancers" className="btn btn-sec">Explore Freelancers</Link>
          </div>
        </div>
        <div className="hero-image">
          <img src={heroImage} alt="Freelancer and client" />
        </div>
      </section>
      
      <FeaturesSection /> 
      <HowItWorksSection />
    </>
  );
};

export default HomePage;