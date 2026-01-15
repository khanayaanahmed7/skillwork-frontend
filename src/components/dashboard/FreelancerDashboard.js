// frontend/src/components/dashboard/FreelancerDashboard.js

import React from 'react';
import './Dashboard.css';
import { FaPlus, FaUserEdit } from 'react-icons/fa';

// NAYA BADLAV: Hum 'summary' prop se data lenge
const FreelancerDashboard = ({ summary }) => {
    return (
        <div className="dashboard-content-grid">
            <div className="dashboard-card earnings-overview">
                <h3>Earnings Overview</h3>
                <div className="earning-item">
                    <span>Total Earnings</span>
                    <strong>${summary.totalEarnings || 0}</strong>
                </div>
                <div className="earning-item">
                    <span>Active Projects</span>
                    <strong>{summary.activeProjects || 0}</strong>
                </div>
            </div>

            <div className="dashboard-card proposals-overview">
                <h3>Proposals</h3>
                <div className="proposal-item">
                    <strong>{summary.pendingProposals || 0}</strong>
                    <span>Pending Proposals</span>
                </div>
            </div>

            <div className="dashboard-card quick-actions">
                <h3>Quick Actions</h3>
                <button><FaUserEdit /> Update Profile</button>
                <button><FaPlus /> Find Projects</button>
            </div>
        </div>
    );
};

export default FreelancerDashboard;