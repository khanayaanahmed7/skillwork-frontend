// frontend/src/pages/ExploreFreelancersPage.js

import React, { useState, useEffect } from 'react';
import axios from 'axios';
import FreelancerCard from '../components/FreelancerCard';
import './Pages.css';

const ExploreFreelancersPage = () => {
    const [freelancers, setFreelancers] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchFreelancers = async () => {
            try {
                const response = await axios.get('http://localhost:5000/api/users/freelancers');
                setFreelancers(response.data);
            } catch (error) {
                console.error("Failed to fetch freelancers:", error);
            } finally {
                setLoading(false);
            }
        };
        fetchFreelancers();
    }, []);

    if (loading) return <div className="loading-container">Loading freelancers...</div>;

    return (
        <div className="explore-page">
            <div className="page-header">
                <h1>Explore Our Talent</h1>
                <p>Find the perfect freelancer with the skills you need for your next project.</p>
            </div>
            <div className="freelancer-grid">
                {freelancers.length > 0 ? (
                    freelancers.map(freelancer => (
                        <FreelancerCard key={freelancer._id} freelancer={freelancer} />
                    ))
                ) : (
                    <p>No freelancers found at the moment.</p>
                )}
            </div>
        </div>
    );
};

export default ExploreFreelancersPage;