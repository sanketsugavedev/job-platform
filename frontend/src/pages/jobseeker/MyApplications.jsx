
import { useEffect, useState } from 'react';
import axios from 'axios';
import ApplicationCard from '../../components/applications/ApplicationCard';
import './MyApplications.css';

const MyApplications = () => {
    const [applications, setApplications] = useState([]);
    const [filter, setFilter] = useState('All');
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
                    'Failed to load your applications.'
                );
            } finally {
                setLoading(false);
            }
        };

        fetchApplications();
    }, []);

    const filteredApplications = applications.filter(application => {
        if (filter === 'All') return true;
        return application.status === filter;
    });

    return (
        <div className="my-applications-page">

            <div className="my-applications-header">
                <div>
                    <span className="my-applications-eyebrow">
                        JOB SEARCH ACTIVITY
                    </span>

                    <h1>My Applications</h1>

                    <p>
                        View and track all the jobs you have applied for.
                    </p>
                </div>
            </div>

            <section className="applications-overview">
                <div className="applications-overview-info">
                    <div className="applications-overview-icon">▤</div>

                    <div>
                        <h2>{applications.length}</h2>
                        <p>Total Applications</p>
                    </div>
                </div>

                <div className="applications-filter">
                    <label htmlFor="application-status-filter">
                        Filter by status
                    </label>

                    <select
                        id="application-status-filter"
                        value={filter}
                        onChange={(e) => setFilter(e.target.value)}
                    >
                        <option value="All">All Applications</option>
                        <option value="Applied">Applied</option>
                        <option value="Reviewing">Reviewing</option>
                        <option value="Shortlisted">Shortlisted</option>
                        <option value="Interview">Interview</option>
                        <option value="Rejected">Rejected</option>
                        <option value="Hired">Hired</option>
                        <option value="Withdrawn">Withdrawn</option>
                    </select>
                </div>
            </section>

            <div className="applications-section-heading">
                <div>
                    <h2>Application History</h2>
                    <p>
                        {filteredApplications.length} matching application
                        {filteredApplications.length !== 1 ? 's' : ''}
                    </p>
                </div>
            </div>

            {loading ? (
                <div className="applications-loading">
                    <div className="applications-spinner"></div>
                    <p>Loading your applications...</p>
                </div>
            ) : error ? (
                <div className="applications-error">
                    {error}
                </div>
            ) : filteredApplications.length === 0 ? (
                <div className="applications-empty">
                    <div className="applications-empty-icon">▤</div>

                    <h3>
                        {applications.length === 0
                            ? 'No applications yet'
                            : 'No applications found'}
                    </h3>

                    <p>
                        {applications.length === 0
                            ? 'Jobs you apply for will appear here. Start exploring opportunities.'
                            : 'There are no applications with this status. Try selecting a different filter.'}
                    </p>

                    {applications.length === 0 && (
                        <a href="/jobs" className="applications-explore-btn">
                            Explore Jobs
                        </a>
                    )}
                </div>
            ) : (
                <div className="my-applications-list">
                    {filteredApplications.map(application => (
                        <ApplicationCard
                            key={application._id}
                            application={application}
                            detailsPath={`/my-applications/${application._id}`}
                        />
                    ))}
                </div>
            )}

        </div>
    );
};

export default MyApplications;
