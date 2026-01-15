// frontend/src/components/Navbar.js

import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { auth } from '../firebase';
import './Components.css'; 
import { FaBars, FaTimes } from 'react-icons/fa';

const Navbar = () => {
  const { currentUser } = useAuth();
  const navigate = useNavigate();
  const [isMobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleLogout = async () => {
    try {
      await auth.signOut();
      navigate('/login');
    } catch (error) {
      console.error("Failed to log out", error);
    }
  };

  const toggleMobileMenu = () => {
    setMobileMenuOpen(!isMobileMenuOpen);
  };

  const closeMobileMenu = () => {
    setMobileMenuOpen(false);
  }

  return (
    <nav className="navbar">
      {/* --- Left Side --- */}
      <Link to="/" className="navbar-brand" onClick={closeMobileMenu}>SkillWork</Link>
      
      {/* --- Middle (Centered) Links --- */}
      <div className={isMobileMenuOpen ? "navbar-links open" : "navbar-links"}>
        <Link to="/" onClick={closeMobileMenu}>Home</Link>
        <Link to="/projects" onClick={closeMobileMenu}>Browse Projects</Link>
        <Link to="/blog" onClick={closeMobileMenu}>Blog</Link>
        
        {currentUser && (
          <>
            <Link to="/dashboard" onClick={closeMobileMenu}>Dashboard</Link>
            <Link to="/post-project" className="nav-button" onClick={closeMobileMenu}>Post a Project</Link>
          </>
        )}

        {/* --- Mobile-only Auth Links --- */}
        <div className="mobile-auth-links">
          {currentUser ? (
            <>
              <Link to="/my-profile" className="nav-link-mobile" onClick={closeMobileMenu}>Profile ({currentUser.displayName})</Link>
              <button onClick={() => { handleLogout(); closeMobileMenu(); }} className="logout-button-mobile">Logout</button>
            </>
          ) : (
            <>
              <Link to="/login" className="nav-link-mobile" onClick={closeMobileMenu}>Login</Link>
              <Link to="/signup" className="action-button-mobile" onClick={closeMobileMenu}>Sign Up</Link>
            </>
          )}
        </div>
      </div>

      {/* --- Right Side --- */}
      <div className="navbar-action-desktop">
         {currentUser ? (
          <div className="navbar-user-actions">
            <Link to="/dashboard" className="user-profile-link">{currentUser.displayName}</Link>
            <button onClick={handleLogout} className="logout-button">Logout</button>
          </div>
        ) : (
          <div className="navbar-guest-actions">
            <Link to="/login" className="login-link">Login</Link>
            <Link to="/signup" className="action-button">Sign Up</Link> 
          </div>
        )}
      </div>

      <div className="hamburger-menu" onClick={toggleMobileMenu}>
        {isMobileMenuOpen ? <FaTimes /> : <FaBars />}
      </div>
    </nav>
  );
};

export default Navbar;