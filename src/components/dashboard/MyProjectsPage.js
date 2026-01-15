// frontend/src/components/dashboard/MyProjectsPage.js

import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import { useAuth } from '../../context/AuthContext';
import './Dashboard.css';
import { FaEye, FaEdit, FaTrash, FaCheckCircle, FaFileAlt } from 'react-icons/fa';

const MyProjectsPage = () => {
    const { currentUser } = useAuth();
    
    const [projects, setProjects] = useState([]);
    const [loading, setLoading] = useState(true);
    const [userRole, setUserRole] = useState('');

    useEffect(() => {
        let isMounted = true; // Cleanup ke liye
        const fetchUserDataAndProjects = async () => {
            if (currentUser) {
                try {
                    const profileResponse = await axios.get(`http://localhost:5000/api/users/${currentUser.uid}`);
                    if (!isMounted) return;
                    const role = profileResponse.data.role;
                    setUserRole(role);

                    let projectsData = [];
                    if (role === 'client') {
                        const response = await axios.get(`http://localhost:5000/api/projects/my-projects/${currentUser.uid}`);
                        if (isMounted) projectsData = response.data;
                    } else if (role === 'freelancer') {
                        const response = await axios.get(`http://localhost:5000/api/proposals/freelancer/${currentUser.uid}`);
                        if (!isMounted) return;
                        
                        const acceptedProposals = response.data.filter(p => p.status === 'Accepted' || p.status === 'Completed');
                        
                        if (acceptedProposals.length > 0) {
                            const projectDetailsPromises = acceptedProposals.map(p => axios.get(`http://localhost:5000/api/projects/${p.projectId?._id}`));
                            const projectDetailsResponses = await Promise.all(projectDetailsPromises);
                            if (isMounted) projectsData = projectDetailsResponses.map(res => res.data);
                        }
                    }
                    if (isMounted) setProjects(projectsData);
                } catch (error) {
                    console.error("Failed to fetch data for My Projects page:", error);
                } finally {
                    if (isMounted) setLoading(false);
                }
            } else {
                setLoading(false);
            }
        };
        fetchUserDataAndProjects();
        return () => { isMounted = false; }; // Component unmount hone par state update rokein
    }, [currentUser]);

    const handleProjectStatusUpdate = async (projectId, newStatus) => {
        if (!window.confirm(`Are you sure you want to mark this project as "${newStatus}"?`)) return;
        try {
            await axios.patch(`http://localhost:5000/api/projects/${projectId}/status`, { status: newStatus });
            setProjects(projects.map(p => p._id === projectId ? { ...p, status: newStatus } : p));
        } catch (error) {
            console.error("Failed to update project status:", error);
        }
    };

    const handleProjectDelete = async (projectId) => {
        if (window.confirm("Are you sure you want to delete this project? This cannot be undone.")) {
            try {
                await axios.delete(`http://localhost:5000/api/projects/${projectId}`);
                setProjects(projects.filter(p => p._id !== projectId));
                alert("Project deleted successfully.");
            } catch (error) {
                console.error("Failed to delete project", error);
                alert("An error occurred.");
            }
        }
    };

    if (loading) return <div>Loading your projects...</div>;

    return (
        <div className="my-projects-page">
            <h1>My Projects</h1>
            <p>{userRole === 'client' ? 'Manage your posted projects.' : 'Track your active projects.'}</p>
            <div className="dashboard-card projects-table-card">
                <table className="projects-table">
                    <thead>
                        <tr>
                            <th>Project Title</th>
                            <th>Status</th>
                            <th>{userRole === 'client' ? 'Proposals' : 'Budget'}</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {projects.length > 0 ? (
                            projects.map(project => (
                                <tr key={project._id}>
                                    <td><strong>{project.title}</strong></td>
                                    <td><span className={`status-badge status-${project.status.toLowerCase().replace(' ', '-')}`}>{project.status}</span></td>
                                    <td>{userRole === 'client' ? project.proposalCount : `$${project.budget}`}</td>
                                    <td>
                                        <div className="action-buttons">
                                            {userRole === 'client' && 
                                                <Link to={`/project/${project._id}/proposals`} className="action-btn" title="View Proposals"><FaFileAlt /></Link>}
                                            <Link to={`/project/${project._id}`} className="action-btn" title="View Project"><FaEye /></Link>
                                            
                                            {userRole === 'client' && project.status === 'Open' && (
                                                <>
                                                    <Link to={`/edit-project/${project._id}`} className="action-btn edit-btn" title="Edit"><FaEdit /></Link>
                                                    <button onClick={() => handleProjectDelete(project._id)} className="action-btn delete-btn" title="Delete"><FaTrash /></button>
                                                </>
                                            )}
                                            {userRole === 'client' && project.status === 'In Progress' && (
                                                <button className="action-btn complete-btn" onClick={() => handleProjectStatusUpdate(project._id, 'Completed')} title="Mark as Complete"><FaCheckCircle /></button>
                                            )}
                                        </div>
                                    </td>
                                </tr>
                            ))
                        ) : (
                            <tr><td colSpan="4" style={{ textAlign: 'center' }}>You have no projects yet.</td></tr>
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default MyProjectsPage;