
import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

import './Dashboard.css';

const Dashboard = () => {
    const navigate = useNavigate();

    const [jobs, setJobs] = useState([]);
    const [applications, setApplications] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        const fetchDashboardData = async () => {
            try {
                setLoading(true);
                setError('');

                const jobsResponse = await axios.get('/api/jobs/my-jobs', {
                    withCredentials: true
                });

                const applicationsResponse = await axios.get(
                    '/api/applications/company',
                    { withCredentials: true }
                );

                setJobs(jobsResponse.data.jobs || []);
                setApplications(
                    applicationsResponse.data.applications || []
                );
            } catch (error) {
                console.error('Failed to load dashboard:', error);

                setError(
                    error.response?.data?.message ||
                    'Failed to load dashboard information.'
                );
            } finally {
                setLoading(false);
            }
        };

        fetchDashboardData();
    }, []);

    const activeJobs = jobs.filter(job => job.status === 'active');

    const recentJobs = [...jobs]
        .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
        .slice(0, 5);

    const formatDate = (date) => {
        if (!date) return '—';

        return new Date(date).toLocaleDateString('en-IN', {
            day: 'numeric',
            month: 'short',
            year: 'numeric'
        });
    };

    return (
        <div className="company-dashboard">
            <div className="dashboard-container">

                {/* Dashboard Header */}

                <div className="dashboard-header">
                    <div>
                        <span className="dashboard-eyebrow">
                            COMPANY WORKSPACE
                        </span>

                        <h1>Company Dashboard</h1>

                        <p>
                            Manage your job postings, applications, and
                            recruitment activities.
                        </p>
                    </div>

                    <button
                        className="post-job-btn"
                        onClick={() => navigate('/create-job')}
                    >
                        <span>+</span>
                        Post a New Job
                    </button>
                </div>

                {/* Error Message */}

                {error && (
                    <div className="dashboard-error">
                        <span>!</span>
                        {error}
                    </div>
                )}

                {/* Statistics */}

                <div className="dashboard-stats">
                    <div className="stat-card">
                        <div className="stat-card-top">
                            <span className="stat-icon stat-icon-purple">
                                ↗
                            </span>
                            <span className="stat-label">JOB ACTIVITY</span>
                        </div>

                        <h3>Active Jobs</h3>

                        <h2>{loading ? '—' : activeJobs.length}</h2>

                        <p>Currently accepting applications</p>
                    </div>

                    <div className="stat-card">
                        <div className="stat-card-top">
                            <span className="stat-icon stat-icon-blue">
                                ▤
                            </span>
                            <span className="stat-label">ALL POSTINGS</span>
                        </div>

                        <h3>Total Jobs</h3>

                        <h2>{loading ? '—' : jobs.length}</h2>

                        <p>All jobs posted by your company</p>
                    </div>

                    <div className="stat-card">
                        <div className="stat-card-top">
                            <span className="stat-icon stat-icon-green">
                                ♙
                            </span>
                            <span className="stat-label">CANDIDATES</span>
                        </div>

                        <h3>Total Applicants</h3>

                        <h2>{loading ? '—' : applications.length}</h2>

                        <p>Applications received</p>
                    </div>

                    <div className="stat-card">
                        <div className="stat-card-top">
                            <span className="stat-icon stat-icon-orange">
                                ◷
                            </span>
                            <span className="stat-label">SCHEDULING</span>
                        </div>

                        <h3>Interviews</h3>

                        <h2>—</h2>

                        <p>Interview management coming soon</p>
                    </div>
                </div>

                {/* Recent Job Postings */}

                <section className="dashboard-section">
                    <div className="section-header">
                        <div>
                            <span className="section-eyebrow">
                                YOUR JOBS
                            </span>

                            <h2>Recent Job Postings</h2>

                            <p>
                                Keep track of your latest job openings.
                            </p>
                        </div>

                        <button
                            className="section-view-btn"
                            onClick={() => navigate('/company/manage-jobs')}
                        >
                            View All Jobs
                            <span>→</span>
                        </button>
                    </div>

                    <div className="dashboard-table">
                        {loading ? (
                            <div className="dashboard-message">
                                <div className="dashboard-spinner"></div>
                                <p>Loading your job postings...</p>
                            </div>
                        ) : recentJobs.length === 0 ? (
                            <div className="dashboard-empty">
                                <div className="dashboard-empty-icon">
                                    ▤
                                </div>

                                <h3>No jobs posted yet</h3>

                                <p>
                                    Create your first job posting to start
                                    receiving applications from candidates.
                                </p>

                                <button
                                    onClick={() => navigate('/create-job')}
                                >
                                    + Post Your First Job
                                </button>
                            </div>
                        ) : (
                            <table>
                                <thead>
                                    <tr>
                                        <th>JOB TITLE</th>
                                        <th>JOB TYPE</th>
                                        <th>LOCATION</th>
                                        <th>POSTED ON</th>
                                        <th>STATUS</th>
                                        <th>ACTION</th>
                                    </tr>
                                </thead>

                                <tbody>
                                    {recentJobs.map(job => (
                                        <tr key={job._id}>
                                            <td className="job-title-cell">
                                                {job.title}
                                            </td>

                                            <td>{job.jobType}</td>

                                            <td>{job.location}</td>

                                            <td>
                                                {formatDate(job.createdAt)}
                                            </td>

                                            <td>
                                                <span
                                                    className={`job-status ${
                                                        job.status === 'active'
                                                            ? 'status-active'
                                                            : 'status-closed'
                                                    }`}
                                                >
                                                    <span className="status-dot"></span>
                                                    {job.status}
                                                </span>
                                            </td>

                                            <td>
                                                <button
                                                    className="table-action-btn"
                                                    onClick={() =>
                                                        navigate(`/jobs/${job._id}`)
                                                    }
                                                >
                                                    Manage
                                                    <span>→</span>
                                                </button>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        )}
                    </div>
                </section>

                {/* Quick Actions */}

                <section className="dashboard-section quick-actions-section">
                    <div className="section-header">
                        <div>
                            <span className="section-eyebrow">
                                SHORTCUTS
                            </span>

                            <h2>Quick Actions</h2>

                            <p>
                                Quickly access your recruitment tools.
                            </p>
                        </div>
                    </div>

                    <div className="quick-actions">
                        <button
                            onClick={() => navigate('/company/create-job')}
                        >
                            <span className="quick-action-icon">+</span>

                            <span className="quick-action-text">
                                <strong>Post a Job</strong>
                                <small>Create a new opening</small>
                            </span>

                            <span className="quick-action-arrow">→</span>
                        </button>

                        <button
                            onClick={() => navigate('/company/manage-jobs')}
                        >
                            <span className="quick-action-icon">▤</span>

                            <span className="quick-action-text">
                                <strong>Manage Jobs</strong>
                                <small>View and edit your postings</small>
                            </span>

                            <span className="quick-action-arrow">→</span>
                        </button>

                        <button
                            onClick={() => navigate('/company-applicants')}
                        >
                            <span className="quick-action-icon">♙</span>

                            <span className="quick-action-text">
                                <strong>View Applicants</strong>
                                <small>Review candidate applications</small>
                            </span>

                            <span className="quick-action-arrow">→</span>
                        </button>

                        <button disabled>
                            <span className="quick-action-icon">◷</span>

                            <span className="quick-action-text">
                                <strong>Manage Interviews</strong>
                                <small>Coming soon</small>
                            </span>

                            <span className="quick-action-arrow">→</span>
                        </button>
                    </div>
                </section>

            </div>
        </div>
    );
};

export default Dashboard;
