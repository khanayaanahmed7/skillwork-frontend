// frontend/src/components/dashboard/ClientDashboard.js

import React from 'react';
import './Dashboard.css';
import { FaPlus, FaSearch } from 'react-icons/fa';

// NAYA BADLAV: Hum 'summary' prop se data lenge
const ClientDashboard = ({ summary }) => {
    return (
        <div className="dashboard-content-grid client-dashboard">
            <div className="dashboard-card project-overview">
                <h3>Project Overview</h3>
                <div className="overview-stats">
                    <div className="stat-item">
                        <strong>{summary.activeProjects || 0}</strong>
                        <span>Active Projects</span>
                    </div>
                    <div className="stat-item">
                        <strong>{summary.completedProjects || 0}</strong>
                        <span>Completed Projects</span>
                    </div>
                    <div className="stat-item">
                        <strong>{summary.pendingProposals || 0}</strong>
                        <span>Pending Proposals</span>
                    </div>
                </div>
            </div>
            
            <div className="dashboard-card payments-overview">
                 <h3>Payments Overview</h3>
                 <div className="payment-item">
                    <span>Total Spent</span>
                    <strong>${summary.totalSpent || 0}</strong>
                </div>
            </div>

            <div className="dashboard-card quick-actions">
                <h3>Quick Actions</h3>
                <button><FaPlus /> Post a New Project</button>
                <button><FaSearch /> View Freelancers</button>
            </div>
        </div>
    );
};

export default ClientDashboard;