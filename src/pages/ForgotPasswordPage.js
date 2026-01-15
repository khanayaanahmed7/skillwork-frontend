// frontend/src/pages/ForgotPasswordPage.js

import React, { useState } from 'react';
import { sendPasswordResetEmail } from "firebase/auth";
import { auth } from '../firebase';
import { Link } from 'react-router-dom';
import './Pages.css';

const ForgotPasswordPage = () => {
    const [email, setEmail] = useState('');
    const [message, setMessage] = useState('');
    const [error, setError] = useState('');

    const handleSubmit = async (e) => {
        e.preventDefault();
        setMessage('');
        setError('');
        try {
            await sendPasswordResetEmail(auth, email);
            setMessage('Password reset link sent! Please check your email inbox.');
        } catch (error) {
            setError('Failed to send reset email. Please check if the email address is correct.');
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
                <form className="auth-form" onSubmit={handleSubmit}>
                    <h2>Reset Password</h2>
                    {error && <p className="auth-error">{error}</p>}
                    {message && <p className="auth-success">{message}</p>}
                    <p className="form-instruction">Enter your email address and we'll send you a link to reset your password.</p>
                    
                    <div className="form-group">
                        <label>Email</label>
                        <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
                    </div>
                    
                    <button type="submit" className="auth-button">Send Reset Link</button>
                    <p className="auth-switch">
                        Remembered your password? <Link to="/login" className="auth-link">Login</Link>
                    </p>
                </form>
            </div>
        </div>
    );
};

export default ForgotPasswordPage;