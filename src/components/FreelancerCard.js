// frontend/src/components/FreelancerCard.js

import React from 'react';
import { Link } from 'react-router-dom';
import { FaUserCircle } from 'react-icons/fa';
import './Components.css';

const FreelancerCard = ({ freelancer }) => {
    return (
        <Link to={`/profile/${freelancer.firebaseUID}`} className="freelancer-card-link">
            <div className="freelancer-card-component">
                {freelancer.profilePhotoUrl ? (
                    <img src={freelancer.profilePhotoUrl} alt={`${freelancer.firstName}`} className="freelancer-card-avatar" />
                ) : (
                    <div className="freelancer-card-avatar-placeholder">
                        <FaUserCircle size={50} />
                    </div>
                )}
                <h4 className="freelancer-card-name">{freelancer.firstName} {freelancer.lastName}</h4>
                <p className="freelancer-card-headline">{freelancer.headline || 'No headline'}</p>
                <div className="freelancer-card-skills">
                    {freelancer.skills.slice(0, 4).map(skill => (
                        <span key={skill} className="skill-tag">{skill}</span>
                    ))}
                </div>
            </div>
        </Link>
    );
};

export default FreelancerCard;