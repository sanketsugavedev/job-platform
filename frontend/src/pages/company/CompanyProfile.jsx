
import { useContext, useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

import AuthContext from '../../context/AuthContext';
import './CompanyProfile.css';

const CompanyProfile = () => {
    const { user, logout } = useContext(AuthContext);
    const navigate = useNavigate();

    const [company, setCompany] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [deleting, setDeleting] = useState(false);

    useEffect(() => {
        const fetchCompany = async () => {
            try {
                const response = await axios.get('/api/company/me', {
                    withCredentials: true
                });

                setCompany(response.data.company || response.data);
            } catch (error) {
                setError(
                    error.response?.data?.message ||
                    'Failed to load company profile.'
                );
            } finally {
                setLoading(false);
            }
        };

        fetchCompany();
    }, []);

    const handleDelete = async () => {
        const confirmDelete = window.confirm(
            'Are you sure you want to delete your company account? This will permanently delete your company profile and user account. This action cannot be undone.'
        );

        if (!confirmDelete) return;

        try {
            setDeleting(true);

            await axios.delete('/api/company/me', {
                withCredentials: true
            });

            alert('Company account deleted successfully.');

            await logout();
            navigate('/');
        } catch (error) {
            alert(
                error.response?.data?.message ||
                'Failed to delete company account.'
            );
        } finally {
            setDeleting(false);
        }
    };

    if (loading) {
        return (
            <div className="company-profile-page">
                <div className="company-profile-loading">
                    <div className="company-profile-spinner"></div>
                    <p>Loading company profile...</p>
                </div>
            </div>
        );
    }

    if (error || !company) {
        return (
            <div className="company-profile-page">
                <div className="company-profile-error">
                    <h2>Unable to Load Profile</h2>
                    <p>{error || 'Company profile not found.'}</p>
                </div>
            </div>
        );
    }

    return (
        <div className="company-profile-page">
            <div className="company-profile-container">

                {/* Profile Header */}

                <div className="company-profile-header">
                    <div className="company-profile-heading">
                        <div className="company-logo">
                            {company.logo ? (
                                <img
                                    src={company.logo}
                                    alt={`${company.companyName} logo`}
                                />
                            ) : (
                                <span>
                                    {company.companyName?.charAt(0)?.toUpperCase() || 'C'}
                                </span>
                            )}
                        </div>

                        <div className="company-profile-title">
                            <span className="company-profile-eyebrow">
                                COMPANY PROFILE
                            </span>

                            <h1>{company.companyName}</h1>

                            <p>{company.industry}</p>

                            <span className="company-location">
                                <span>⌖</span>
                                {company.location}
                            </span>
                        </div>
                    </div>

                    <div className="company-profile-actions">
                        <button
                            className="profile-edit-btn"
                            onClick={() => navigate('/edit-profile')}
                        >
                            <span>✎</span>
                            Edit Profile
                        </button>

                        <button
                            className="profile-delete-btn"
                            onClick={handleDelete}
                            disabled={deleting}
                        >
                            {deleting ? 'Deleting...' : 'Delete Account'}
                        </button>
                    </div>
                </div>

                {/* Account Information */}

                <section className="profile-section">
                    <div className="profile-section-heading">
                        <div className="profile-section-icon">01</div>

                        <div>
                            <h2>Account Information</h2>
                            <p>Your account details and contact information</p>
                        </div>
                    </div>

                    <div className="profile-info-grid">
                        <div className="profile-info-item">
                            <span>Username</span>
                            <strong>{user?.username || 'Not available'}</strong>
                        </div>

                        <div className="profile-info-item">
                            <span>Email Address</span>
                            <strong>{user?.email || 'Not available'}</strong>
                        </div>

                        <div className="profile-info-item">
                            <span>Phone Number</span>
                            <strong>{user?.phone || 'Not provided'}</strong>
                        </div>

                        <div className="profile-info-item">
                            <span>Account Type</span>
                            <strong>
                                <span className="account-type-badge">
                                    Company
                                </span>
                            </strong>
                        </div>
                    </div>
                </section>

                {/* Company Information */}

                <section className="profile-section">
                    <div className="profile-section-heading">
                        <div className="profile-section-icon">02</div>

                        <div>
                            <h2>Company Information</h2>
                            <p>Details about your organization</p>
                        </div>
                    </div>

                    <div className="profile-info-grid">
                        <div className="profile-info-item">
                            <span>Company Name</span>
                            <strong>{company.companyName || 'Not provided'}</strong>
                        </div>

                        <div className="profile-info-item">
                            <span>Industry</span>
                            <strong>{company.industry || 'Not provided'}</strong>
                        </div>

                        <div className="profile-info-item">
                            <span>Location</span>
                            <strong>{company.location || 'Not provided'}</strong>
                        </div>

                        <div className="profile-info-item">
                            <span>Company Size</span>
                            <strong>{company.companySize || 'Not provided'}</strong>
                        </div>

                        <div className="profile-info-item">
                            <span>Website</span>

                            {company.website ? (
                                <a
                                    href={company.website}
                                    target="_blank"
                                    rel="noreferrer"
                                >
                                    {company.website}
                                    <span className="website-arrow"> ↗</span>
                                </a>
                            ) : (
                                <strong>Not provided</strong>
                            )}
                        </div>
                    </div>

                    <div className="profile-description">
                        <span>About Company</span>

                        <p>
                            {company.description || 'No description provided.'}
                        </p>
                    </div>
                </section>

                {/* Profile Information */}

                <section className="profile-section">
                    <div className="profile-section-heading">
                        <div className="profile-section-icon">03</div>

                        <div>
                            <h2>Profile Information</h2>
                            <p>Information about your company profile</p>
                        </div>
                    </div>

                    <div className="profile-info-grid">
                        <div className="profile-info-item">
                            <span>Profile Created</span>

                            <strong>
                                {company.createdAt
                                    ? new Date(company.createdAt).toLocaleDateString('en-IN', {
                                        day: 'numeric',
                                        month: 'long',
                                        year: 'numeric'
                                    })
                                    : 'Not available'}
                            </strong>
                        </div>
                    </div>
                </section>

            </div>
        </div>
    );
};

export default CompanyProfile;
