// frontend/src/pages/ProjectDetailsPage.js

import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import Modal from '../components/Modal'; // Humein Modal component ki zaroorat padegi
import './Pages.css';

const ProjectDetailsPage = () => {
    const { projectId } = useParams();
    const navigate = useNavigate();
    const { currentUser } = useAuth();

    const [project, setProject] = useState(null);
    const [loading, setLoading] = useState(true);
    
    // NAYI STATES: Modal aur form ke liye
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [coverLetter, setCoverLetter] = useState('');
    const [bidAmount, setBidAmount] = useState('');
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');

    useEffect(() => {
        const fetchProject = async () => {
            try {
                // Ab hum backend se asli data fetch kar rahe hain
                const response = await axios.get(`http://localhost:5000/api/projects/${projectId}`);
                setProject(response.data);
            } catch (err) {
                console.error("Failed to fetch project details", err);
            } finally {
                setLoading(false);
            }
        };
        fetchProject();
    }, [projectId]);

    const handleApply = async (e) => {
        e.preventDefault();
        setError('');
        setSuccess('');

        if (!currentUser) {
            return navigate('/login');
        }

        try {
            const proposalData = {
                projectId: project._id,
                freelancerFirebaseUID: currentUser.uid,
                coverLetter,
                bidAmount: Number(bidAmount)
            };
            
            await axios.post('http://localhost:5000/api/proposals', proposalData);

            setSuccess('Your application was submitted successfully!');
            setIsModalOpen(false); // Modal band karein
        } catch (err) {
            if (err.response && err.response.status === 409) {
                setError(err.response.data.message);
            } else {
                setError('An error occurred. Please try again.');
            }
        }
    };
    
    if (loading) return <div>Loading project...</div>;
    if (!project) return <div>Project not found!</div>;

    return (
        <>
            <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title={`Apply to: ${project.title}`}>
                <form onSubmit={handleApply} className="modal-form">
                    <p>Submit your proposal to the client.</p>
                    {error && <p className="auth-error">{error}</p>}
                    <div className="form-group">
                        <label>Your Bid ($)</label>
                        <input type="number" value={bidAmount} onChange={(e) => setBidAmount(e.target.value)} required className="settings-input"/>
                    </div>
                    <div className="form-group">
                        <label>Cover Letter</label>
                        <textarea rows="6" value={coverLetter} onChange={(e) => setCoverLetter(e.target.value)} required className="settings-input"></textarea>
                    </div>
                    <button type="submit" className="btn-primary-settings">Submit Application</button>
                </form>
            </Modal>

            <div className="project-details-page">
                {success && <p className="auth-success">{success}</p>}
                <div className="details-header">
                    <h1>{project.title}</h1>
                    <span className="details-budget">Budget: ${project.budget}</span>
                </div>
                <div className="details-content">
                    <h3>Project Description</h3>
                    <p>{project.description}</p>
                    <h3>Required Skills</h3>
                    <div className="project-skills">
                        {project.skills.map(skill => (
                            <span key={skill} className="skill-tag">{skill}</span>
                        ))}
                    </div>
                    {/* Sirf logged-in users ko hi button dikhega */}
                    {currentUser && (
                        <button onClick={() => setIsModalOpen(true)} className="apply-now-btn">Apply Now</button>
                    )}
                </div>
            </div>
        </>
    );
};

export default ProjectDetailsPage;