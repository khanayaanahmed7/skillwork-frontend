// frontend/src/components/ProjectCard.js

import React from 'react';
import { Link } from 'react-router-dom';
import './Components.css';

const ProjectCard = ({ project }) => {
  return (
    <div className="project-card">
      <h3 className="project-title">{project.title}</h3>
      <p className="project-budget">Budget: ${project.budget}</p>
      <p className="project-description">{project.description.substring(0, 120)}...</p>
      <div className="project-skills">
        {project.skills.map(skill => (
          <span key={skill} className="skill-tag">{skill}</span>
        ))}
      </div>
      
      {/* YEH WOH BADLAV HAI JISSE SAHI ADDRESS JAYEGA */}
      {/* Hum project.id ki jagah project._id (underscore ke saath) use karenge */}
      <Link to={`/project/${project._id}`} className="view-project-btn">View Project</Link>

    </div>
  );
};

export default ProjectCard;