// frontend/src/components/admin/BlogPostEditor.js
import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate, useParams } from 'react-router-dom';
import { storage } from '../../firebase';
import { ref, uploadBytes, getDownloadURL } from 'firebase/storage';
import './Admin.css';

const BlogPostEditor = () => {
    const [title, setTitle] = useState('');
    const [content, setContent] = useState('');
    const [image, setImage] = useState(null);
    const [existingImageUrl, setExistingImageUrl] = useState('');
    const [uploading, setUploading] = useState(false);
    
    const navigate = useNavigate();
    const { postId } = useParams(); // URL se ID get karein
    const isEditMode = Boolean(postId);

    useEffect(() => {
        if (isEditMode) {
            const fetchPost = async () => {
                try {
                    const res = await axios.get(`http://localhost:5000/api/blogs/id/${postId}`);
                    setTitle(res.data.title);
                    setContent(res.data.content);
                    setExistingImageUrl(res.data.imageUrl);
                } catch (error) {
                    console.error("Failed to fetch post for editing:", error);
                    navigate('/dashboard/admin/blogs');
                }
            };
            fetchPost();
        }
    }, [postId, isEditMode, navigate]);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setUploading(true);
        let imageUrl = existingImageUrl;

        try {
            if (image) { // Agar nayi image upload ki hai
                const storageRef = ref(storage, `blogImages/${Date.now()}-${image.name}`);
                await uploadBytes(storageRef, image);
                imageUrl = await getDownloadURL(storageRef);
            }

            const postData = { title, content, imageUrl };

            if (isEditMode) {
                await axios.patch(`http://localhost:5000/api/blogs/${postId}`, postData);
            } else {
                await axios.post('http://localhost:5000/api/blogs', postData);
            }
            
            navigate('/dashboard/admin/blogs');
        } catch (error) {
            console.error("Failed to save blog post:", error);
            alert("An error occurred.");
            setUploading(false);
        }
    };

    return (
        <div className="admin-page">
            <h1>{isEditMode ? 'Edit Blog Post' : 'Create New Blog Post'}</h1>
            <form onSubmit={handleSubmit} className="blog-editor-form">
                <div className="form-group">
                    <label>Title</label>
                    <input type="text" value={title} onChange={e => setTitle(e.target.value)} required />
                </div>
                <div className="form-group">
                    <label>Content</label>
                    <textarea rows="15" value={content} onChange={e => setContent(e.target.value)} required></textarea>
                </div>
                <div className="form-group">
                    <label>Featured Image</label>
                    <input type="file" onChange={e => setImage(e.target.files[0])} accept="image/*" />
                    {existingImageUrl && !image && <p style={{marginTop: '0.5rem'}}>Current image: <a href={existingImageUrl} target="_blank" rel="noopener noreferrer">View</a></p>}
                </div>
                <button type="submit" disabled={uploading} className="btn-primary-profile">
                    {uploading ? (isEditMode ? 'Updating...' : 'Publishing...') : (isEditMode ? 'Update Post' : 'Publish Post')}
                </button>
            </form>
        </div>
    );
};

export default BlogPostEditor;