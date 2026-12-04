
import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import axios from 'axios';

import './ApplicantDetails.css';

const statuses = [
    'Applied',
    'Reviewing',
    'Shortlisted',
    'Interview',
    'Rejected',
    'Hired'
];

const ApplicantDetails = () => {
    const { applicationId } = useParams();

    const [application, setApplication] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [updating, setUpdating] = useState(false);
    const [message, setMessage] = useState('');

    useEffect(() => {
        const fetchApplication = async () => {
            try {
                setLoading(true);
                setError('');

                const response = await axios.get(
                    `/api/applications/${applicationId}`,
                    { withCredentials: true }
                );

                setApplication(response.data.application);
            } catch (error) {
                console.error('Failed to fetch application:', error);

                setError(
                    error.response?.data?.message ||
                    'Failed to load application details.'
                );
            } finally {
                setLoading(false);
            }
        };

        fetchApplication();
    }, [applicationId]);

    const handleStatusChange = async (newStatus) => {
        try {
            setUpdating(true);
            setMessage('');

            const response = await axios.put(
                `/api/applications/${applicationId}/status`,
                { status: newStatus },
                { withCredentials: true }
            );

            setApplication(response.data.application);
            setMessage('Application status updated successfully.');
        } catch (error) {
            console.error('Failed to update status:', error);

            setMessage(
                error.response?.data?.message ||
                'Failed to update application status.'
            );
        } finally {
            setUpdating(false);
        }
    };

    if (loading) {
        return (
            <div className="applicant-details-page">
                <div className="details-loading">
                    <div className="details-spinner"></div>
                    <p>Loading application details...</p>
                </div>
            </div>
        );
    }

    if (error || !application) {
        return (
            <div className="applicant-details-page">
                <div className="details-error-container">
                    <h2>Unable to Load Application</h2>
                    <p>{error || 'Application not found.'}</p>

                    <Link to="/company-applicants" className="back-link">
                        ← Back to Applicants
                    </Link>
                </div>
            </div>
        );
    }

    const applicant = application.applicantDetails || {};
    const job = application.job || {};

    const applicantName =
        applicant.fullName ||
        application.applicant?.username ||
        'Unknown Applicant';

    const getInitials = (name) => {
        return name
            .split(' ')
            .filter(Boolean)
            .slice(0, 2)
            .map(part => part.charAt(0).toUpperCase())
            .join('');
    };

    return (
        <div className="applicant-details-page">
            <div className="applicant-details-container">

                <Link to="/company-applicants" className="back-link">
                    <span>←</span> Back to Applicants
                </Link>

                {/* Header */}

                <div className="details-header">
                    <div>
                        <span className="details-eyebrow">
                            APPLICATION REVIEW
                        </span>

                        <h1>Applicant Details</h1>

                        <p>
                            Review the candidate's profile and manage
                            their application.
                        </p>
                    </div>

                    <span
                        className={`application-status status-${application.status?.toLowerCase()}`}
                    >
                        {application.status}
                    </span>
                </div>

                {/* Applicant Overview */}

                <section className="applicant-overview">
                    <div className="applicant-overview-avatar">
                        {getInitials(applicantName)}
                    </div>

                    <div className="applicant-overview-info">
                        <h2>{applicantName}</h2>

                        <p>
                            {applicant.headline || 'Professional profile'}
                        </p>

                        <div className="applicant-overview-meta">
                            <span>
                                <span className="meta-icon">✉</span>
                                {applicant.email ||
                                    application.applicant?.email ||
                                    'Email not provided'}
                            </span>

                            <span>
                                <span className="meta-icon">⌖</span>
                                {applicant.location || 'Location not provided'}
                            </span>
                        </div>
                    </div>
                </section>

                {/* Applicant Information */}

                <section className="details-section">
                    <div className="details-section-heading">
                        <div className="details-section-number">01</div>

                        <div>
                            <h2>Applicant Information</h2>
                            <p>Personal and professional details</p>
                        </div>
                    </div>

                    <div className="details-grid">
                        <div className="detail-item">
                            <label>Full Name</label>
                            <p>{applicantName}</p>
                        </div>

                        <div className="detail-item">
                            <label>Email Address</label>
                            <p>
                                {applicant.email ||
                                    application.applicant?.email ||
                                    'Not provided'}
                            </p>
                        </div>

                        <div className="detail-item">
                            <label>Phone Number</label>
                            <p>{applicant.phone || 'Not provided'}</p>
                        </div>

                        <div className="detail-item">
                            <label>Location</label>
                            <p>{applicant.location || 'Not provided'}</p>
                        </div>

                        <div className="detail-item">
                            <label>Experience Level</label>
                            <p>{applicant.experienceLevel || 'Not provided'}</p>
                        </div>

                        <div className="detail-item">
                            <label>Years of Experience</label>
                            <p>
                                {applicant.yearsOfExperience ?? 'Not provided'}
                            </p>
                        </div>

                        <div className="detail-item">
                            <label>Education</label>
                            <p>{applicant.education || 'Not provided'}</p>
                        </div>

                        <div className="detail-item">
                            <label>Professional Headline</label>
                            <p>{applicant.headline || 'Not provided'}</p>
                        </div>
                    </div>

                    <div className="detail-item full-width">
                        <label>Professional Summary</label>
                        <p className="detail-description">
                            {applicant.summary || 'Not provided'}
                        </p>
                    </div>

                    <div className="detail-item full-width">
                        <label>Skills</label>

                        <div className="applicant-skills">
                            {applicant.skills?.length > 0 ? (
                                applicant.skills.map((skill, index) => (
                                    <span key={index}>{skill}</span>
                                ))
                            ) : (
                                <p>Not provided</p>
                            )}
                        </div>
                    </div>

                    <div className="detail-item full-width">
                        <label>Resume</label>

                        {applicant.resumeUrl ? (
                            <a
                                href={applicant.resumeUrl}
                                target="_blank"
                                rel="noreferrer"
                                className="resume-link"
                            >
                                <span>View Candidate Resume</span>
                                <span>↗</span>
                            </a>
                        ) : (
                            <p>No resume uploaded.</p>
                        )}
                    </div>
                </section>

                {/* Job Information */}

                <section className="details-section">
                    <div className="details-section-heading">
                        <div className="details-section-number">02</div>

                        <div>
                            <h2>Job Information</h2>
                            <p>Position the candidate applied for</p>
                        </div>
                    </div>

                    <div className="details-grid">
                        <div className="detail-item">
                            <label>Job Title</label>
                            <p>{job.title || 'Not available'}</p>
                        </div>

                        <div className="detail-item">
                            <label>Location</label>
                            <p>{job.location || 'Not available'}</p>
                        </div>

                        <div className="detail-item">
                            <label>Job Type</label>
                            <p>{job.jobType || 'Not available'}</p>
                        </div>

                        <div className="detail-item">
                            <label>Experience Level</label>
                            <p>{job.experienceLevel || 'Not available'}</p>
                        </div>
                    </div>
                </section>

                {/* Application Status */}

                <section className="details-section status-section">
                    <div className="details-section-heading">
                        <div className="details-section-number">03</div>

                        <div>
                            <h2>Application Status</h2>
                            <p>Track and update this application</p>
                        </div>
                    </div>

                    <div className="application-date">
                        <label>Application Received</label>

                        <p>
                            {application.createdAt
                                ? new Date(application.createdAt).toLocaleString()
                                : 'Not available'}
                        </p>
                    </div>

                    <div className="status-update">
                        <label htmlFor="application-status">
                            Update Application Status
                        </label>

                        <select
                            id="application-status"
                            value={application.status}
                            onChange={(e) => handleStatusChange(e.target.value)}
                            disabled={
                                updating ||
                                application.status === 'Withdrawn'
                            }
                        >
                            {statuses.map((status) => (
                                <option key={status} value={status}>
                                    {status}
                                </option>
                            ))}
                        </select>

                        {updating && (
                            <p className="status-message">
                                Updating application status...
                            </p>
                        )}

                        {message && (
                            <p className="status-message">
                                {message}
                            </p>
                        )}

                        {application.status === 'Withdrawn' && (
                            <p className="status-message">
                                This application was withdrawn by the candidate.
                            </p>
                        )}
                    </div>
                </section>

            </div>
        </div>
    );
};

export default ApplicantDetails;
