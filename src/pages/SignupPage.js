// frontend/src/pages/SignupPage.js

import React, { useState } from 'react';
import { createUserWithEmailAndPassword, updateProfile } from "firebase/auth";
import { auth } from '../firebase';
import { Link, useNavigate } from 'react-router-dom';
import './Pages.css';
import { FaEye, FaEyeSlash } from 'react-icons/fa';

const SignupPage = () => {
    const [firstName, setFirstName] = useState('');
    const [lastName, setLastName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [passwordVisible, setPasswordVisible] = useState(false);
    const [error, setError] = useState('');
    const navigate = useNavigate();

    const handleSignup = async (e) => {
        e.preventDefault();
        if (password !== confirmPassword) {
            return setError("Passwords do not match.");
        }
        setError('');

        try {
            const displayName = `${firstName} ${lastName}`;
            const userCredential = await createUserWithEmailAndPassword(auth, email, password);
            await updateProfile(userCredential.user, { displayName });

            // YEH SABSE ZAROORI BADLAV HAI
            // Signup successful hone par onboarding flow shuru karein
            navigate('/welcome');

        } catch (error) {
            setError('Failed to create an account. The email may already be in use.');
            console.error("Signup Error:", error);
        }
    };

    return (
        <div className="auth-page">
            <div className="auth-branding">
                <div className="logo-container">
                    <div className="logo-icon">S</div>
                    <span className="logo-text">SkillWork</span>
                </div>
                <p className="branding-tagline">Find freelance work with ease.</p>
            </div>
            <div className="auth-form-container">
                <form className="auth-form" onSubmit={handleSignup}>
                    <h2>Create an Account</h2>
                    {error && <p className="auth-error">{error}</p>}
                    
                    <div className="form-group">
                        <label>First Name</label>
                        <input type="text" value={firstName} onChange={(e) => setFirstName(e.target.value)} required />
                    </div>

                    <div className="form-group">
                        <label>Last Name</label>
                        <input type="text" value={lastName} onChange={(e) => setLastName(e.target.value)} required />
                    </div>

                    <div className="form-group">
                        <label>Email</label>
                        <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
                    </div>

                    <div className="form-group password-group">
                        <label>Password</label>
                        <input 
                            type={passwordVisible ? "text" : "password"} 
                            value={password} 
                            onChange={(e) => setPassword(e.target.value)} 
                            required 
                        />
                        <span onClick={() => setPasswordVisible(!passwordVisible)} className="password-toggle-icon">
                            {passwordVisible ? <FaEyeSlash /> : <FaEye />}
                        </span>
                    </div>
                    <div className="form-group password-group">
                        <label>Confirm Password</label>
                        <input 
                            type={passwordVisible ? "text" : "password"} 
                            value={confirmPassword} 
                            onChange={(e) => setConfirmPassword(e.target.value)} 
                            required 
                        />
                    </div>
                    <button type="submit" className="auth-button">Create Account</button>
                    <p className="auth-switch">
                        Already have an account? <Link to="/login" className="auth-link">Login</Link>
                    </p>
                </form>
            </div>
        </div>
    );
};

export default SignupPage;