// frontend/src/components/admin/AdminDashboard.js

import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './Admin.css';
import { FaUsers, FaProjectDiagram, FaTasks, FaDollarSign } from 'react-icons/fa';

const AdminDashboard = () => {
    const [stats, setStats] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchAdminStats = async () => {
            try {
                const response = await axios.get('http://localhost:5000/api/dashboard/admin-summary');
                setStats(response.data);
            } catch (error) {
                console.error("Failed to fetch admin stats:", error);
            } finally {
                setLoading(false);
            }
        };
        fetchAdminStats();
    }, []);

    if (loading) {
        return <div>Loading dashboard stats...</div>;
    }

    if (!stats) {
        return <div>Could not load stats. Please try again.</div>;
    }

    return (
        <div className="admin-page">
            <h1>Admin Dashboard</h1>
            <p>A quick overview of the platform's activity.</p>

            <div className="stats-grid">
                <div className="stat-card">
                    <div className="stat-icon users">
                        <FaUsers />
                    </div>
                    <div className="stat-info">
                        <p>Total Users</p>
                        <span>{stats.totalUsers}</span>
                    </div>
                </div>
                <div className="stat-card">
                    <div className="stat-icon projects">
                        <FaProjectDiagram />
                    </div>
                    <div className="stat-info">
                        <p>Total Projects</p>
                        <span>{stats.totalProjects}</span>
                    </div>
                </div>
                <div className="stat-card">
                    <div className="stat-icon active-projects">
                        <FaTasks />
                    </div>
                    <div className="stat-info">
                        <p>Active Projects</p>
                        <span>{stats.activeProjects}</span>
                    </div>
                </div>
                <div className="stat-card">
                    <div className="stat-icon revenue">
                        <FaDollarSign />
                    </div>
                    <div className="stat-info">
                        <p>Platform Revenue</p>
                        <span>${stats.platformRevenue.toLocaleString()}</span>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AdminDashboard;