// frontend/src/pages/onboarding/CertificationPage.js

import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { useAuth } from '../../context/AuthContext';
import './Onboarding.css';
import { FaFileUpload, FaFilePdf } from 'react-icons/fa';

import { storage } from '../../firebase';
import { ref, uploadBytes, getDownloadURL } from 'firebase/storage';

const CertificationPage = () => {
    const [certifications, setCertifications] = useState([
        { name: '', organization: '', date: '', file: null, previewUrl: '' }
    ]);
    const [isFinishing, setIsFinishing] = useState(false);
    const { currentUser } = useAuth();
    const navigate = useNavigate();

    const handleInputChange = (index, event) => {
        const values = [...certifications];
        values[index][event.target.name] = event.target.value;
        setCertifications(values);
    };

    const handleFileChange = (index, event) => {
        const file = event.target.files[0];
        if (file) {
            const values = [...certifications];
            values[index].file = file;
            if (file.type.startsWith('image/')) {
                values[index].previewUrl = URL.createObjectURL(file);
            } else if (file.type === 'application/pdf') {
                values[index].previewUrl = 'pdf'; // PDF ke liye ek special value
            } else {
                values[index].previewUrl = ''; // Unsupported file type
            }
            setCertifications(values);
        }
    };

    const handleAddFields = () => {
        setCertifications([...certifications, { name: '', organization: '', date: '', file: null, previewUrl: '' }]);
    };

    const handleRemoveFields = (index) => {
        const values = [...certifications];
        values.splice(index, 1);
        setCertifications(values);
    };
    
    const handleFinish = async () => {
        if (!currentUser) return alert("You must be logged in.");
        setIsFinishing(true);
        try {
            const uploadedCertifications = await Promise.all(
                certifications.map(async (cert) => {
                    let imageUrl = '';
                    if (cert.file) {
                        const storageRef = ref(storage, `certificates/${currentUser.uid}/${Date.now()}-${cert.file.name}`);
                        await uploadBytes(storageRef, cert.file);
                        imageUrl = await getDownloadURL(storageRef);
                    }
                    return { name: cert.name, organization: cert.organization, date: cert.date, imageUrl };
                })
            );
            const finalCerts = uploadedCertifications.filter(cert => cert.name);
            const dataToSave = { certifications: finalCerts, onboardingComplete: true };
            await axios.patch(`http://localhost:5000/api/users/${currentUser.uid}`, dataToSave);
            navigate('/dashboard');
        } catch (error) {
            console.error("Firebase Storage Error:", error);
            alert("Certificate upload failed. Please check your Firebase setup and try again.");
            setIsFinishing(false);
        }
    };
    
    const handleSkipAndFinish = async () => {
        if (!currentUser) return;
        setIsFinishing(true);
        try {
            await axios.patch(`http://localhost:5000/api/users/${currentUser.uid}`, { onboardingComplete: true });
            navigate('/dashboard');
        } catch (error) {
             console.error("Failed to update status:", error);
             setIsFinishing(false);
        }
    };

    return (
        <div className="onboarding-container">
            <h2>Add any certifications</h2>
            <p>This adds credibility to your profile. This is the final step.</p>
            {certifications.map((cert, index) => (
                <div key={index} className="certification-card with-image">
                    <div className="cert-details">
                        <input type="text" name="name" placeholder="Certificate Name" value={cert.name} onChange={e => handleInputChange(index, e)} className="onboarding-input" />
                        <input type="text" name="organization" placeholder="Issuing Organization" value={cert.organization} onChange={e => handleInputChange(index, e)} className="onboarding-input" />
                        <input type="text" name="date" placeholder="Issue Date (e.g., Jun 2021)" value={cert.date} onChange={e => handleInputChange(index, e)} className="onboarding-input" />
                    </div>
                    <div className="cert-image-uploader">
                        <input type="file" id={`cert-upload-${index}`} style={{display: 'none'}} onChange={e => handleFileChange(index, e)} accept="image/jpeg,image/png,application/pdf"/>
                        <label htmlFor={`cert-upload-${index}`} className="cert-upload-label">
                            {cert.previewUrl === 'pdf' ? (
                                <><FaFilePdf /><span style={{fontSize: '0.8rem', marginTop: '0.5rem'}}>File Selected</span></>
                            ) : cert.previewUrl ? (
                                <img src={cert.previewUrl} alt="Preview" className="cert-image-preview" />
                            ) : (
                                <><FaFileUpload /><span>Upload File</span></>
                            )}
                        </label>
                    </div>
                    {certifications.length > 1 && (
                        <button onClick={() => handleRemoveFields(index)} className="remove-btn">Remove</button>
                    )}
                </div>
            ))}
            <button onClick={handleAddFields} className="add-more-btn" disabled={isFinishing}>+ Add another</button>
            <div className="onboarding-actions">
                <button className="btn btn-secondary" onClick={handleSkipAndFinish} disabled={isFinishing}>Skip & Finish</button>
                <button className="btn btn-primary" onClick={handleFinish} disabled={isFinishing}>
                    {isFinishing ? 'Finishing...' : 'Finish & Go to Dashboard'}
                </button>
            </div>
        </div>
    );
};

export default CertificationPage;