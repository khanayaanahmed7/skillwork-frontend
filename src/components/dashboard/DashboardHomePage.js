// frontend/src/components/dashboard/DashboardHomePage.js

import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useAuth } from '../../context/AuthContext';
import { useOutletContext } from 'react-router-dom';
import FreelancerDashboard from './FreelancerDashboard';
import ClientDashboard from './ClientDashboard';
import AdminDashboard from '../admin/AdminDashboard'; // Admin Dashboard ko import karein

const DashboardHomePage = () => {
    const { currentUser } = useAuth();
    const { userProfile } = useOutletContext(); 
    
    const [summaryData, setSummaryData] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (currentUser && userProfile) {
            // NAYA BADLAV: Admin ke liye alag endpoint
            let endpoint = '';
            if (userProfile.role === 'admin') {
                endpoint = `http://localhost:5000/api/dashboard/admin-summary`;
            } else {
                endpoint = `http://localhost:5000/api/dashboard/summary/${currentUser.uid}`;
            }

            const fetchSummary = async () => {
                try {
                    const response = await axios.get(endpoint);
                    setSummaryData(response.data);
                } catch (error) {
                    console.error("Failed to fetch dashboard summary:", error);
                } finally {
                    setLoading(false);
                }
            };
            fetchSummary();
        }
    }, [currentUser, userProfile]);

    if (loading) {
        return <div>Loading dashboard data...</div>;
    }

    if (!userProfile || !summaryData) {
        return <div>Could not load dashboard data. Please try refreshing.</div>;
    }
    
    // NAYA, SMART LOGIC: Ab hum teeno roles check karenge
    const renderDashboardByRole = () => {
        switch (userProfile.role) {
            case 'admin':
                return <AdminDashboard summary={summaryData} />;
            case 'freelancer':
                return <FreelancerDashboard summary={summaryData} />;
            case 'client':
                return <ClientDashboard summary={summaryData} />;
            default:
                return <div>Invalid user role.</div>;
        }
    }

    return (
        <div>
            <h1>Dashboard</h1>
            {renderDashboardByRole()}
        </div>
    );
};

export default DashboardHomePage;