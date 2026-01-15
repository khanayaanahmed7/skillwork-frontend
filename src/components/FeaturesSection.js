// frontend/src/components/FeaturesSection.js

import React from 'react';
import './Components.css'; // We'll add styles to this file
import { FaBrain, FaBolt, FaShieldAlt, FaMobileAlt } from 'react-icons/fa';

const FeaturesSection = () => {
  return (
    <section className="features-section">
      <h2 className="section-heading">Features</h2>
      <div className="features-grid">
        <div className="feature-item">
          <FaBrain className="feature-icon" />
          <h3>Smart Matching</h3>
          <p>AI matches skills with you requirements.</p>
        </div>
        <div className="feature-item">
          <FaBolt className="feature-icon" />
          <h3>Fast & Easy</h3>
          <p>Post the project in minutes.</p>
        </div>
        <div className="feature-item">
          <FaShieldAlt className="feature-icon" />
          <h3>Secure Platform</h3>
          <p>Verified users & certificate uploads.</p>
        </div>
        <div className="feature-item">
          <FaMobileAlt className="feature-icon" />
          <h3>Responsive</h3>
          <p>Works on any device.</p>
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;