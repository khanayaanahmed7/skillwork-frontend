// frontend/src/pages/onboarding/ProfileDetailsPage.js

import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { useAuth } from '../../context/AuthContext';
import './Onboarding.css';

const ProfileDetailsPage = () => {
    const [headline, setHeadline] = useState('');
    const [summary, setSummary] = useState('');
    
    const { currentUser, loading } = useAuth();
    const navigate = useNavigate();

    const handleNext = async () => {
        if (!currentUser || !currentUser.uid) {
            return alert("User session not found. Please try logging in again.");
        }

        try {
            // NAYA BADLAV: Hum user ki core details bhi bhejenge
            // taaki backend 'upsert' kar sake agar zaroorat pade.
            const nameParts = currentUser.displayName ? currentUser.displayName.split(' ') : ['', ''];
            const firstName = nameParts[0];
            const lastName = nameParts.slice(1).join(' ');

            const updateData = { 
                headline, 
                summary,
                // Core details bhi bhejein
                email: currentUser.email,
                firstName: firstName,
                lastName: lastName
            };

            // Khaali fields ko filter karein taaki woh database mein na jaayein
            Object.keys(updateData).forEach(key => {
                if (updateData[key] === '' || updateData[key] === null) {
                    delete updateData[key];
                }
            });

            await axios.patch(`http://localhost:5000/api/users/${currentUser.uid}`, updateData);
            console.log("Profile details saved!");
            
            navigate('/welcome/skills');

        } catch (error) {
            console.error("Failed to save profile details:", error);
            alert("An error occurred. Please check the console for details.");
        }
    };

    if (loading) {
        return <div className="onboarding-container"><h2>Loading User...</h2></div>;
    }

    return (
        <div className="onboarding-container">
            <h2>A little about yourself</h2>
            <p>This information helps clients get to know you better.</p>

            <div className="form-group">
                <label htmlFor="headline">Professional Headline</label>
                <input 
                    type="text" 
                    id="headline" 
                    value={headline} 
                    onChange={(e) => setHeadline(e.target.value)}
                    placeholder="e.g., Senior React Developer" 
                    className="onboarding-input"
                />
            </div>

            <div className="form-group">
                <label htmlFor="summary">Summary</label>
                <textarea 
                    id="summary" 
                    rows="6" 
                    value={summary}
                    onChange={(e) => setSummary(e.target.value)}
                    placeholder="Tell clients about your experience, the value you provide, and what makes you a great fit."
                    className="onboarding-textarea"
                ></textarea>
            </div>

            <div className="onboarding-actions">
                <button className="btn btn-secondary" onClick={() => navigate('/welcome/skills')}>Skip</button>
                <button className="btn btn-primary" onClick={handleNext}>Next</button>
            </div>
        </div>
    );
};

export default ProfileDetailsPage;

