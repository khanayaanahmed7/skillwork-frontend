// frontend/src/pages/PostProjectPage.js

import React, { useState, useEffect } from 'react'; // useEffect ko import karein
import { useNavigate, useParams } from 'react-router-dom'; // useParams ko import karein
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import './Pages.css';

const PostProjectPage = () => {
    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');
    const [budget, setBudget] = useState('');
    const [skills, setSkills] = useState('');
    const { currentUser } = useAuth();
    const navigate = useNavigate();
    const { projectId } = useParams(); // URL se projectId get karein
    const isEditMode = Boolean(projectId); // Agar projectId hai, toh hum Edit Mode mein hain

    useEffect(() => {
        // Agar Edit Mode mein hain, toh project ki details fetch karke form bharein
        if (isEditMode) {
            const fetchProjectData = async () => {
                try {
                    const response = await axios.get(`http://localhost:5000/api/projects/${projectId}`);
                    const project = response.data;
                    setTitle(project.title);
                    setDescription(project.description);
                    setBudget(project.budget);
                    setSkills(project.skills.join(', ')); // Skills array ko comma-separated string banayein
                } catch (error) {
                    console.error("Failed to fetch project data for editing", error);
                    navigate('/dashboard/my-projects'); // Agar error aaye toh wapis bhej dein
                }
            };
            fetchProjectData();
        }
    }, [projectId, isEditMode, navigate]);

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!currentUser) return navigate('/login');

        const projectData = {
            title,
            description,
            budget: Number(budget),
            skills: skills.split(',').map(skill => skill.trim()),
            firebaseUID: currentUser.uid
        };

        try {
            if (isEditMode) {
                // Edit Mode mein PATCH request bhejenge
                await axios.patch(`http://localhost:5000/api/projects/${projectId}`, projectData);
                alert('Project updated successfully!');
            } else {
                // Naya project banane ke liye POST request
                await axios.post('http://localhost:5000/api/projects', projectData);
                alert('Project posted successfully!');
            }
            navigate('/dashboard/my-projects');
        } catch (error) {
            console.error("Failed to save project:", error);
            alert("An error occurred. Please try again.");
        }
    };

    return (
        <div className="form-page-container">
            <form className="project-form" onSubmit={handleSubmit}>
                {/* Title ko Edit Mode ke hisaab se badlein */}
                <h2>{isEditMode ? 'Edit Your Project' : 'Post a New Project'}</h2>
                <p>{isEditMode ? 'Update the details below.' : 'Fill out the details below.'}</p>
                
                {/* Baaki ka form same rahega */}
                <div className="form-group">
                    <label htmlFor="title">Project Title</label>
                    <input type="text" id="title" value={title} onChange={(e) => setTitle(e.target.value)} required />
                </div>
                <div className="form-group">
                    <label htmlFor="description">Project Description</label>
                    <textarea id="description" value={description} onChange={(e) => setDescription(e.target.value)} rows="6" required></textarea>
                </div>
                <div className="form-group">
                    <label htmlFor="budget">Budget ($)</label>
                    <input type="number" id="budget" value={budget} onChange={(e) => setBudget(e.target.value)} required />
                </div>
                <div className="form-group">
                    <label htmlFor="skills">Required Skills</label>
                    <input type="text" id="skills" value={skills} onChange={(e) => setSkills(e.target.value)} required />
                    <small>Please provide a comma-separated list of skills.</small>
                </div>

                <button type="submit" className="auth-button">
                    {isEditMode ? 'Update Project' : 'Submit Project'}
                </button>
            </form>
        </div>
    );
};

export default PostProjectPage;