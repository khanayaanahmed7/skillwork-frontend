// frontend/src/components/admin/VerifyCertificatesPage.js
import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './Admin.css';

const VerifyCertificatesPage = () => {
    const [certs, setCerts] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchCerts = async () => {
            try {
                const response = await axios.get('http://localhost:5000/api/admin/unverified-certificates');
                setCerts(response.data);
            } catch (error) {
                console.error("Failed to fetch certificates:", error);
            } finally {
                setLoading(false);
            }
        };
        fetchCerts();
    }, []);

    const handleApprove = async (userId, certId) => {
        try {
            await axios.patch('http://localhost:5000/api/admin/verify-certificate', { userId, certId });
            setCerts(certs.filter(c => c.certId !== certId));
        } catch (error) {
            console.error("Failed to approve certificate:", error);
            alert("An error occurred.");
        }
    };

    if (loading) return <div>Loading certificates for verification...</div>;

    return (
        <div className="admin-page">
            <h1>Verify Certificates</h1>
            <p>Review and approve certificates uploaded by freelancers.</p>
            <div className="dashboard-card">
                {certs.length > 0 ? (
                    <table className="admin-table">
                        <thead>
                            <tr>
                                <th>Freelancer</th>
                                <th>Certificate Name</th>
                                <th>Certificate</th>
                                <th>Action</th>
                            </tr>
                        </thead>
                        <tbody>
                            {certs.map(cert => (
                                <tr key={cert.certId}>
                                    <td>{cert.freelancerName}</td>
                                    <td>{cert.certName}</td>
                                    <td>
                                        <a href={cert.certImageUrl} target="_blank" rel="noopener noreferrer" className="view-cert-link">
                                            View Image
                                        </a>
                                    </td>
                                    <td>
                                        <button onClick={() => handleApprove(cert.userId, cert.certId)} className="btn-accept">
                                            Approve
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                ) : (
                    <p>No certificates are pending for verification.</p>
                )}
            </div>
        </div>
    );
};

export default VerifyCertificatesPage;