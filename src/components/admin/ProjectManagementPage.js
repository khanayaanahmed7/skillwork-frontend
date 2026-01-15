// frontend/src/components/admin/ProjectManagementPage.js

import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';
import './Admin.css';
import { FaEye, FaTrash } from 'react-icons/fa';

const ProjectManagementPage = () => {
    const [projects, setProjects] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchProjects = async () => {
            try {
                const response = await axios.get('http://localhost:5000/api/projects/admin/all');
                setProjects(response.data);
            } catch (error) {
                console.error("Failed to fetch projects:", error);
            } finally {
                setLoading(false);
            }
        };
        fetchProjects();
    }, []);

    const handleDeleteProject = async (projectId) => {
        if (window.confirm("Are you sure you want to delete this project? This will also delete all associated proposals.")) {
            try {
                await axios.delete(`http://localhost:5000/api/projects/${projectId}`);
                setProjects(projects.filter(p => p._id !== projectId));
                alert('Project deleted successfully.');
            } catch (error) {
                console.error("Failed to delete project:", error);
                alert("An error occurred.");
            }
        }
    };

    if (loading) return <div>Loading projects...</div>;

    return (
        <div className="admin-page">
            <h1>Manage Projects</h1>
            <p>Here you can view and delete all projects posted on the platform.</p>
            <div className="dashboard-card">
                <table className="admin-table">
                    <thead>
                        <tr>
                            <th>Project Title</th>
                            <th>Posted By</th>
                            <th>Status</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {projects.map(project => (
                            <tr key={project._id}>
                                <td>{project.title}</td>
                                <td>{project.postedBy ? `${project.postedBy.firstName} ${project.postedBy.lastName}` : 'N/A'}</td>
                                <td>
                                    <span className={`status-badge status-${project.status.toLowerCase().replace(' ', '-')}`}>
                                        {project.status}
                                    </span>
                                </td>
                                <td>
                                    <div className="action-buttons">
                                        <Link to={`/project/${project._id}`} className="action-btn" title="View Project"><FaEye /></Link>
                                        <button onClick={() => handleDeleteProject(project._id)} className="action-btn delete-btn" title="Delete Project">
                                            <FaTrash />
                                        </button>
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default ProjectManagementPage;