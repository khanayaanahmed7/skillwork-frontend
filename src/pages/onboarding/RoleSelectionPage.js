// frontend/src/pages/onboarding/RoleSelectionPage.js

import React, { useState } from 'react'; // useState ko import karein
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { useAuth } from '../../context/AuthContext';
import './Onboarding.css';
import { FaUserTie, FaUserCog } from 'react-icons/fa';

const RoleSelectionPage = () => {
    const navigate = useNavigate();
    const { currentUser } = useAuth();
    const [loading, setLoading] = useState(false); // NAYI STATE: Loading ko track karne ke liye

    const handleRoleSelection = async (role) => {
        setLoading(true); // Kaam shuru hua

        // NAYA, ZAROORI CHECK: Agar currentUser ya uska displayName abhi tak
        // load nahi hua hai, toh user ko ek second wait karne ke liye bolein.
        if (!currentUser || !currentUser.displayName) {
            alert("User data is still loading. Please wait a moment and try again.");
            setLoading(false); // Kaam khatm hua
            return;
        }

        try {
            const nameParts = currentUser.displayName.split(' ');
            const firstName = nameParts[0] || '';
            const lastName = nameParts.slice(1).join(' ') || '';

            const userData = {
                firebaseUID: currentUser.uid,
                firstName: firstName,
                lastName: lastName,
                email: currentUser.email,
                role: role
            };

            // Hum 'upsert' logic use karenge
            await axios.patch(`http://localhost:5000/api/users/${currentUser.uid}`, userData);

            console.log("User role saved successfully!");

            if (role === 'freelancer') {
                navigate('/welcome/photo-upload'); 
            } else {
                navigate('/dashboard'); 
            }

        } catch (error) {
            console.error("Failed to save user role:", error);
            alert("An error occurred. Please check the console.");
            setLoading(false); // Error aane par bhi kaam khatm hua
        }
    };

    return (
        <div className="onboarding-container">
            <h2>How do you plan to use SkillWork?</h2>
            <p>We'll customize your experience based on your choice.</p>
            <div className="role-options">
                {/* Button ko disable karein jab loading ho raha ho */}
                <div className={`role-card ${loading ? 'disabled' : ''}`} onClick={() => !loading && handleRoleSelection('client')}>
                    <FaUserTie className="role-icon" />
                    <h3>I'm a Client</h3>
                    <p>Hiring for a project</p>
                </div>
                <div className={`role-card ${loading ? 'disabled' : ''}`} onClick={() => !loading && handleRoleSelection('freelancer')}>
                    <FaUserCog className="role-icon" />
                    <h3>I'm a Freelancer</h3>
                    <p>Looking for work</p>
                </div>
            </div>
            {loading && <p style={{marginTop: '1rem'}}>Saving your choice...</p>}
        </div>
    );
};

export default RoleSelectionPage;