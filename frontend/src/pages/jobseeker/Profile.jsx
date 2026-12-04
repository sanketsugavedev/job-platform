
import { useContext, useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import AuthContext from '../../context/AuthContext';
import './Profile.css';

const Profile = () => {
    const { user, logout } = useContext(AuthContext);
    const navigate = useNavigate();

    const [profile, setProfile] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [deleteLoading, setDeleteLoading] = useState(false);

    useEffect(() => {
        const fetchProfile = async () => {
            try {
                const response = await axios.get('/api/jobseeker/me', {
                    withCredentials: true
                });

                setProfile(response.data.profile || response.data);
            } catch (error) {
                setError(
                    error.response?.data?.message ||
                    'Failed to load profile.'
                );
            } finally {
                setLoading(false);
            }
        };

        fetchProfile();
    }, []);

    const handleDelete = async () => {
        const confirmDelete = window.confirm(
            'Are you sure you want to delete your account? This will permanently delete your jobseeker profile and user account. This action cannot be undone.'
        );

        if (!confirmDelete) return;

        try {
            setDeleteLoading(true);

            await axios.delete('/api/jobseeker/me', {
                withCredentials: true
            });

            alert('Your account has been deleted successfully.');

            await logout();
            navigate('/');
        } catch (error) {
            alert(
                error.response?.data?.message ||
                'Failed to delete your account.'
            );
        } finally {
            setDeleteLoading(false);
        }
    };

    if (loading) {
        return (
            <div className="profile-loading">
                <div className="profile-spinner"></div>
                <p>Loading your profile...</p>
            </div>
        );
    }

    if (error || !profile) {
        return (
            <div className="profile-error-page">
                <div className="profile-error">
                    {error || 'Profile not found.'}
                </div>

                <button onClick={() => navigate('/')}>
                    Go Home
                </button>
            </div>
        );
    }

    return (
        <div className="jobseeker-profile-page">
            <div className="jobseeker-profile-container">

                {/* Profile Header */}

                <div className="jobseeker-profile-header">
                    <div className="jobseeker-profile-heading">
                        <div className="jobseeker-avatar">
                            {user?.profilePicture ? (
                                <img
                                    src={user.profilePicture}
                                    alt="Profile"
                                />
                            ) : (
                                <span>
                                    {profile.fullName?.charAt(0)?.toUpperCase() || 'J'}
                                </span>
                            )}
                        </div>

                        <div className="profile-heading-info">
                            <span className="profile-eyebrow">
                                JOBSEEKER PROFILE
                            </span>

                            <h1>{profile.fullName}</h1>

                            <p>
                                {profile.headline || 'Jobseeker'}
                            </p>

                            <div className="profile-location">
                                <span>⌖</span>
                                {profile.location || 'Location not provided'}
                            </div>
                        </div>
                    </div>

                    <div className="jobseeker-profile-actions">
                        <button
                            className="profile-edit-btn"
                            onClick={() => navigate('/edit-profile')}
                        >
                            <span>✎</span> Edit Profile
                        </button>

                        <button
                            className="profile-delete-btn"
                            onClick={handleDelete}
                            disabled={deleteLoading}
                        >
                            {deleteLoading
                                ? 'Deleting...'
                                : 'Delete Account'}
                        </button>
                    </div>
                </div>

                {/* Account Information */}

                <section className="profile-section">
                    <div className="profile-section-heading">
                        <div>
                            <h2>Account Information</h2>
                            <p>Your CareerOrbit account details.</p>
                        </div>
                        <span className="profile-section-icon">♙</span>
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
                            <span>Account Type</span>
                            <strong>Jobseeker</strong>
                        </div>
                    </div>
                </section>

                {/* Personal Information */}

                <section className="profile-section">
                    <div className="profile-section-heading">
                        <div>
                            <h2>Personal Information</h2>
                            <p>Your personal and contact details.</p>
                        </div>
                        <span className="profile-section-icon">▤</span>
                    </div>

                    <div className="profile-info-grid">
                        <div className="profile-info-item">
                            <span>Full Name</span>
                            <strong>{profile.fullName || 'Not provided'}</strong>
                        </div>

                        <div className="profile-info-item">
                            <span>Phone</span>
                            <strong>{profile.phone || 'Not provided'}</strong>
                        </div>

                        <div className="profile-info-item">
                            <span>Location</span>
                            <strong>{profile.location || 'Not provided'}</strong>
                        </div>

                        <div className="profile-info-item">
                            <span>Professional Headline</span>
                            <strong>{profile.headline || 'Not provided'}</strong>
                        </div>
                    </div>

                    <div className="profile-description">
                        <h3>About Me</h3>
                        <p>
                            {profile.summary || 'No summary provided.'}
                        </p>
                    </div>
                </section>

                {/* Professional Information */}

                <section className="profile-section">
                    <div className="profile-section-heading">
                        <div>
                            <h2>Professional Information</h2>
                            <p>Your experience, education, and skills.</p>
                        </div>
                        <span className="profile-section-icon">✧</span>
                    </div>

                    <div className="profile-info-grid">
                        <div className="profile-info-item">
                            <span>Experience Level</span>
                            <strong>{profile.experienceLevel || 'Not provided'}</strong>
                        </div>

                        <div className="profile-info-item">
                            <span>Years of Experience</span>
                            <strong>
                                {profile.yearsOfExperience ?? 0} years
                            </strong>
                        </div>

                        <div className="profile-info-item">
                            <span>Education</span>
                            <strong>{profile.education || 'Not provided'}</strong>
                        </div>
                    </div>

                    <div className="profile-skills-section">
                        <h3>Skills</h3>

                        <div className="profile-skills">
                            {profile.skills?.length > 0 ? (
                                profile.skills.map((skill, index) => (
                                    <span key={`${skill}-${index}`}>
                                        {skill}
                                    </span>
                                ))
                            ) : (
                                <p>No skills added yet.</p>
                            )}
                        </div>
                    </div>
                </section>

                {/* Resume */}

                <section className="profile-section">
                    <div className="profile-section-heading">
                        <div>
                            <h2>Resume</h2>
                            <p>Your uploaded professional resume.</p>
                        </div>
                        <span className="profile-section-icon">▧</span>
                    </div>

                    {profile.resumeUrl ? (
                        <div className="profile-resume-box">
                            <div className="profile-resume-info">
                                <span className="profile-resume-icon">PDF</span>
                                <div>
                                    <strong>Resume uploaded</strong>
                                    <p>Your resume is available to authorized viewers.</p>
                                </div>
                            </div>

                            <a
                                href={profile.resumeUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="resume-link"
                            >
                                View Resume ↗
                            </a>
                        </div>
                    ) : (
                        <p className="profile-muted">
                            No resume uploaded yet. Add one by editing your profile.
                        </p>
                    )}
                </section>

                {/* Privacy Settings */}

                <section className="profile-section">
                    <div className="profile-section-heading">
                        <div>
                            <h2>Privacy Settings</h2>
                            <p>Control whether companies can discover your profile.</p>
                        </div>
                        <span className="profile-section-icon">◇</span>
                    </div>

                    <div className="discoverability-status">
                        <div>
                            <strong>Profile Discoverability</strong>
                            <p>
                                {profile.isDiscoverable
                                    ? 'Companies can discover your jobseeker profile.'
                                    : 'Your profile is hidden from company searches.'}
                            </p>
                        </div>

                        <span className={`discoverability-badge ${profile.isDiscoverable ? 'visible' : 'hidden'}`}>
                            <span className="discoverability-dot"></span>
                            {profile.isDiscoverable
                                ? 'Visible'
                                : 'Hidden'}
                        </span>
                    </div>
                </section>

            </div>
        </div>
    );
};

export default Profile;
