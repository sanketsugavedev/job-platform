
import { useEffect, useState } from 'react';
import axios from 'axios';

import ApplicationCard from '../../components/applications/ApplicationCard';
import './Applicants.css';

const Applicants = () => {
    const [applications, setApplications] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        const fetchApplications = async () => {
            try {
                setLoading(true);
                setError('');

                const response = await axios.get(
                    '/api/applications/company',
                    { withCredentials: true }
                );

                setApplications(response.data.applications || []);
            } catch (error) {
                console.error('Failed to fetch applications:', error);

                setError(
                    error.response?.data?.message ||
                    'Failed to load applications.'
                );
            } finally {
                setLoading(false);
            }
        };

        fetchApplications();
    }, []);

    if (loading) {
        return (
            <div className="applicants-page">
                <div className="applicants-loading">
                    <div className="applicants-spinner"></div>
                    <p>Loading applications...</p>
                </div>
            </div>
        );
    }

    if (error) {
        return (
            <div className="applicants-page">
                <div className="applicants-error-container">
                    <div className="applicants-error-icon">!</div>
                    <h2>Something went wrong</h2>
                    <p>{error}</p>
                </div>
            </div>
        );
    }

    return (
        <div className="applicants-page">
            <div className="applicants-container">

                {/* Header */}

                <div className="applicants-header">
                    <div>
                        <span className="applicants-eyebrow">
                            CANDIDATE MANAGEMENT
                        </span>

                        <h1>Applicants</h1>

                        <p>
                            Review and manage candidates who have applied
                            to your job openings.
                        </p>
                    </div>

                    <div className="applicants-count-card">
                        <span className="applicants-count-number">
                            {applications.length}
                        </span>

                        <span className="applicants-count-label">
                            Total Applications
                        </span>
                    </div>
                </div>

                {/* Applications */}

                <div className="applicants-content">
                    <div className="applicants-list-header">
                        <div>
                            <h2>Received Applications</h2>
                            <p>
                                All applications submitted to your company
                            </p>
                        </div>

                        <span className="applicants-total">
                            {applications.length} {applications.length === 1
                                ? 'Application'
                                : 'Applications'}
                        </span>
                    </div>

                    {applications.length === 0 ? (
                        <div className="no-applications">
                            <div className="no-applications-icon">
                                <span>▤</span>
                            </div>

                            <h3>No applications yet</h3>

                            <p>
                                When candidates apply to your jobs,
                                their applications will appear here.
                            </p>
                        </div>
                    ) : (
                        <div className="applicants-list">
                            {applications.map((application) => (
                                <ApplicationCard
                                    key={application._id}
                                    application={application}
                                />
                            ))}
                        </div>
                    )}
                </div>

            </div>
        </div>
    );
};

export default Applicants;
