// frontend/src/pages/onboarding/PhotoUploadPage.js

import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { useAuth } from '../../context/AuthContext';
import './Onboarding.css';
import { FaCamera } from 'react-icons/fa';

import { storage } from '../../firebase'; // Sahi jagah se import karein
import { ref, uploadBytes, getDownloadURL } from 'firebase/storage';

const PhotoUploadPage = () => {
    const [photo, setPhoto] = useState(null);
    const [photoPreview, setPhotoPreview] = useState(null);
    const [uploading, setUploading] = useState(false);
    const { currentUser } = useAuth();
    const navigate = useNavigate();

    const handlePhotoChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            setPhoto(file);
            setPhotoPreview(URL.createObjectURL(file));
        }
    };

    const handleNext = async () => {
        if (!photo) {
            return navigate('/welcome/profile-details');
        }
        if (!currentUser) {
            return alert("User not found. Please log in again.");
        }
        setUploading(true);
        try {
            const storageRef = ref(storage, `profilePhotos/${currentUser.uid}`);
            await uploadBytes(storageRef, photo);
            const downloadURL = await getDownloadURL(storageRef);
            await axios.patch(`http://localhost:5000/api/users/${currentUser.uid}`, {
                profilePhotoUrl: downloadURL
            });
            navigate('/welcome/profile-details');
        } catch (error) {
            console.error("Photo upload failed:", error);
            alert("Photo upload failed. Please check your Firebase setup and try again.");
            setUploading(false); // Error aane par loading state hatayein
        }
    };

    return (
        <div className="onboarding-container">
            <h2>Add a profile photo</h2>
            <p>A great photo helps you stand out from the crowd.</p>
            <div className="photo-uploader">
                <input type="file" id="photo-upload" accept="image/*" onChange={handlePhotoChange} disabled={uploading} />
                <label htmlFor="photo-upload" className="photo-upload-label">
                    {photoPreview ? (
                        <img src={photoPreview} alt="Profile Preview" className="photo-preview" />
                    ) : (
                        <div className="photo-upload-placeholder">
                            <FaCamera />
                            <span>Upload Photo</span>
                        </div>
                    )}
                </label>
            </div>
            {uploading && <p>Uploading, please wait...</p>}
            <div className="onboarding-actions">
                <button className="btn btn-secondary" onClick={() => navigate('/welcome/profile-details')} disabled={uploading}>
                    Skip for now
                </button>
                <button className="btn btn-primary" onClick={handleNext} disabled={uploading}>
                    {uploading ? 'Uploading...' : 'Next'}
                </button>
            </div>
        </div>
    );
};
export default PhotoUploadPage;