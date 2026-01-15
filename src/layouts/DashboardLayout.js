// frontend/src/layouts/DashboardLayout.js

import React, { useState, useEffect } from 'react';
import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import { auth } from '../firebase';
import './Layouts.css';
import { FaTachometerAlt, FaBriefcase, FaFileAlt, FaUser, FaUsers, FaSignOutAlt, FaCog, FaPlusSquare, FaProjectDiagram, FaPenSquare, FaCheckSquare } from 'react-icons/fa';
import Navbar from '../components/Navbar';

const SidebarLinks = ({ userRole }) => {
    // Admin ke liye naye links
    if (userRole === 'admin') {
        return (
            <>
                <NavLink to="/dashboard/admin" end><FaTachometerAlt /> Admin Home</NavLink>
                <NavLink to="/dashboard/admin/users"><FaUsers /> Manage Users</NavLink>
                <NavLink to="/dashboard/admin/projects"><FaProjectDiagram /> Manage Projects</NavLink>
                <NavLink to="/dashboard/admin/blogs"><FaPenSquare /> Manage Blogs</NavLink>
                <NavLink to="/dashboard/admin/verify"><FaCheckSquare /> Verify Certificates</NavLink> 
            </>
        );
    }
    
    if (userRole === 'client') {
        return (
            <>
                <NavLink to="/dashboard" end><FaTachometerAlt /> Dashboard</NavLink>
                <NavLink to="/dashboard/my-projects"><FaBriefcase /> My Projects</NavLink>
                <NavLink to="/dashboard/proposals"><FaFileAlt /> Proposals</NavLink>
                <NavLink to="/dashboard/my-freelancers"><FaUsers /> My Freelancers</NavLink>
                <NavLink to="/post-project"><FaPlusSquare /> Post a New Project</NavLink>
            </>
        );
    } 
    
    // Freelancer
    return (
        <>
            <NavLink to="/dashboard" end><FaTachometerAlt /> Dashboard</NavLink>
            <NavLink to="/dashboard/my-projects"><FaBriefcase /> My Projects</NavLink>
            <NavLink to="/dashboard/proposals"><FaFileAlt /> My Proposals</NavLink>
            <NavLink to="/dashboard/my-profile"><FaUser /> My Profile</NavLink>
        </>
    );
};

const DashboardLayout = () => {
    const { currentUser, loading: authLoading } = useAuth();
    const navigate = useNavigate();
    
    const [userProfile, setUserProfile] = useState(null);
    const [loadingProfile, setLoadingProfile] = useState(true);

    useEffect(() => {
        if (authLoading) return;

        if (currentUser) {
            const fetchUserProfile = async () => {
                try {
                    const response = await axios.get(`http://localhost:5000/api/users/${currentUser.uid}`);
                    const profile = response.data;
                    
                    // Freelancer ke liye onboarding check
                    if (profile && profile.role === 'freelancer' && !profile.onboardingComplete) {
                        navigate('/welcome');
                        return;
                    }
                    setUserProfile(profile);
                } catch (error) {
                    if (error.response && error.response.status === 404) navigate('/welcome');
                } finally {
                    setLoadingProfile(false);
                }
            };
            fetchUserProfile();
        } else {
            setLoadingProfile(false);
            navigate('/login');
        }
    }, [currentUser, authLoading, navigate]);

    const handleLogout = async () => {
        try {
            await auth.signOut();
            navigate('/login');
        } catch (error) {
            console.error("Failed to log out", error);
        }
    };

    if (loadingProfile || authLoading) return <div>Loading Dashboard...</div>;
    if (!userProfile) return <div>Redirecting...</div>;

    return (
        <div className="dashboard-wrapper">
            <Navbar />
            <div className="dashboard-layout">
                <aside className="sidebar">
                    <nav className="sidebar-nav">
                        <SidebarLinks userRole={userProfile.role} />
                    </nav>
                    <div className="sidebar-footer">
                        {/* Admin ko Settings page ki zaroorat nahi hai */}
                        {userProfile.role !== 'admin' &&
                            <NavLink to="/dashboard/settings" className="sidebar-link-button"><FaCog /> Settings</NavLink>
                        }
                        <button onClick={handleLogout} className="logout-button-sidebar"><FaSignOutAlt /> Logout</button>
                    </div>
                </aside>
                <div className="main-content">
                    <main className="content-area">
                        <Outlet context={{ userProfile, setUserProfile }} /> 
                    </main>
                </div>
            </div>
        </div>
    );
};

export default DashboardLayout;