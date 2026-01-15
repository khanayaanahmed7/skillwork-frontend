// frontend/src/pages/PublicProfilePage.js

import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import { FaUserCircle, FaBriefcase, FaGraduationCap, FaCertificate, FaBuilding, FaEdit, FaProjectDiagram, FaFileSignature } from 'react-icons/fa';
import './Pages.css';

const PublicProfilePage = () => {
    const { userId } = useParams(); // Yeh uss user ki ID hai jiski profile dekhi jaa rahi hai
    const { currentUser } = useAuth(); // Yeh woh user hai jo profile dekh raha hai
    
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchUserProfile = async () => {
            try {
                // Hum backend ko batayenge ki page kaun dekh raha hai
                const response = await axios.get(`http://localhost:5000/api/users/get-public-profile/${userId}`, {
                    params: {
                        viewerId: currentUser ? currentUser.uid : null
                    }
                });
                setUser(response.data);
            } catch (error) {
                console.error("Failed to fetch user profile", error);
            } finally {
                setLoading(false);
            }
        };
        fetchUserProfile();
    }, [userId, currentUser]);

    if (loading) return <div className="loading-container">Loading profile...</div>;
    if (!user) return <div className="loading-container">User not found.</div>;

    const renderFreelancerProfile = () => (
        <div className="profile-body">
            {/* YEH WOH BADLAV HAI JISSE ERROR THEEK HOGA */}
            {/* Stats sirf tabhi dikhayein jab backend se 'stats' ka data aaye */}
            {user.stats && (
                <div className="profile-stats">
                    <div className="stat-item">
                        <FaBriefcase />
                        <span>{user.stats.projectsWorkingOn || 0}</span>
                        <p>Active Projects</p>
                    </div>
                    <div className="stat-item">
                        <FaFileSignature />
                        <span>{user.stats.totalProposals || 0}</span>
                        <p>Proposals Sent</p>
                    </div>
                </div>
            )}

            <div className="profile-section">
                <h3>Summary</h3>
                <p>{user.summary || 'No summary provided.'}</p>
            </div>
            <div className="profile-section">
                <h3>Skills</h3>
                <div className="skills-container">
                    {user.skills?.length > 0 ? user.skills.map(skill => <span key={skill} className="skill-tag">{skill}</span>) : <p>No skills added.</p>}
                </div>
            </div>
            <div className="profile-section">
                <h3><FaBuilding /> Experience</h3>
                {user.experiences?.length > 0 ? user.experiences.map((exp, index) => (
                    <div key={index} className="public-item-card">
                        <strong>{exp.title}</strong>
                        <p>{exp.company} | {exp.startDate} - {exp.endDate}</p>
                    </div>
                )) : <p>No experience added yet.</p>}
            </div>
            <div className="profile-section">
                <h3><FaGraduationCap /> Education</h3>
                {user.education?.length > 0 ? user.education.map((edu, index) => (
                    <div key={index} className="public-item-card">
                        <strong>{edu.degree} in {edu.field}</strong>
                        <p>{edu.school} | {edu.startDate} - {edu.endDate}</p>
                    </div>
                )) : <p>No education added yet.</p>}
            </div>
            <div className="profile-section">
                <h3><FaCertificate /> Certifications</h3>
                {user.certifications?.length > 0 ? user.certifications.map((cert, index) => (
                    <div key={index} className="public-item-card">
                        <strong>
                            {cert.name}
                            {cert.verified && <span className="verified-badge">✔️ Verified</span>}
                        </strong>
                        <p>{cert.organization} | Issued: {cert.date}</p>
                        {cert.imageUrl && <a href={cert.imageUrl} target="_blank" rel="noopener noreferrer">View Certificate</a>}
                    </div>
                )) : <p>No certifications added yet.</p>}
            </div>
        </div>
    );

    const renderClientProfile = () => (
        <div className="profile-body">
             <div className="profile-stats">
                <div className="stat-item">
                    <FaBriefcase />
                    <span>{user.stats?.activeProjects || 0}</span>
                    <p>Active Projects</p>
                </div>
                <div className="stat-item">
                    <FaProjectDiagram />
                    <span>{user.stats?.totalProjectsPosted || 0}</span>
                    <p>Total Projects Posted</p>
                </div>
            </div>
            <div className="profile-section">
                <h3>About This Client</h3>
                <p>This user is a client, focused on hiring talented freelancers for their projects.</p>
            </div>
        </div>
    );

    return (
        <div className="public-profile-page">
            <div className="dashboard-card profile-card">
                <div className="profile-header public">
                    <div className="profile-avatar-large">
                        {user.profilePhotoUrl ? <img src={user.profilePhotoUrl} alt="profile" className="profile-avatar-image"/> : <FaUserCircle size={100} />}
                    </div>
                    <div className="profile-info">
                        <h2>{user.firstName} {user.lastName}</h2>
                        {user.role === 'freelancer' && <p className="profile-headline">{user.headline || 'No headline'}</p>}
                    </div>
                    {currentUser && currentUser.uid === userId && (
                        <Link to="/dashboard/my-profile" className="edit-profile-btn public" title="Edit Profile"><FaEdit /></Link>
                    )}
                </div>
                {user.role === 'freelancer' ? renderFreelancerProfile() : renderClientProfile()}
            </div>
        </div>
    );
};

export default PublicProfilePage;