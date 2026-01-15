// frontend/src/pages/ProjectsPage.js

import React, { useState, useEffect } from 'react';
import axios from 'axios';
import ProjectCard from '../components/ProjectCard';
import { useAuth } from '../context/AuthContext'; // User ki details ke liye
import './Pages.css';

const ProjectsPage = () => {
    const [allProjects, setAllProjects] = useState([]);
    const [recommendedProjects, setRecommendedProjects] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    
    const { currentUser } = useAuth(); // Logged-in user ko get karein

    useEffect(() => {
        const fetchProjectsAndRecommendations = async () => {
            try {
                // Step 1: Backend se saare projects fetch karein (Node.js server)
                const projectsResponse = await axios.get('http://localhost:5000/api/projects');
                setAllProjects(projectsResponse.data);

                // Step 2: Check karein ki user freelancer hai ya nahi
                if (currentUser) {
                    const userProfileResponse = await axios.get(`http://localhost:5000/api/users/${currentUser.uid}`);
                    const userProfile = userProfileResponse.data;

                    // Agar user freelancer hai aur uske paas skills hain, tabhi recommendations maangein
                    if (userProfile.role === 'freelancer' && userProfile.skills && userProfile.skills.length > 0) {
                        
                        // Step 3: AI microservice ko request bhejein
                        try {
                            const recommendationsResponse = await axios.post('http://localhost:5001/recommend', {
                                freelancer_skills: userProfile.skills,
                                all_projects: projectsResponse.data // Hum saare projects bhej rahe hain
                            });
                            setRecommendedProjects(recommendationsResponse.data);
                        } catch (aiError) {
                            console.error("AI service is not responding:", aiError);
                            // Agar AI server nahi chal raha, toh user ko batayein
                            setError("Could not fetch recommendations. The AI service might be down.");
                        }
                    }
                }
            } catch (error) {
                console.error("Failed to fetch projects:", error);
                setError("Could not load projects from the database.");
            } finally {
                setLoading(false);

            }
        };

        fetchProjectsAndRecommendations();
    }, [currentUser]); // currentUser ke badalne par useEffect dobara chalega

    if (loading) {
        return <div style={{textAlign: 'center', padding: '2rem'}}>Loading projects...</div>;
    }

    return (
        <div className="projects-page">
          <div className="page-header">
            <h1>Find Your Next Opportunity</h1>
            <p>Browse through projects or check out opportunities recommended just for you.</p>
          </div>

          {error && <p className="page-error">{error}</p>}

          {/* NAYA SECTION: Recommended Projects */}
          {recommendedProjects.length > 0 && (
            <div className="projects-section">
                <h2 className="section-title">Recommended For You</h2>
                <div className="projects-grid">
                    {recommendedProjects.map(project => (
                      <ProjectCard key={project._id} project={project} />
                    ))}
                </div>
            </div>
          )}

          {/* Puraana Section: All Projects */}
          <div className="projects-section">
             <h2 className="section-title">{recommendedProjects.length > 0 ? "All Projects" : ""}</h2>
              <div className="projects-grid">
                {allProjects.length > 0 ? (
                    allProjects.map(project => (
                      <ProjectCard key={project._id} project={project} />
                    ))
                ) : (
                    <p>No projects found at the moment.</p>
                )}
              </div>
          </div>
        </div>
      );
};

export default ProjectsPage;