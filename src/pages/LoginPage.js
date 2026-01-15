// frontend/src/pages/LoginPage.js

import React, { useState } from 'react';
import { signInWithEmailAndPassword } from "firebase/auth";
import { auth } from '../firebase';
import { Link, useNavigate } from 'react-router-dom';
import './Pages.css';

const LoginPage = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const navigate = useNavigate();

    const handleLogin = async (e) => {
        e.preventDefault();
        setError('');
        try {
            await signInWithEmailAndPassword(auth, email, password);
            // Login successful hone par seedha dashboard par bhejein
            navigate('/dashboard');
        } catch (error) {
            setError('Failed to log in. Please check your email and password.');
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
                <form className="auth-form" onSubmit={handleLogin}>
                    <h2>Login</h2>
                    {error && <p className="auth-error">{error}</p>}
                    <div className="form-group">
                        <label>Email</label>
                        <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
                    </div>
                    <div className="form-group">
                        <label>Password</label>
                        <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} required />
                    </div>
                    <div className="form-options">
                        <div className="remember-me">
                            <input type="checkbox" id="remember"/>
                            <label htmlFor="remember">Remember me</label>
                        </div>
                        <Link to="/forgot-password" className="auth-link">Forgot Password?</Link>
                    </div>
                    <button type="submit" className="auth-button">Login</button>
                    <p className="auth-switch">
                        Don't have an account? <Link to="/signup" className="auth-link">Register</Link>
                    </p>
                </form>
            </div>
        </div>
    );
};

export default LoginPage;