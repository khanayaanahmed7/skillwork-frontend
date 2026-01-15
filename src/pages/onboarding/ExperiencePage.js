// frontend/src/pages/onboarding/ExperiencePage.js

import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { useAuth } from '../../context/AuthContext';
import './Onboarding.css';

const ExperiencePage = () => {
    const [experiences, setExperiences] = useState([
        { title: '', company: '', startDate: '', endDate: '', description: '' }
    ]);
    const [isFresher, setIsFresher] = useState(false);
    const { currentUser } = useAuth();
    const navigate = useNavigate();

    const handleInputChange = (index, event) => {
        const values = [...experiences];
        values[index][event.target.name] = event.target.value;
        setExperiences(values);
    };

    const handleAddFields = () => {
        setExperiences([...experiences, { title: '', company: '', startDate: '', endDate: '', description: '' }]);
    };

    const handleRemoveFields = (index) => {
        const values = [...experiences];
        values.splice(index, 1);
        setExperiences(values);
    };
    
    const handleNext = async () => {
        if (!currentUser) return alert("You must be logged in.");

        try {
            const dataToSave = {
                experiences: isFresher ? [] : experiences.filter(exp => exp.title && exp.company)
            };

            if (!isFresher && dataToSave.experiences.length > 0) {
                await axios.patch(`http://localhost:5000/api/users/${currentUser.uid}`, dataToSave);
                console.log("Experience saved successfully!");
            }
             // Agar user fresher hai, to hum ek empty array bhej sakte hain ya kuch bhi nahi
            else if (isFresher) {
                 await axios.patch(`http://localhost:5000/api/users/${currentUser.uid}`, { experiences: [] });
                 console.log("User is a fresher, updated experience.");
            }

            navigate('/welcome/education');
        } catch (error) {
            console.error("Failed to save experience:", error);
            alert("An error occurred. Please try again.");
        }
    };

    return (
        <div className="onboarding-container">
            <h2>Add your past work experience</h2>
            <p>This helps clients understand your expertise. You can skip this step if you're a fresher.</p>
            
            <div className="fresher-checkbox">
                <input 
                    type="checkbox" 
                    id="isFresher" 
                    checked={isFresher}
                    onChange={() => setIsFresher(!isFresher)}
                />
                <label htmlFor="isFresher">I am a fresher</label>
            </div>

            {!isFresher && experiences.map((experience, index) => (
                <div key={index} className="experience-card">
                    <input
                        type="text" name="title" placeholder="Title / Position"
                        value={experience.title} onChange={event => handleInputChange(index, event)}
                        className="onboarding-input"
                    />
                    <input
                        type="text" name="company" placeholder="Company / Organization"
                        value={experience.company} onChange={event => handleInputChange(index, event)}
                        className="onboarding-input"
                    />
                    <div className="date-inputs">
                        <input type="text" name="startDate" placeholder="Start Date (e.g., Jan 2020)" value={experience.startDate} onChange={event => handleInputChange(index, event)} className="onboarding-input"/>
                        <input type="text" name="endDate" placeholder="End Date (e.g., Present)" value={experience.endDate} onChange={event => handleInputChange(index, event)} className="onboarding-input"/>
                    </div>
                    <textarea
                        name="description" placeholder="Description (Optional)" rows="3"
                        value={experience.description} onChange={event => handleInputChange(index, event)}
                        className="onboarding-textarea"
                    ></textarea>
                     {experiences.length > 1 && (
                        <button onClick={() => handleRemoveFields(index)} className="remove-btn">Remove</button>
                    )}
                </div>
            ))}

            {!isFresher && (
                <button onClick={handleAddFields} className="add-more-btn">+ Add another experience</button>
            )}

            <div className="onboarding-actions">
                <button className="btn btn-secondary" onClick={() => navigate('/welcome/education')}>Skip</button>
                <button className="btn btn-primary" onClick={handleNext}>Next</button>
            </div>
        </div>
    );
};

export default ExperiencePage;