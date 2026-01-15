// frontend/src/pages/SinglePostPage.js

import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import axios from 'axios';
import ReactMarkdown from 'react-markdown';
import './Pages.css';

const SinglePostPage = () => {
    const { slug } = useParams();
    const [post, setPost] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchPost = async () => {
            try {
                const response = await axios.get(`http://localhost:5000/api/blogs/${slug}`);
                setPost(response.data);
            } catch (error) {
                console.error("Failed to fetch post:", error);
            } finally {
                setLoading(false);
            }
        };
        fetchPost();
    }, [slug]);

    if (loading) return <div className="loading-container">Loading post...</div>;
    if (!post) return <div className="loading-container">Post not found.</div>;

    return (
        <div className="single-post-page">
            <div className="post-header-image">
                <img src={post.imageUrl || 'https://via.placeholder.com/1200x400?text=SkillWork'} alt={post.title} />
            </div>
            <div className="post-content-container">
                <h1>{post.title}</h1>
                <p className="post-meta">Published on {new Date(post.createdAt).toLocaleDateString()} by {post.author}</p>
                <div className="post-body">
                    <ReactMarkdown>{post.content}</ReactMarkdown>
                </div>
            </div>
        </div>
    );
};

export default SinglePostPage;