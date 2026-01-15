// frontend/src/components/dashboard/ProposalsPage.js

import React, { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import axios from 'axios';
import { Link } from 'react-router-dom';
import './Dashboard.css';
import { FaEye, FaTrash } from 'react-icons/fa';

const ProposalsPage = () => {
    const { currentUser } = useAuth();
    
    const [proposals, setProposals] = useState([]);
    const [loading, setLoading] = useState(true);
    const [userRole, setUserRole] = useState('');

    useEffect(() => {
        const fetchUserDataAndProposals = async () => {
            if (currentUser) {
                try {
                    // Step 1: Pehle user ka role fetch karein
                    const profileResponse = await axios.get(`http://localhost:5000/api/users/${currentUser.uid}`);
                    const role = profileResponse.data.role;
                    setUserRole(role);

                    // Step 2: Role ke hisaab se proposals fetch karein
                    let endpoint = '';
                    if (role === 'freelancer') {
                        endpoint = `http://localhost:5000/api/proposals/freelancer/${currentUser.uid}`;
                    } else { // client
                        endpoint = `http://localhost:5000/api/proposals/client/${currentUser.uid}`;
                    }
                    const proposalsResponse = await axios.get(endpoint);
                    setProposals(proposalsResponse.data);

                } catch (error) {
                    console.error("Failed to fetch data:", error);
                } finally {
                    setLoading(false);
                }
            }
        };
        fetchUserDataAndProposals();
    }, [currentUser]);
    
    // Proposal ka status update karne ke liye function
    const handleStatusUpdate = async (proposalId, newStatus) => {
        try {
            await axios.patch(`http://localhost:5000/api/proposals/${proposalId}`, { status: newStatus });
            // Status update hone ke baad, list ko locally refresh karein
            setProposals(proposals.map(p => 
                p._id === proposalId ? { ...p, status: newStatus } : p
            ));
        } catch (error) {
            console.error(`Failed to update proposal to ${newStatus}`, error);
            alert('An error occurred. Please try again.');
        }
    };

    const handleDeleteProposal = async (proposalId) => {
        if (window.confirm("Are you sure you want to delete this proposal?")) {
            try {
                await axios.delete(`http://localhost:5000/api/proposals/${proposalId}`);
                // UI se proposal hata dein
                setProposals(proposals.filter(p => p._id !== proposalId));
            } catch (error) {
                console.error("Failed to delete proposal", error);
                alert("An error occurred.");
            }
        }
    };

    if (loading) return <div>Loading proposals...</div>;

    // FREELANCER VIEW
    const renderFreelancerView = () => (
        <table className="proposals-table">
            <thead>
                <tr>
                    <th>Project Title</th>
                    <th>My Bid</th>
                    <th>Status</th>
                    <th>Date Submitted</th>
                </tr>
            </thead>
            <tbody>
                {proposals.map(p => (
                    <tr key={p._id}>
                        <td><Link to={`/project/${p.projectId?._id}`}>{p.projectId?.title || 'Project Deleted'}</Link></td>
                        <td>${p.bidAmount}</td>
                        <td><span className={`status-badge status-${p.status.toLowerCase()}`}>{p.status}</span></td>
                        <td>{new Date(p.createdAt).toLocaleDateString()}</td>
                    </tr>
                ))}
            </tbody>
        </table>
    );

    // CLIENT VIEW
    const renderClientView = () => (
        <table className="proposals-table">
             <thead>
                <tr>
                    <th>Freelancer</th>
                    <th>Project Title</th>
                    <th>Bid</th>
                    <th>Status</th>
                    <th>Actions</th>
                </tr>
            </thead>
            <tbody>
                {proposals.map(p => (
                    <tr key={p._id}>
                        <td>{p.freelancerId?.firstName} {p.freelancerId?.lastName || 'N/A'}</td>
                        <td><Link to={`/project/${p.projectId?._id}`}>{p.projectId?.title || 'N/A'}</Link></td>
                        <td>${p.bidAmount}</td>
                        <td><span className={`status-badge status-${p.status.toLowerCase()}`}>{p.status}</span></td>
                        <td>
                            <div className="proposal-action-buttons">
                                {/* NAYA "View Profile" BUTTON */}
                                <Link to={`/profile/${p.freelancerId?.firebaseUID}`} className="action-btn view-btn" title="View Profile">
                                    <FaEye />
                                </Link>

                                {p.status === 'Pending' && (
                                    <>
                                        <button className="btn-accept" onClick={() => handleStatusUpdate(p._id, 'Accepted')}>Accept</button>
                                        <button className="btn-reject" onClick={() => handleStatusUpdate(p._id, 'Rejected')}>Reject</button>
                                    </>
                                )}

                                {/* NAYA "Delete Proposal" BUTTON */}
                                <button className="action-btn delete-btn" title="Delete Proposal" onClick={() => handleDeleteProposal(p._id)}>
                                    <FaTrash />
                                </button>
                            </div>
                        </td>
                    </tr>
                ))}
            </tbody>
        </table>
    );

    return (
        <div className="proposals-page">
            <h1>{userRole === 'freelancer' ? 'My Submitted Proposals' : 'Proposals Received'}</h1>
            <div className="dashboard-card">
                {proposals.length > 0 ? (
                    userRole === 'freelancer' ? renderFreelancerView() : renderClientView()
                ) : (
                    <p>No proposals found.</p>
                )}
            </div>
        </div>
    );
};

export default ProposalsPage;