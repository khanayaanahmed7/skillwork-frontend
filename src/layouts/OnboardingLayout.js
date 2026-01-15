// frontend/src/layouts/OnboardingLayout.js

import React from 'react';
// YEH WOH BADLAV HAI JISSE ERROR THEEK HOGA: Outlet ko import karein
import { Outlet, useNavigate } from 'react-router-dom';
import './Layouts.css';
import { FaArrowLeft } from 'react-icons/fa';

const OnboardingLayout = () => {
    const navigate = useNavigate();

    const goBack = () => {
        navigate(-1);
    };

    return (
        <div className="onboarding-layout">
            <header className="onboarding-header">
                <button onClick={goBack} className="back-button">
                    <FaArrowLeft /> Back
                </button>
                <div className="onboarding-logo">
                    SkillWork
                </div>
            </header>
            <main className="onboarding-content">
                <Outlet />
            </main>
        </div>
    );
};

export default OnboardingLayout;