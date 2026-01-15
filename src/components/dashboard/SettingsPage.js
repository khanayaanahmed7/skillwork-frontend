// frontend/src/components/dashboard/SettingsPage.js

import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { updateEmail, updatePassword, reauthenticateWithCredential, EmailAuthProvider } from 'firebase/auth';
import './Dashboard.css';

const SettingsPage = () => {
    const { currentUser } = useAuth();

    // States for email update form
    const [newEmail, setNewEmail] = useState('');
    const [currentPasswordForEmail, setCurrentPasswordForEmail] = useState('');
    
    // States for password change form
    const [currentPasswordForPass, setCurrentPasswordForPass] = useState('');
    const [newPassword, setNewPassword] = useState('');
    const [confirmNewPassword, setConfirmNewPassword] = useState('');

    // States for messages
    const [message, setMessage] = useState('');
    const [error, setError] = useState('');

    // Function to re-authenticate user
    const reauthenticate = async (currentPassword) => {
        const credential = EmailAuthProvider.credential(currentUser.email, currentPassword);
        await reauthenticateWithCredential(currentUser, credential);
    };

    // Handler for email update
    const handleEmailUpdate = async (e) => {
        e.preventDefault();
        setMessage('');
        setError('');

        try {
            await reauthenticate(currentPasswordForEmail);
            await updateEmail(currentUser, newEmail);
            setMessage('Email updated successfully! Please log in again with your new email.');
        } catch (error) {
            setError('Failed to update email. Please check your password.');
            console.error(error);
        }
    };

    // Handler for password change
    const handlePasswordChange = async (e) => {
        e.preventDefault();
        setMessage('');
        setError('');

        if (newPassword !== confirmNewPassword) {
            return setError('New passwords do not match.');
        }

        try {
            await reauthenticate(currentPasswordForPass);
            await updatePassword(currentUser, newPassword);
            setMessage('Password changed successfully!');
        } catch (error) {
            setError('Failed to change password. Please check your current password.');
            console.error(error);
        }
    };

    return (
        <div className="settings-page">
            <h1>Account Settings</h1>
            
            {/* Success and Error Messages */}
            {error && <p className="form-error">{error}</p>}
            {message && <p className="form-success">{message}</p>}

            <div className="dashboard-card settings-card">
                <h3>Update Email</h3>
                <form onSubmit={handleEmailUpdate}>
                    <div className="form-group">
                        <label>New Email Address</label>
                        <input type="email" value={newEmail} onChange={(e) => setNewEmail(e.target.value)} placeholder="Enter new email" className="settings-input" required/>
                    </div>
                     <div className="form-group">
                        <label>Current Password (for security)</label>
                        <input type="password" value={currentPasswordForEmail} onChange={(e) => setCurrentPasswordForEmail(e.target.value)} placeholder="Enter current password" className="settings-input" required/>
                    </div>
                    <button type="submit" className="btn-primary-settings">Update Email</button>
                </form>
            </div>

            <div className="dashboard-card settings-card">
                <h3>Change Password</h3>
                <form onSubmit={handlePasswordChange}>
                    <div className="form-group">
                        <label>Current Password</label>
                        <input type="password" value={currentPasswordForPass} onChange={(e) => setCurrentPasswordForPass(e.target.value)} placeholder="Enter current password" className="settings-input" required/>
                    </div>
                    <div className="form-group">
                        <label>New Password</label>
                        <input type="password" value={newPassword} onChange={(e) => setNewPassword(e.target.value)} placeholder="Enter new password" className="settings-input" required/>
                    </div>
                     <div className="form-group">
                        <label>Confirm New Password</label>
                        <input type="password" value={confirmNewPassword} onChange={(e) => setConfirmNewPassword(e.target.value)} placeholder="Confirm new password" className="settings-input" required/>
                    </div>
                    <button type="submit" className="btn-primary-settings">Change Password</button>
                </form>
            </div>
        </div>
    );
};

export default SettingsPage;