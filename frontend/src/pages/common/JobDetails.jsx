
import ApplicationCard from '../../components/applications/ApplicationCard';
import { useEffect, useState, useContext } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import AuthContext from '../../context/AuthContext';
import './JobDetails.css';

const JobDetails = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const { user } = useContext(AuthContext);

    const [job, setJob] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    const [hasApplied, setHasApplied] = useState(false);
    const [applyLoading, setApplyLoading] = useState(false);
    const [applyMessage, setApplyMessage] = useState('');
    const [applyError, setApplyError] = useState('');

    const [jobApplications, setJobApplications] = useState([]);
    const [applicantsLoading, setApplicantsLoading] = useState(true);
    const [canViewApplicants, setCanViewApplicants] = useState(false);
    const [applicantsError, setApplicantsError] = useState('');

    useEffect(() => {
        const fetchJob = async () => {
            try {
                const response = await axios.get(`/api/jobs/${id}`);
                setJob(response.data.job);
            } catch (error) {
                setError(
                    error.response?.data?.message ||
                    'Unable to load job details'
                );
            } finally {
                setLoading(false);
            }
        };

        fetchJob();
    }, [id]);

    useEffect(() => {
        const checkApplication = async () => {
            if (user?.role !== 'jobseeker') return;

            try {
                const response = await axios.get(
                    '/api/applications/my-applications',
                    { withCredentials: true }
                );

                const applications = response.data.applications || [];

                const alreadyApplied = applications.some(
                    application =>
                        application.job?._id === id ||
                        application.job === id
                );

                setHasApplied(alreadyApplied);
            } catch (error) {
                console.error(
                    'Failed to check applications:',
                    error.response?.data?.message || error.message
                );
            }
        };

        checkApplication();
    }, [id, user]);

    useEffect(() => {
        if (!job || user?.role !== 'company') {
            setApplicantsLoading(false);
            return;
        }

        let cancelled = false;

        const fetchJobApplicants = async () => {
            try {
                setApplicantsLoading(true);
                setApplicantsError('');

                const response = await axios.get(
                    `/api/applications/job/${id}`,
                    { withCredentials: true }
                );

                if (!cancelled) {
                    setJobApplications(response.data.applications || []);
                    setCanViewApplicants(true);
                }
            } catch (error) {
                if (!cancelled) {
                    if (error.response?.status === 403) {
                        setCanViewApplicants(false);
                    } else {
                        setCanViewApplicants(false);
                        setApplicantsError(
                            error.response?.data?.message ||
                            'Failed to load applicants.'
                        );
                    }
                }
            } finally {
                if (!cancelled) {
                    setApplicantsLoading(false);
                }
            }
        };

        fetchJobApplicants();

        return () => {
            cancelled = true;
        };
    }, [id, job?._id, user?.role]);

    const handleApply = async () => {
        setApplyLoading(true);
        setApplyMessage('');
        setApplyError('');

        try {
            const response = await axios.post(
                `/api/applications/${id}`,
                {},
                { withCredentials: true }
            );

            setHasApplied(true);

            setApplyMessage(
                response.data.message ||
                'Application submitted successfully!'
            );
        } catch (error) {
            const message =
                error.response?.data?.message ||
                'Failed to submit application';

            setApplyError(message);

            if (error.response?.status === 409) {
                setHasApplied(true);
            }
        } finally {
            setApplyLoading(false);
        }
    };

    if (loading) {
        return (
            <div className="job-details-loading">
                <div className="job-details-spinner"></div>
                <p>Loading job details...</p>
            </div>
        );
    }

    if (error || !job) {
        return (
            <div className="job-details-page">
                <div className="job-details-error">
                    <h2>Unable to load job</h2>
                    <p>{error || 'Job not found'}</p>
                    <button onClick={() => navigate(-1)}>
                        Go Back
                    </button>
                </div>
            </div>
        );
    }

    const formatSalary = () => {
        if (job.salaryMin == null && job.salaryMax == null) {
            return 'Not specified';
        }

        const min = job.salaryMin != null
            ? `₹${job.salaryMin.toLocaleString('en-IN')}`
            : 'Not specified';

        const max = job.salaryMax != null
            ? `₹${job.salaryMax.toLocaleString('en-IN')}`
            : 'Not specified';

        return `${min} - ${max}`;
    };

    const deadlinePassed =
        job.deadline && new Date(job.deadline) < new Date();

    const canApply =
        job.status === 'active' && !deadlinePassed;

    return (
        <div className="job-details-page">
            <button
                className="job-back-button"
                onClick={() => navigate(-1)}
            >
                <span>←</span> Back to Jobs
            </button>

            <div className="job-details-container">

                <div className="job-details-header">
                    <div className="job-details-heading">
                        <span className="job-details-eyebrow">
                            JOB OPPORTUNITY
                        </span>

                        <h1>{job.title}</h1>

                        <h3>{job.company?.companyName}</h3>
                    </div>

                    <span className={`job-details-status ${job.status}`}>
                        {job.status}
                    </span>
                </div>

                <div className="job-details-meta">
                    <div>
                        <span>Location</span>
                        <strong>⌖ {job.location}</strong>
                    </div>

                    <div>
                        <span>Job Type</span>
                        <strong>{job.jobType}</strong>
                    </div>

                    <div>
                        <span>Experience</span>
                        <strong>{job.experienceLevel}</strong>
                    </div>

                    <div>
                        <span>Salary</span>
                        <strong>{formatSalary()}</strong>
                    </div>
                </div>

                <section className="job-details-section">
                    <h2>Job Description</h2>
                    <p>{job.description}</p>
                </section>

                <section className="job-details-section">
                    <h2>Responsibilities</h2>
                    <p>{job.responsibilities}</p>
                </section>

                <section className="job-details-section">
                    <h2>Requirements</h2>
                    <p>{job.requirements}</p>
                </section>

                <section className="job-details-section">
                    <h2>Required Skills</h2>

                    <div className="job-details-skills">
                        {job.skills?.length > 0 ? (
                            job.skills.map((skill, index) => (
                                <span key={index}>{skill}</span>
                            ))
                        ) : (
                            <p>No specific skills listed.</p>
                        )}
                    </div>
                </section>

                <section className="job-details-section">
                    <h2>Application Deadline</h2>
                    <p>
                        {job.deadline
                            ? new Date(job.deadline).toLocaleDateString('en-IN')
                            : 'No deadline specified'}
                    </p>
                </section>

                <section className="job-details-section company-details">
                    <h2>About the Company</h2>

                    <p>
                        {job.company?.description ||
                            'No company description available.'}
                    </p>

                    {job.company?.location && (
                        <p>⌖ {job.company.location}</p>
                    )}

                    {job.company?.website && (
                        <a
                            href={job.company.website}
                            target="_blank"
                            rel="noreferrer"
                        >
                            Visit Company Website →
                        </a>
                    )}
                </section>

                {user?.role === 'jobseeker' && (
                    <div className="job-apply-section">
                        <div>
                            <h2>Interested in this position?</h2>
                            <p>
                                Submit your application and take the next step
                                in your career.
                            </p>
                        </div>

                        <button
                            className="job-apply-button"
                            onClick={handleApply}
                            disabled={
                                hasApplied ||
                                applyLoading ||
                                !canApply
                            }
                        >
                            {applyLoading
                                ? 'Applying...'
                                : hasApplied
                                    ? 'Already Applied'
                                    : !canApply
                                        ? 'Applications Closed'
                                        : 'Apply Now →'}
                        </button>

                        {applyMessage && (
                            <p className="job-apply-success">
                                {applyMessage}
                            </p>
                        )}

                        {applyError && (
                            <p className="job-apply-error">
                                {applyError}
                            </p>
                        )}
                    </div>
                )}

                {user?.role === 'company' && (
                    <p className="company-view-note">
                        You are viewing this job as a company account.
                    </p>
                )}

                {user?.role === 'company' && (
                    <>
                        {canViewApplicants && (
                            <section className="job-applicants-section">
                                <div className="job-applicants-header">
                                    <div>
                                        <span className="job-details-eyebrow">
                                            APPLICATIONS
                                        </span>
                                        <h2>Applicants for this Job</h2>
                                        <p>
                                            People who have applied for {job.title}
                                        </p>
                                    </div>

                                    {!applicantsLoading && (
                                        <span className="job-applicants-count">
                                            {jobApplications.length} Applicants
                                        </span>
                                    )}
                                </div>

                                {applicantsLoading ? (
                                    <p className="job-applicants-message">
                                        Loading applicants...
                                    </p>
                                ) : applicantsError ? (
                                    <p className="job-applicants-error">
                                        {applicantsError}
                                    </p>
                                ) : jobApplications.length === 0 ? (
                                    <div className="job-no-applicants">
                                        <h3>No applications yet</h3>
                                        <p>
                                            Applicants will appear here when
                                            someone applies for this job.
                                        </p>
                                    </div>
                                ) : (
                                    <div className="job-applicants-list">
                                        {jobApplications.map(application => (
                                            <ApplicationCard
                                                key={application._id}
                                                application={application}
                                            />
                                        ))}
                                    </div>
                                )}
                            </section>
                        )}

                        {!canViewApplicants && applicantsError && (
                            <p className="job-applicants-error">
                                {applicantsError}
                            </p>
                        )}
                    </>
                )}
            </div>
        </div>
    );
};

export default JobDetails;
