// frontend/src/pages/BlogPage.js

import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';
import './Pages.css';

const BlogPage = () => {
    const [posts, setPosts] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchPosts = async () => {
            try {
                const response = await axios.get('http://localhost:5000/api/blogs');
                setPosts(response.data);
            } catch (error) {
                console.error("Failed to fetch blog posts:", error);
            } finally {
                setLoading(false);
            }
        };
        fetchPosts();
    }, []);

    if (loading) return <div className="loading-container">Loading articles...</div>;

    return (
        <div className="blog-page">
            <div className="page-header">
                <h1>Our Blog</h1>
                <p>Tips, tutorials, and updates from the SkillWork team.</p>
            </div>
            <div className="blog-grid">
                {posts.map(post => (
                    <Link to={`/blog/${post.slug}`} key={post._id} className="blog-card-link">
                        <div className="blog-card">
                            <div className="blog-card-image">
                                <img src={post.imageUrl || 'https://via.placeholder.com/400x250?text=SkillWork'} alt={post.title} />
                            </div>
                            <div className="blog-card-content">
                                <h3>{post.title}</h3>
                                <p>{new Date(post.createdAt).toLocaleDateString()}</p>
                            </div>
                        </div>
                    </Link>
                ))}
            </div>
        </div>
    );
};

export default BlogPage;