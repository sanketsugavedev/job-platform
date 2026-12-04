
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import ApplicationCard from '../../components/applications/ApplicationCard';
import './Dashboard.css';

const Dashboard = () => {
    const [applications, setApplications] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        const fetchApplications = async () => {
            try {
                const response = await axios.get(
                    '/api/applications/my-applications',
                    { withCredentials: true }
                );

                setApplications(response.data.applications || []);
            } catch (error) {
                setError(
                    error.response?.data?.message ||
                    'Failed to load dashboard.'
                );
            } finally {
                setLoading(false);
            }
        };

        fetchApplications();
    }, []);

    const totalApplications = applications.length;

    const activeApplications = applications.filter(application =>
        ['Applied', 'Reviewing', 'Shortlisted', 'Interview'].includes(
            application.status
        )
    ).length;

    const interviews = applications.filter(
        application => application.status === 'Interview'
    ).length;

    const hired = applications.filter(
        application => application.status === 'Hired'
    ).length;

    const recentApplications = [...applications]
        .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
        .slice(0, 3);

    if (loading) {
        return (
            <div className="jobseeker-dashboard">
                <div className="dashboard-loading">
                    <div className="dashboard-spinner"></div>
                    <p>Loading your dashboard...</p>
                </div>
            </div>
        );
    }

    return (
        <div className="jobseeker-dashboard">

            <div className="dashboard-heading">
                <div>
                    <span className="dashboard-eyebrow">
                        JOBSEEKER OVERVIEW
                    </span>
                    <h1>Dashboard</h1>
                    <p>
                        Track your job applications and hiring progress.
                    </p>
                </div>

                <Link to="/jobs" className="dashboard-find-jobs">
                    <span>＋</span> Find Jobs
                </Link>
            </div>

            {error && (
                <div className="dashboard-error">
                    {error}
                </div>
            )}

            <section className="dashboard-stats">

                <div className="dashboard-stat-card stat-total">
                    <div className="stat-card-top">
                        <span className="stat-label">
                            Total Applications
                        </span>
                        <span className="stat-icon">▤</span>
                    </div>

                    <h2>{totalApplications}</h2>
                    <p>Jobs you have applied for</p>
                </div>

                <div className="dashboard-stat-card stat-active">
                    <div className="stat-card-top">
                        <span className="stat-label">
                            Active Applications
                        </span>
                        <span className="stat-icon">◷</span>
                    </div>

                    <h2>{activeApplications}</h2>
                    <p>Applications still in progress</p>
                </div>

                <div className="dashboard-stat-card stat-interviews">
                    <div className="stat-card-top">
                        <span className="stat-label">
                            Interviews
                        </span>
                        <span className="stat-icon">♙</span>
                    </div>

                    <h2>{interviews}</h2>
                    <p>Applications at interview stage</p>
                </div>

                <div className="dashboard-stat-card stat-hired">
                    <div className="stat-card-top">
                        <span className="stat-label">
                            Hired
                        </span>
                        <span className="stat-icon">✓</span>
                    </div>

                    <h2>{hired}</h2>
                    <p>Successful applications</p>
                </div>

            </section>

            <section className="dashboard-recent">

                <div className="dashboard-section-heading">
                    <div>
                        <h2>Recent Applications</h2>
                        <p>Your latest job applications.</p>
                    </div>

                    <Link
                        to="/my-applications"
                        className="dashboard-view-all"
                    >
                        View All <span>→</span>
                    </Link>
                </div>

                {recentApplications.length === 0 ? (
                    <div className="dashboard-empty">
                        <div className="dashboard-empty-icon">▤</div>
                        <h3>No applications yet</h3>
                        <p>
                            When you apply for jobs, your applications will
                            appear here.
                        </p>

                        <Link to="/jobs" className="dashboard-empty-btn">
                            Explore Jobs
                        </Link>
                    </div>
                ) : (
                    <div className="dashboard-application-list">
                        {recentApplications.map(application => (
                            <ApplicationCard
                                key={application._id}
                                application={application}
                                detailsPath={`/my-applications/${application._id}`}
                            />
                        ))}
                    </div>
                )}

            </section>
        </div>
    );
};

export default Dashboard;
