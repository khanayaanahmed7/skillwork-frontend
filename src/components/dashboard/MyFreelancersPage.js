// frontend/src/components/dashboard/MyFreelancersPage.js

import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useAuth } from '../../context/AuthContext';
import { FaUserCircle } from 'react-icons/fa';
import './Dashboard.css';

const MyFreelancersPage = () => {
    const { currentUser } = useAuth();
    const [hired, setHired] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (currentUser) {
            const fetchHiredFreelancers = async () => {
                try {
                    const response = await axios.get(`http://localhost:5000/api/proposals/hired/${currentUser.uid}`);
                    setHired(response.data);
                } catch (error) {
                    console.error("Failed to fetch hired freelancers:", error);
                } finally {
                    setLoading(false);
                }
            };
            fetchHiredFreelancers();
        }
    }, [currentUser]);

    if (loading) {
        return <div>Loading your freelancers...</div>;
    }

    return (
        <div className="my-freelancers-page">
            <h1>My Freelancers</h1>
            <p>A list of all the freelancers you are currently working with.</p>
            
            <div className="freelancer-card-grid">
                {hired.length > 0 ? (
                    hired.map(({ freelancerId, projectId, _id }) => (
                        <div key={_id} className="freelancer-card">
                            {freelancerId.profilePhotoUrl ? (
                                <img src={freelancerId.profilePhotoUrl} alt="freelancer" className="freelancer-avatar" />
                            ) : (
                                <div className="freelancer-avatar-placeholder">
                                    <FaUserCircle size={60} />
                                </div>
                            )}
                            <h4>{freelancerId.firstName} {freelancerId.lastName}</h4>
                            <p className="freelancer-headline">{freelancerId.headline || 'No headline'}</p>
                            <div className="hired-for-project">
                                Hired for: <strong>{projectId.title}</strong>
                            </div>
                        </div>
                    ))
                ) : (
                    <div className="dashboard-card"><p>You haven't hired any freelancers yet.</p></div>
                )}
            </div>
        </div>
    );
};

export default MyFreelancersPage;