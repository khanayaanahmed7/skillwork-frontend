// frontend/src/pages/onboarding/SkillsSelectionPage.js

import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { useAuth } from '../../context/AuthContext';
import SkillSelector from '../../components/SkillSelector'; // Naya component import karein
import './Onboarding.css';

const SkillsSelectionPage = () => {
    const [selectedSkills, setSelectedSkills] = useState([]);
    const { currentUser } = useAuth();
    const navigate = useNavigate();

    const handleNext = async () => {
        if (!currentUser) {
            alert("You must be logged in to save skills.");
            return;
        }
        try {
            // Sirf tabhi backend call karein jab user ne kam se kam ek skill select ki ho
            if (selectedSkills.length > 0) {
                await axios.patch(`http://localhost:5000/api/users/${currentUser.uid}`, { skills: selectedSkills });
                console.log("Skills saved successfully!");
            }
            // Chahe skills save hon ya na hon, agle page par jaayein
            navigate('/welcome/experience');
        } catch (error) {
            console.error("Failed to save skills:", error);
            alert("An error occurred while saving your skills. Please try again.");
        }
    };

    return (
        <div className="onboarding-container wide">
            <h2>What are your main skills?</h2>
            <p>This will help us match you with the right clients. Select up to 15 skills.</p>
            
            <SkillSelector 
                selectedSkills={selectedSkills} 
                setSelectedSkills={setSelectedSkills} 
            />

            <div className="onboarding-actions">
                <button className="btn btn-secondary" onClick={() => navigate('/welcome/experience')}>Skip</button>
                <button className="btn btn-primary" onClick={handleNext}>Next</button>
            </div>
        </div>
    );
};

export default SkillsSelectionPage;