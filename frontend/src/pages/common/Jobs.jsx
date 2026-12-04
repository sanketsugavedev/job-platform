
import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import './Jobs.css';

const Jobs = ({ mode = 'all' }) => {
    const [jobs, setJobs] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    const navigate = useNavigate();

    useEffect(() => {
        const fetchJobs = async () => {
            try {
                setLoading(true);
                setError('');

                const endpoint =
                    mode === 'mine'
                        ? '/api/jobs/my-jobs'
                        : '/api/jobs';

                const response = await axios.get(endpoint, {
                    withCredentials: true
                });

                setJobs(response.data.jobs || []);
            } catch (error) {
                setError(
                    error.response?.data?.message ||
                    'Failed to load jobs'
                );
            } finally {
                setLoading(false);
            }
        };

        fetchJobs();
    }, [mode]);

    const formatSalary = (job) => {
        if (job.salaryMin == null && job.salaryMax == null) {
            return 'Salary not specified';
        }

        const min = job.salaryMin != null
            ? `₹${job.salaryMin.toLocaleString('en-IN')}`
            : 'Not specified';

        const max = job.salaryMax != null
            ? `₹${job.salaryMax.toLocaleString('en-IN')}`
            : 'Negotiable';

        return `${min} - ${max}`;
    };

    if (loading) {
        return (
            <div className="jobs-loading">
                <div className="jobs-spinner"></div>
                <p>Loading opportunities...</p>
            </div>
        );
    }

    return (
        <div className="jobs-page">

            <section className="jobs-hero">
                <div>
                    <span className="jobs-eyebrow">
                        {mode === 'mine' ? 'YOUR COMPANY' : 'CAREER OPPORTUNITIES'}
                    </span>

                    <h1>
                        {mode === 'mine' ? 'Manage Your Jobs' : 'Explore Jobs'}
                    </h1>

                    <p>
                        {mode === 'mine'
                            ? 'View and manage the opportunities posted by your company.'
                            : 'Discover opportunities, explore new roles, and find your next career move.'}
                    </p>
                </div>

                <div className="jobs-hero-decoration">
                    <span>✦</span>
                </div>
            </section>

            {error && (
                <div className="jobs-error">
                    {error}
                </div>
            )}

            {jobs.length === 0 ? (
                <div className="jobs-empty">
                    <div className="jobs-empty-icon">⌕</div>

                    <h3>No jobs found</h3>

                    <p>
                        {mode === 'mine'
                            ? 'You have not posted any jobs yet.'
                            : 'There are currently no available jobs. Please check back later.'}
                    </p>
                </div>
            ) : (
                <>
                    <div className="jobs-results-header">
                        <div>
                            <h2>
                                {mode === 'mine' ? 'Your Job Listings' : 'Available Opportunities'}
                            </h2>

                            <p>
                                {jobs.length} {jobs.length === 1 ? 'job' : 'jobs'} found
                            </p>
                        </div>
                    </div>

                    <div className="jobs-grid">
                        {jobs.map(job => (
                            <div
                                className="job-card"
                                key={job._id}
                                onClick={() => navigate(`/jobs/${job._id}`)}
                                onKeyDown={(event) => {
                                    if (event.key === 'Enter' || event.key === ' ') {
                                        event.preventDefault();
                                        navigate(`/jobs/${job._id}`);
                                    }
                                }}
                                role="button"
                                tabIndex={0}
                            >
                                <div className="job-card-header">
                                    <div className="job-card-company-icon">
                                        {job.company?.companyName?.charAt(0)?.toUpperCase() || 'C'}
                                    </div>

                                    <span className={`job-status ${job.status}`}>
                                        {job.status}
                                    </span>
                                </div>

                                <h3>{job.title}</h3>

                                <p className="job-company">
                                    {job.company?.companyName}
                                </p>

                                <div className="job-meta">
                                    <span>⌖ {job.location}</span>
                                    <span>{job.jobType}</span>
                                    <span>{job.experienceLevel}</span>
                                </div>

                                <p className="job-description">
                                    {job.description}
                                </p>

                                {job.skills?.length > 0 && (
                                    <div className="job-skills">
                                        {job.skills.slice(0, 5).map(
                                            (skill, index) => (
                                                <span key={index}>{skill}</span>
                                            )
                                        )}
                                    </div>
                                )}

                                <div className="job-card-footer">
                                    <div className="job-salary">
                                        <span>Salary</span>
                                        <strong>{formatSalary(job)}</strong>
                                    </div>

                                    <span className="job-view-link">
                                        View Details <span>→</span>
                                    </span>
                                </div>
                            </div>
                        ))}
                    </div>
                </>
            )}
        </div>
    );
};

export default Jobs;
