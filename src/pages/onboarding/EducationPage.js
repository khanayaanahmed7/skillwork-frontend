// frontend/src/pages/onboarding/EducationPage.js

import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { useAuth } from '../../context/AuthContext';
import './Onboarding.css';

const EducationPage = () => {
    const [educations, setEducations] = useState([
        { school: '', degree: '', field: '', startDate: '', endDate: '' }
    ]);
    const { currentUser } = useAuth();
    const navigate = useNavigate();

    const handleInputChange = (index, event) => {
        const values = [...educations];
        values[index][event.target.name] = event.target.value;
        setEducations(values);
    };

    const handleAddFields = () => {
        setEducations([...educations, { school: '', degree: '', field: '', startDate: '', endDate: '' }]);
    };

    const handleRemoveFields = (index) => {
        const values = [...educations];
        values.splice(index, 1);
        setEducations(values);
    };
    
    const handleNext = async () => {
        if (!currentUser) return alert("You must be logged in.");
        try {
            const dataToSave = {
                education: educations.filter(edu => edu.school && edu.degree)
            };
            if (dataToSave.education.length > 0) {
                await axios.patch(`http://localhost:5000/api/users/${currentUser.uid}`, dataToSave);
            }
            navigate('/welcome/certification');
        } catch (error) {
            console.error("Failed to save education:", error);
            alert("An error occurred.");
        }
    };

    return (
        <div className="onboarding-container">
            <h2>Add your education</h2>
            <p>This helps clients verify your background.</p>
            {educations.map((education, index) => (
                <div key={index} className="education-card">
                    <input type="text" name="school" placeholder="School or University" value={education.school} onChange={e => handleInputChange(index, e)} className="onboarding-input" />
                    <input type="text" name="degree" placeholder="Degree (e.g., Bachelor's)" value={education.degree} onChange={e => handleInputChange(index, e)} className="onboarding-input" />
                    <input type="text" name="field" placeholder="Field of Study (e.g., Computer Science)" value={education.field} onChange={e => handleInputChange(index, e)} className="onboarding-input" />
                    <div className="date-inputs">
                        <input type="text" name="startDate" placeholder="Start Date (e.g., Aug 2016)" value={education.startDate} onChange={e => handleInputChange(index, e)} className="onboarding-input"/>
                        <input type="text" name="endDate" placeholder="End Date (e.g., May 2020)" value={education.endDate} onChange={e => handleInputChange(index, e)} className="onboarding-input"/>
                    </div>
                     {educations.length > 1 && <button onClick={() => handleRemoveFields(index)} className="remove-btn">Remove</button>}
                </div>
            ))}
            <button onClick={handleAddFields} className="add-more-btn">+ Add another education</button>
            <div className="onboarding-actions">
                <button className="btn btn-secondary" onClick={() => navigate('/welcome/certification')}>Skip</button>
                <button className="btn btn-primary" onClick={handleNext}>Next</button>
            </div>
        </div>
    );
};
export default EducationPage;