// frontend/src/components/admin/UserManagementPage.js

import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';
import './Admin.css';
import { FaTrash, FaEye, FaUserCircle } from 'react-icons/fa';
import Modal from '../Modal';

const UserManagementPage = () => {
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [selectedUser, setSelectedUser] = useState(null);
    const [isModalOpen, setIsModalOpen] = useState(false);

    useEffect(() => {
        const fetchUsers = async () => {
            try {
                const response = await axios.get('http://localhost:5000/api/users');
                setUsers(response.data);
            } catch (error) {
                console.error("Failed to fetch users:", error);
            } finally {
                setLoading(false);
            }
        };
        fetchUsers();
    }, []);

    const handleDeleteUser = async (userId) => {
        if (window.confirm("Are you sure you want to delete this user? This will also delete all their associated projects and proposals.")) {
            try {
                await axios.delete(`http://localhost:5000/api/users/${userId}`);
                setUsers(users.filter(user => user._id !== userId));
                alert('User deleted successfully.');
            } catch (error) {
                console.error("Failed to delete user:", error);
                alert("An error occurred. Please try again.");
            }
        }
    };

    const handleViewUser = (user) => {
        setSelectedUser(user);
        setIsModalOpen(true);
    };

    if (loading) return <div>Loading users...</div>;

    return (
        <>
            <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="User Quick View">
                {selectedUser && (
                    <div className="user-view-modal">
                        <div className="user-view-header">
                            {selectedUser.profilePhotoUrl ? (
                                <img src={selectedUser.profilePhotoUrl} alt="profile" className="user-view-avatar" />
                            ) : (
                                <FaUserCircle size={80} className="user-view-avatar-placeholder" />
                            )}
                            <h3>{selectedUser.firstName} {selectedUser.lastName}</h3>
                            {selectedUser.role === 'freelancer' && <p>{selectedUser.headline || 'No headline'}</p>}
                        </div>
                        
                        {selectedUser.role === 'freelancer' ? (
                            <>
                                <div className="user-view-section">
                                    <h4>Summary</h4>
                                    <p className="user-summary">
                                        {selectedUser.summary ? `${selectedUser.summary.substring(0, 150)}...` : 'No summary.'}
                                    </p>
                                </div>
                                <div className="user-view-section">
                                    <h4>Skills</h4>
                                    <div className="skills-container">
                                        {selectedUser.skills?.length > 0 ?
                                            selectedUser.skills.slice(0, 5).map(skill => <span key={skill} className="skill-tag">{skill}</span>)
                                            : <p>No skills added.</p>
                                        }
                                    </div>
                                </div>
                            </>
                        ) : (
                            <div className="user-view-section">
                                <h4>Client Info</h4>
                                <p>This user is a client. View their full profile to see project stats and details.</p>
                            </div>
                        )}

                        <Link 
                            to={`/profile/${selectedUser.firebaseUID}`} 
                            className="view-full-profile-btn"
                            onClick={() => setIsModalOpen(false)}
                        >
                            View Full Profile
                        </Link>
                    </div>
                )}
            </Modal>

            <div className="admin-page">
                <h1>Manage Users</h1>
                <p>Here you can view, suspend, or delete user accounts.</p>
                <div className="dashboard-card">
                    <table className="admin-table">
                        <thead>
                            <tr>
                                <th>Name</th>
                                <th>Email</th>
                                <th>Role</th>
                                <th>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {users.map(user => (
                                <tr key={user._id}>
                                    <td>{user.firstName} {user.lastName}</td>
                                    <td>{user.email}</td>
                                    <td>
                                        <span className={`role-badge role-${user.role}`}>
                                            {user.role}
                                        </span>
                                    </td>
                                    <td>
                                        <div className="action-buttons">
                                            <button onClick={() => handleViewUser(user)} className="action-btn" title="View Profile"><FaEye /></button>
                                            <button onClick={() => handleDeleteUser(user._id)} className="action-btn delete-btn" title="Delete User"><FaTrash /></button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </>
    );
};

export default UserManagementPage;