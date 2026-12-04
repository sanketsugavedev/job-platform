import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import axios from 'axios';
import './ApplicationDetails.css';

const ApplicationDetails = () => {
    const { id } = useParams();
    const navigate = useNavigate();

    const [application, setApplication] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [withdrawLoading, setWithdrawLoading] = useState(false);
    const [withdrawError, setWithdrawError] = useState('');

    useEffect(() => {
        const fetchApplication = async () => {
            try {
                const response = await axios.get(
                    `/api/applications/${id}`,
                    { withCredentials: true }
                );

                setApplication(response.data.application);
            } catch (error) {
                setError(
                    error.response?.data?.message ||
                    'Failed to load application details.'
                );
            } finally {
                setLoading(false);
            }
        };

        fetchApplication();
    }, [id]);

    const handleWithdraw = async () => {
        const confirmed = window.confirm(
            'Are you sure you want to withdraw this application?'
        );

        if (!confirmed) return;

        try {
            setWithdrawLoading(true);
            setWithdrawError('');

            const response = await axios.delete(
                `/api/applications/${id}`,
                { withCredentials: true }
            );

            if (response.data.application) {
                setApplication(response.data.application);
            } else {
                setApplication(prev => ({
                    ...prev,
                    status: 'Withdrawn'
                }));
            }
        } catch (error) {
            setWithdrawError(
                error.response?.data?.message ||
                'Failed to withdraw application.'
            );
        } finally {
            setWithdrawLoading(false);
        }
    };

    const formatDate = (date) => {
        if (!date) return 'Not specified';

        return new Date(date).toLocaleDateString('en-IN', {
            day: 'numeric',
            month: 'long',
            year: 'numeric'
        });
    };

    const formatSalary = (min, max) => {
        if (min == null && max == null) return 'Not disclosed';

        const formatAmount = value =>
            `₹${Number(value).toLocaleString('en-IN')}`;

        if (min != null && max != null) {
            return `${formatAmount(min)} - ${formatAmount(max)}`;
        }

        if (min != null) return `From ${formatAmount(min)}`;
        return `Up to ${formatAmount(max)}`;
    };

    if (loading) {
        return (
            <div className="application-details-page">
                <p className="application-details-message">
                    Loading application...
                </p>
            </div>
        );
    }

    if (error || !application) {
        return (
            <div className="application-details-page">
                <div className="application-details-error">
                    {error || 'Application not found.'}
                </div>

                <button
                    className="back-applications-btn"
                    onClick={() => navigate('/my-applications')}
                >
                    Back to My Applications
                </button>
            </div>
        );
    }

    const job = application.job || {};
    const company = application.company || job.company || {};
    const applicant = application.applicantDetails || {};

    const statusClass = application.status
        ?.toLowerCase()
        .replace(/\s+/g, '-');

    const canWithdraw = ![
        'Hired',
        'Rejected',
        'Withdrawn'
    ].includes(application.status);

    return (
        <div className="application-details-page">
            <button
                className="application-back-btn"
                onClick={() => navigate('/my-applications')}
            >
                ← Back to My Applications
            </button>

            <div className="application-details-header">
                <div>
                    <span className="application-details-label">
                        Application Details
                    </span>

                    <h1>{job.title || 'Job Application'}</h1>

                    <p className="application-company-name">
                        {company.companyName || 'Company'}
                    </p>
                </div>

                <span className={`application-status ${statusClass}`}>
                    {application.status}
                </span>
            </div>

            <div className="application-details-layout">
                <main className="application-details-main">
                    <section className="application-info-section">
                        <h2>Job Information</h2>

                        <div className="application-job-meta">
                            <div>
                                <span>Location</span>
                                <strong>{job.location || 'Not specified'}</strong>
                            </div>

                            <div>
                                <span>Job Type</span>
                                <strong>{job.jobType || 'Not specified'}</strong>
                            </div>

                            <div>
                                <span>Experience</span>
                                <strong>
                                    {job.experienceLevel || 'Not specified'}
                                </strong>
                            </div>

                            <div>
                                <span>Salary</span>
                                <strong>
                                    {formatSalary(job.salaryMin, job.salaryMax)}
                                </strong>
                            </div>

                            <div>
                                <span>Applied On</span>
                                <strong>{formatDate(application.createdAt)}</strong>
                            </div>

                            <div>
                                <span>Application Deadline</span>
                                <strong>{formatDate(job.deadline)}</strong>
                            </div>
                        </div>

                        <div className="application-job-description">
                            <h3>Job Description</h3>
                            <p>{job.description || 'Not available.'}</p>
                        </div>

                        {job.responsibilities && (
                            <div className="application-job-description">
                                <h3>Responsibilities</h3>
                                <p>{job.responsibilities}</p>
                            </div>
                        )}

                        {job.requirements && (
                            <div className="application-job-description">
                                <h3>Requirements</h3>
                                <p>{job.requirements}</p>
                            </div>
                        )}

                        {job.skills?.length > 0 && (
                            <div className="application-job-skills">
                                <h3>Required Skills</h3>

                                <div className="application-skills-list">
                                    {job.skills.map((skill, index) => (
                                        <span key={`${skill}-${index}`}>
                                            {skill}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        )}
                    </section>

                    <section className="application-info-section">
                        <h2>Information Submitted</h2>

                        <div className="applicant-info-grid">
                            <div>
                                <span>Full Name</span>
                                <strong>{applicant.fullName || 'Not provided'}</strong>
                            </div>

                            <div>
                                <span>Email</span>
                                <strong>{applicant.email || 'Not provided'}</strong>
                            </div>

                            <div>
                                <span>Phone</span>
                                <strong>{applicant.phone || 'Not provided'}</strong>
                            </div>

                            <div>
                                <span>Location</span>
                                <strong>{applicant.location || 'Not provided'}</strong>
                            </div>

                            <div>
                                <span>Experience Level</span>
                                <strong>
                                    {applicant.experienceLevel || 'Not provided'}
                                </strong>
                            </div>

                            <div>
                                <span>Years of Experience</span>
                                <strong>
                                    {applicant.yearsOfExperience ?? 'Not provided'}
                                </strong>
                            </div>

                            <div>
                                <span>Education</span>
                                <strong>{applicant.education || 'Not provided'}</strong>
                            </div>
                        </div>

                        {applicant.headline && (
                            <div className="applicant-summary">
                                <h3>Headline</h3>
                                <p>{applicant.headline}</p>
                            </div>
                        )}

                        {applicant.summary && (
                            <div className="applicant-summary">
                                <h3>Professional Summary</h3>
                                <p>{applicant.summary}</p>
                            </div>
                        )}

                        {applicant.skills?.length > 0 && (
                            <div className="application-job-skills">
                                <h3>Your Skills</h3>

                                <div className="application-skills-list">
                                    {applicant.skills.map((skill, index) => (
                                        <span key={`${skill}-${index}`}>
                                            {skill}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        )}

                        {applicant.resumeUrl && (
                            <div className="applicant-resume">
                                <h3>Submitted Resume</h3>

                                <a
                                    href={applicant.resumeUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                >
                                    View Resume ↗
                                </a>
                            </div>
                        )}
                    </section>
                </main>

                <aside className="application-details-sidebar">
                    <div className="application-status-card">
                        <h2>Application Status</h2>

                        <span className={`application-status ${statusClass}`}>
                            {application.status}
                        </span>

                        <p>
                            Your application status is updated by the hiring
                            company as they review your application.
                        </p>

                        {withdrawError && (
                            <p className="withdraw-error">{withdrawError}</p>
                        )}

                        {canWithdraw && (
                            <button
                                className="withdraw-application-btn"
                                onClick={handleWithdraw}
                                disabled={withdrawLoading}
                            >
                                {withdrawLoading
                                    ? 'Withdrawing...'
                                    : 'Withdraw Application'}
                            </button>
                        )}

                        {!canWithdraw && (
                            <p className="withdraw-disabled-message">
                                This application can no longer be withdrawn.
                            </p>
                        )}
                    </div>
                </aside>
            </div>
        </div>
    );
};

export default ApplicationDetails;