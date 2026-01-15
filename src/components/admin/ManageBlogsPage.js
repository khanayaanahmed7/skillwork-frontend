// frontend/src/components/admin/ManageBlogsPage.js
import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Link, useNavigate } from 'react-router-dom';
import './Admin.css';
import { FaTrash, FaEdit } from 'react-icons/fa';

const ManageBlogsPage = () => {
    const [posts, setPosts] = useState([]);
    const navigate = useNavigate();

    useEffect(() => {
        const fetchPosts = async () => {
            const res = await axios.get('http://localhost:5000/api/blogs');
            setPosts(res.data);
        };
        fetchPosts();
    }, []);

    const handleDelete = async (id) => {
        if (window.confirm('Are you sure?')) {
            await axios.delete(`http://localhost:5000/api/blogs/${id}`);
            setPosts(posts.filter(p => p._id !== id));
        }
    };

    return (
        <div className="admin-page">
            <div className="admin-page-header">
                <h1>Manage Blogs</h1>
                <button onClick={() => navigate('/dashboard/admin/blogs/new')} className="btn-primary-profile">Create New Post</button>
            </div>
            <div className="dashboard-card">
                <table className="admin-table">
                    <thead>
                        <tr>
                            <th>Title</th>
                            <th>Date Created</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {posts.map(post => (
                            <tr key={post._id}>
                                <td>{post.title}</td>
                                <td>{new Date(post.createdAt).toLocaleDateString()}</td>
                                <td>
                                    <div className="action-buttons">
                                        {/* NAYA BADLAV: Edit button ab ek Link hai */}
                                        <Link to={`/dashboard/admin/blogs/edit/${post._id}`} className="action-btn edit-btn" title="Edit Post">
                                            <FaEdit />
                                        </Link>
                                        <button onClick={() => handleDelete(post._id)} className="action-btn delete-btn" title="Delete Post"><FaTrash /></button>
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default ManageBlogsPage;