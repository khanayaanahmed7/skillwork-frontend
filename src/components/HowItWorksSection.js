// frontend/src/components/HowItWorksSection.js

import React from 'react';
import './Components.css';
// Importing new icons for this section
import { FaUserTie, FaUsers, FaRobot, FaHandshake } from 'react-icons/fa';

const HowItWorksSection = () => {
  return (
    <section className="how-it-works-section">
      <h2 className="section-heading">How It Works</h2>
      <div className="how-grid">
        <div className="how-item">
          <div className="how-icon-container">
            <FaUserTie />
          </div>
          <h3>Clients</h3>
          <p>Post a project with requirements</p>
        </div>
        <div className="how-item">
          <div className="how-icon-container">
            <FaUsers />
          </div>
          <h3>Freelancers</h3>
          <p>Apply only to relevant jobs</p>
        </div>
        <div className="how-item">
          <div className="how-icon-container">
            <FaRobot />
          </div>
          <h3>AI Matching</h3>
          <p>Smart recommendations for both sides</p>
        </div>
        <div className="how-item">
          <div className="how-icon-container">
            <FaHandshake />
          </div>
          <h3>Work Together</h3>
          <p>Assign project, collaborate, and complete</p>
        </div>
      </div>
    </section>
  );
};

export default HowItWorksSection;