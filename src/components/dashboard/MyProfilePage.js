    // frontend/src/components/dashboard/MyProfilePage.js

    import React, { useState, useEffect, useRef } from 'react';
    import axios from 'axios';
    import { useAuth } from '../../context/AuthContext';
    import { useOutletContext } from 'react-router-dom';
    import Modal from '../Modal';
    import './Dashboard.css';
    import '../../pages/Pages.css';
    import { FaUserCircle, FaPlus, FaTrash, FaEdit, FaCertificate, FaGraduationCap, FaBuilding } from 'react-icons/fa';
    import SkillSelector from '../SkillSelector';

    import { storage } from '../../firebase';
    import { ref, uploadBytes, getDownloadURL } from 'firebase/storage';

    const MyProfilePage = () => {
        const { currentUser } = useAuth();
        const outletContext = useOutletContext();
        
        // State Hooks
        const [isEditing, setIsEditing] = useState(false);
        const [formData, setFormData] = useState({});
        const [uploading, setUploading] = useState(false);
        const [imageFile, setImageFile] = useState(null);
        const [previewUrl, setPreviewUrl] = useState('');
        
        // Modal State Hooks
        const [modalType, setModalType] = useState(null);
        const [modalData, setModalData] = useState({});
        const [editingIndex, setEditingIndex] = useState(null);
        const fileInputRef = useRef(null);

        useEffect(() => {
            if (outletContext && outletContext.userProfile) {
                setFormData(outletContext.userProfile);
                setPreviewUrl(outletContext.userProfile.profilePhotoUrl || '');
            }
        }, [outletContext]);

        // Guard clause
        if (!outletContext || !outletContext.userProfile) {
            return <h4>Loading profile...</h4>;
        }
        const { userProfile, setUserProfile } = outletContext;
        
        const handlePhotoSelect = (e) => {
            const file = e.target.files[0];
            if (file) {
                setImageFile(file);
                setPreviewUrl(URL.createObjectURL(file));
            }
        };

        const handleSaveChanges = async () => {
            setUploading(true);
            let updatedData = { ...formData };
            try {
                if (imageFile) {
                    const storageRef = ref(storage, `profilePhotos/${currentUser.uid}`);
                    await uploadBytes(storageRef, imageFile);
                    const downloadURL = await getDownloadURL(storageRef);
                    updatedData.profilePhotoUrl = downloadURL;
                }
                const response = await axios.patch(`http://localhost:5000/api/users/${currentUser.uid}`, updatedData);
                setUserProfile(response.data);
                setFormData(response.data);
                setIsEditing(false);
                setImageFile(null);
                alert("Profile updated successfully!");
            } catch (error) {
                console.error("Failed to save profile:", error);
                alert("An error occurred while saving.");
            } finally {
                setUploading(false);
            }
        };
        
        const handleDiscardChanges = () => {
            setIsEditing(false);
            setFormData(userProfile);
            setPreviewUrl(userProfile.profilePhotoUrl || '');
            setImageFile(null);
        };

        const openModal = (type, index = null, data = {}) => {
            const listName = type.endsWith('s') ? type : type + 's';
            setModalType(listName);
            setEditingIndex(index);
            
            if (index !== null) {
                setModalData(data);
            } else {
                if (type === 'experience') setModalData({ title: '', company: '', startDate: '', endDate: '', description: '' });
                if (type === 'education') setModalData({ school: '', degree: '', field: '', startDate: '', endDate: '' });
                if (type === 'certification') setModalData({ name: '', organization: '', date: '' });
            }
        };

        const handleAddItem = () => {
            const list = formData[modalType] ? [...formData[modalType]] : [];
            if (editingIndex !== null) {
                list[editingIndex] = modalData;
            } else {
                list.push(modalData);
            }
            setFormData(prev => ({ ...prev, [modalType]: list }));
            setModalType(null);
            setEditingIndex(null);
        };

        const handleDeleteItem = (type, index) => {
            const listName = type.endsWith('s') ? type : type + 's';
            if (window.confirm(`Are you sure you want to delete this ${type}?`)) {
                const list = [...(formData[listName] || [])];
                list.splice(index, 1);
                setFormData(prev => ({ ...prev, [listName]: list }));
            }
        };
        
        const handleModalChange = (e) => {
            const { name, value, type, files } = e.target;

            if (type === 'file') {
                if (files && files.length > 0) {
                    setModalData(prev => ({ ...prev, file: files[0] }));
                } else {
            // Agar file remove ya empty ho toh prev state me file ko delete kar do
                    setModalData(prev => {
                        const newData = { ...prev };
                        delete newData.file;
                        return newData;
                });
            }
            } else {
                setModalData(prev => ({ ...prev, [name]: value }));
            }
        };


        return (
            <>
                <Modal isOpen={!!modalType} onClose={() => setModalType(null)} title={`${editingIndex !== null ? 'Edit' : 'Add'} ${modalType?.slice(0, -1)}`}>
                    <div className="modal-form">
                        {/* YEH WOH BADLAV HAI JISSE FIELDS DIKHENGI */}
                        {modalType === 'experiences' && (
                            <>
                                <div className="form-group"><label>Title / Position</label><input type="text" name="title" value={modalData.title || ''} onChange={handleModalChange} className="settings-input"/></div>
                                <div className="form-group"><label>Company / Organization</label><input type="text" name="company" value={modalData.company || ''} onChange={handleModalChange} className="settings-input"/></div>
                                <div className="date-inputs">
                                    <div className="form-group"><label>Start Date</label><input type="text" name="startDate" value={modalData.startDate || ''} onChange={handleModalChange} className="settings-input" placeholder="e.g., Jan 2020"/></div>
                                    <div className="form-group"><label>End Date</label><input type="text" name="endDate" value={modalData.endDate || ''} onChange={handleModalChange} className="settings-input" placeholder="e.g., Present"/></div>
                                </div>
                                <div className="form-group"><label>Description (Optional)</label><textarea name="description" rows="4" value={modalData.description || ''} onChange={handleModalChange} className="settings-input"></textarea></div>
                            </>
                        )}
                        {modalType === 'educations' && (
                            <>
                            <div className="form-group"><label>School or University</label><input type="text" name="school" value={modalData.school || ''} onChange={handleModalChange} className="settings-input"/></div>
                            <div className="form-group"><label>Degree</label><input type="text" name="degree" value={modalData.degree || ''} onChange={handleModalChange} className="settings-input" placeholder="e.g., Bachelor's"/></div>
                            <div className="form-group"><label>Field of Study</label><input type="text" name="field" value={modalData.field || ''} onChange={handleModalChange} className="settings-input" placeholder="e.g., Computer Science"/></div>
                            <div className="date-inputs">
                                    <div className="form-group"><label>Start Date</label><input type="text" name="startDate" value={modalData.startDate || ''} onChange={handleModalChange} className="settings-input" placeholder="e.g., Aug 2016"/></div>
                                    <div className="form-group"><label>End Date</label><input type="text" name="endDate" value={modalData.endDate || ''} onChange={handleModalChange} className="settings-input" placeholder="e.g., May 2020"/></div>
                                </div>
                            </>
                        )}
                        {modalType === 'certifications' && (
                            <>
                            <div className="form-group"><label>Certificate Name</label><input type="text" name="name" value={modalData.name || ''} onChange={handleModalChange} className="settings-input"/></div>
                            <div className="form-group"><label>Issuing Organization</label><input type="text" name="organization" value={modalData.organization || ''} onChange={handleModalChange} className="settings-input"/></div>
                            <div className="form-group"><label>Issue Date</label><input type="text" name="date" value={modalData.date || ''} onChange={handleModalChange} className="settings-input" placeholder="e.g., Jun 2021"/></div>
                            <div className="form-group">
                                    <label>Upload Certificate (Image or PDF)</label>
                                    <input type="file" onChange={handleModalChange} accept="image/jpeg,image/png,application/pdf" className="settings-input"/>
                                    {modalData.file ? 
                                        <p className="file-name-preview">{modalData.file.name}</p> : 
                                        (modalData.imageUrl && <p className="file-name-preview">Current file uploaded. <a href={modalData.imageUrl} target="_blank" rel="noopener noreferrer">View</a></p>)
                                    }
                            </div>
                            </>
                        )}
                        <button onClick={handleAddItem} className="btn-primary-settings">Save Item</button>
                    </div>
                </Modal>

                <div className="profile-page">
                    <div className="profile-page-header">
                        <h1>My Profile</h1>
                        {isEditing ? (
                            <div className="header-buttons">
                                <button className="btn-secondary-profile" onClick={handleDiscardChanges}>Cancel</button>
                                <button className="btn-primary-profile" onClick={handleSaveChanges} disabled={uploading}>
                                    {uploading ? 'Saving...' : 'Save Changes'}
                                </button>
                            </div>
                        ) : (
                            <button className="edit-profile-btn" onClick={() => setIsEditing(true)}>Edit Profile</button>
                        )}
                    </div>
                    
                    <div className="dashboard-card profile-card">
                        <div className="profile-header">
                            <div className={`profile-avatar-large ${isEditing ? 'editing' : ''}`}>
                                {previewUrl ? 
                                    <img src={previewUrl} alt="Profile" className="profile-avatar-image"/>
                                    : <FaUserCircle size={100} />
                                }
                                {isEditing && (
                                    <div className="photo-edit-overlay simple" onClick={() => fileInputRef.current.click()}>
                                        <FaPlus />
                                        <input type="file" ref={fileInputRef} style={{ display: 'none' }} onChange={handlePhotoSelect} accept="image/png, image/jpeg"/>
                                    </div>
                                )}
                                {uploading && <div className="spinner-overlay"><div className="spinner"></div></div>}
                            </div>
                            <div className="profile-info">
                                <h2>{userProfile.firstName} {userProfile.lastName}</h2>
                                {isEditing ? (
                                    <input type="text" name="headline" value={formData.headline || ''} onChange={(e) => setFormData({...formData, headline: e.target.value})} className="profile-input" placeholder="Your Professional Headline"/>
                                ) : (
                                    <p className="profile-headline">{userProfile.headline || 'No headline provided.'}</p>
                                )}
                            </div>
                        </div>
                        
                        <div className="profile-section">
                            <h3>Summary</h3>
                            {isEditing ? (
                                <textarea name="summary" value={formData.summary || ''} onChange={(e) => setFormData({...formData, summary: e.target.value})} rows="5" className="profile-textarea" />
                            ) : (
                                <p>{userProfile.summary || 'No summary provided.'}</p>
                            )}
                        </div>

                        <div className="profile-section">
                            <h3>Skills</h3>
                            {isEditing ? (
                                <SkillSelector 
                                    selectedSkills={formData.skills || []}
                                    setSelectedSkills={(newSkills) => setFormData(prev => ({ ...prev, skills: newSkills }))}
                                />
                            ) : (
                                <div className="skills-container">
                                    {userProfile.skills?.length > 0 ? 
                                        userProfile.skills.map(skill => (<span key={skill} className="skill-tag">{skill}</span>)) 
                                        : <p>No skills added yet.</p>
                                    }
                                </div>
                            )}
                        </div>
                        
                        {/* YEH WOH BADLAV HAI JISSE DESIGN THEEK HOGA */}
                        <div className="profile-section">
                            <h3><FaBuilding /> Experience</h3>
                            {(formData.experiences?.length > 0) ?
                                formData.experiences.map((exp, index) => (
                                    <div key={index} className="public-item-card with-actions">
                                        <div className="item-content">
                                            <strong>{exp.title}</strong>
                                            <p>{exp.company} | {exp.startDate} - {exp.endDate}</p>
                                        </div>
                                        {isEditing && <div className="item-actions"><button onClick={() => openModal('experience', index, exp)}><FaEdit/></button><button onClick={() => handleDeleteItem('experience', index)}><FaTrash/></button></div>}
                                    </div>
                                ))
                                : <p>No experience added yet.</p>
                            }
                            {isEditing && <button className="add-item-btn" onClick={() => openModal('experience')}><FaPlus/> Add Experience</button>}
                        </div>
                        
                        <div className="profile-section">
                            <h3><FaGraduationCap /> Education</h3>
                            {(formData.education?.length > 0) ?
                                formData.education.map((edu, index) => (
                                    <div key={index} className="public-item-card with-actions">
                                        <div className="item-content">
                                            <strong>{edu.degree} in {edu.field}</strong>
                                            <p>{edu.school} | {edu.startDate} - {edu.endDate}</p>
                                        </div>
                                        {isEditing && <div className="item-actions"><button onClick={() => openModal('education', index, edu)}><FaEdit/></button><button onClick={() => handleDeleteItem('education', index)}><FaTrash/></button></div>}
                                    </div>
                                ))
                                : <p>No education added yet.</p>
                            }
                            {isEditing && <button className="add-item-btn" onClick={() => openModal('education')}><FaPlus/> Add Education</button>}
                        </div>

                        <div className="profile-section">
                            <h3><FaCertificate /> Certifications</h3>
                            {(formData.certifications?.length > 0) ?
                                formData.certifications.map((cert, index) => (
                                    <div key={index} className="public-item-card with-actions">
                                        <div className="item-content">
                                            <strong>
                                                {cert.name}
                                                {cert.verified && <span className="verified-badge">✔️ Verified</span>}
                                            </strong>
                                            <p>{cert.organization} | Issued: {cert.date}</p>
                                            {cert.imageUrl && <a href={cert.imageUrl} target="_blank" rel="noopener noreferrer">View Certificate</a>}
                                        </div>
                                        {isEditing && <div className="item-actions"><button onClick={() => openModal('certification', index, cert)}><FaEdit/></button><button onClick={() => handleDeleteItem('certification', index)}><FaTrash/></button></div>}
                                    </div>
                                ))
                                : <p>No certifications added yet.</p>
                            }
                            {isEditing && <button className="add-item-btn" onClick={() => openModal('certification')}><FaPlus/> Add Certification</button>}
                        </div>
                    </div>
                </div>
            </>
        );
    };

export default MyProfilePage;