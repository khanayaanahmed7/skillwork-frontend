// frontend/src/pages/ProfilePage.js

import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import './Pages.css';
import { FaUserCircle } from 'react-icons/fa';
import Select from 'react-select'; // Skills ke liye

// Sample skills options (yeh humare database se aayega)
const skillOptions = [
  { value: 'react', label: 'React' },
  { value: 'nodejs', label: 'Node.js' },
  { value: 'graphic-design', label: 'Graphic Design' },
  { value: 'content-writing', label: 'Content Writing' },
  { value: 'seo', label: 'SEO' },
  { value: 'figma', label: 'Figma' },
  { value: 'python', label: 'Python' },
  { value: 'javascript', label: 'JavaScript' },
];


const ProfilePage = () => {
    const { currentUser } = useAuth();
    const [isEditing, setIsEditing] = useState(false);

    // User data ke liye state banayein
    const [headline, setHeadline] = useState("Senior React Developer | MERN Stack Specialist");
    const [summary, setSummary] = useState("Passionate developer with over 5 years of experience...");
    const [skills, setSkills] = useState([skillOptions[0], skillOptions[1]]); // Default skills

    const handleSave = () => {
        const profileData = { headline, summary, skills };
        console.log("Saving data:", profileData);
        // Yahan hum data ko backend par save karne ka logic likhenge
        setIsEditing(false); // Edit mode se bahar aayein
    };

    return (
        <div className="profile-page-container">
            <div className="profile-card">
                <div className="profile-header">
                    <div className="profile-avatar">
                        <FaUserCircle size={100} />
                    </div>
                    <div className="profile-info">
                        <h2>{currentUser?.displayName}</h2>
                        {isEditing ? (
                            <input 
                                type="text"
                                value={headline}
                                onChange={(e) => setHeadline(e.target.value)}
                                className="profile-input"
                            />
                        ) : (
                            <p className="profile-headline">{headline}</p>
                        )}
                        <p className="profile-email">{currentUser?.email}</p>
                    </div>
                    {isEditing ? (
                        <button onClick={handleSave} className="edit-profile-btn save-btn">Save Changes</button>
                    ) : (
                        <button onClick={() => setIsEditing(true)} className="edit-profile-btn">Edit Profile</button>
                    )}
                </div>

                <div className="profile-body">
                    <div className="profile-section">
                        <h3>Summary</h3>
                        {isEditing ? (
                            <textarea 
                                value={summary}
                                onChange={(e) => setSummary(e.target.value)}
                                rows="5"
                                className="profile-textarea"
                            ></textarea>
                        ) : (
                            <p>{summary}</p>
                        )}
                    </div>

                    <div className="profile-section">
                        <h3>Skills</h3>
                        {isEditing ? (
                            <Select
                                isMulti
                                options={skillOptions}
                                value={skills}
                                onChange={setSkills}
                                className="skills-select"
                                classNamePrefix="select"
                            />
                        ) : (
                            <div className="skills-container">
                                {skills.map(skill => (
                                    <span key={skill.value} className="skill-tag">{skill.label}</span>
                                ))}
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ProfilePage;