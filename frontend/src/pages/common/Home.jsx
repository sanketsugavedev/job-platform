
import { useContext, useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import AuthContext from '../../context/AuthContext';
import './Home.css';

const Home = () => {
    const { user, loading: authLoading } = useContext(AuthContext);

    const [jobs, setJobs] = useState([]);
    const [candidates, setCandidates] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    const navigate = useNavigate();

    useEffect(() => {
        if (authLoading) return;

        const fetchHomeData = async () => {
            try {
                setLoading(true);
                setError('');

                if (user?.role === 'jobseeker') {
                    const response = await axios.get('/api/jobs');
                    setJobs((response.data.jobs || []).slice(0, 6));
                }

                if (user?.role === 'company') {
                    const response = await axios.get('/api/jobseeker', {
                        withCredentials: true
                    });

                    setCandidates((response.data.profiles || []).slice(0, 6));
                }
            } catch (error) {
                setError(
                    error.response?.data?.message ||
                    'Something went wrong while loading data'
                );
            } finally {
                setLoading(false);
            }
        };

        fetchHomeData();
    }, [user, authLoading]);

    if (authLoading || loading) {
        return (
            <div className="home-loading">
                <div className="home-spinner"></div>
                <p>Preparing your dashboard...</p>
            </div>
        );
    }

    if (!user) {
        return (
            <div className="home-page">
                <section className="home-hero guest-hero">
                    <div className="hero-content">
                        <span className="hero-eyebrow">
                            YOUR NEXT CHAPTER STARTS HERE
                        </span>

                        <h1>
                            Find the opportunity
                            <span> you've been looking for.</span>
                        </h1>

                        <p>
                            Connect with companies, discover meaningful
                            opportunities, and take the next step in your career.
                        </p>

                        <div className="hero-actions">
                            <Link to="/register" className="home-btn">
                                Get Started <span>→</span>
                            </Link>

                            <Link to="/jobs" className="home-btn secondary">
                                Browse Jobs
                            </Link>
                        </div>
                    </div>

                    <div className="hero-decoration">
                        <div className="hero-decoration-circle"></div>
                        <div className="hero-decoration-card">
                            <span className="decoration-icon">✦</span>
                            <div>
                                <strong>New opportunities</strong>
                                <p>Your next move starts here</p>
                            </div>
                        </div>
                    </div>
                </section>

                <section className="home-intro">
                    <h2>A better way to move forward</h2>
                    <p>
                        Whether you're searching for your next role or looking
                        for the right talent, CareerOrbit brings both sides together.
                    </p>
                </section>
            </div>
        );
    }

    return (
        <div className="home-page">

            {error && <p className="home-error">{error}</p>}

            {user.role === 'jobseeker' && (
                <>
                    <section className="home-hero dashboard-hero">
                        <div className="hero-content">
                            <span className="hero-eyebrow">
                                YOUR CAREER JOURNEY
                            </span>

                            <h1>
                                Ready for your
                                <span> next opportunity?</span>
                            </h1>

                            <p>
                                Explore opportunities from companies looking
                                for talented people like you.
                            </p>

                            <Link to="/jobs" className="home-btn">
                                Explore All Jobs <span>→</span>
                            </Link>
                        </div>
                    </section>

                    <section className="home-section">
                        <div className="home-section-header">
                            <div>
                                <span className="section-eyebrow">EXPLORE</span>
                                <h2>Latest Jobs</h2>
                                <p>Recently posted opportunities</p>
                            </div>

                            <Link to="/jobs" className="view-all-link">
                                View All Jobs <span>→</span>
                            </Link>
                        </div>

                        {jobs.length === 0 ? (
                            <div className="home-empty">
                                <span className="empty-icon">⌕</span>
                                <h3>No jobs available yet</h3>
                                <p>
                                    Check back later for new opportunities.
                                </p>
                            </div>
                        ) : (
                            <div className="home-jobs-grid">
                                {jobs.map(job => (
                                    <div
                                        className="home-job-card"
                                        key={job._id}
                                        onClick={() => navigate(`/jobs/${job._id}`)}
                                        role="button"
                                        tabIndex={0}
                                        onKeyDown={(event) => {
                                            if (event.key === 'Enter' || event.key === ' ') {
                                                event.preventDefault();
                                                navigate(`/jobs/${job._id}`);
                                            }
                                        }}
                                    >
                                        <div className="job-card-top">
                                            <div className="job-card-icon">
                                                {job.company?.companyName?.charAt(0)?.toUpperCase() || 'C'}
                                            </div>

                                            <span className="job-card-type">
                                                {job.jobType}
                                            </span>
                                        </div>

                                        <h3>{job.title}</h3>

                                        <p className="home-company-name">
                                            {job.company?.companyName}
                                        </p>

                                        <div className="home-job-info">
                                            <span>⌖ {job.location}</span>
                                            <span>{job.experienceLevel}</span>
                                        </div>

                                        <p className="home-job-description">
                                            {job.description}
                                        </p>

                                        <div className="home-card-footer">
                                            <span className="home-card-link">
                                                View Details
                                            </span>
                                            <span className="card-arrow">→</span>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}
                    </section>
                </>
            )}

            {user.role === 'company' && (
                <>
                    <section className="home-hero dashboard-hero company-hero">
                        <div className="hero-content">
                            <span className="hero-eyebrow">
                                BUILD YOUR TEAM
                            </span>

                            <h1>
                                Find the right people
                                <span> for your company.</span>
                            </h1>

                            <p>
                                Discover skilled candidates, manage your job
                                listings, and connect with people who could
                                be a great fit for your team.
                            </p>

                            <Link to="/manage-jobs" className="home-btn">
                                Manage Your Jobs <span>→</span>
                            </Link>
                        </div>
                    </section>

                    <section className="home-section">
                        <div className="home-section-header">
                            <div>
                                <span className="section-eyebrow">TALENT POOL</span>
                                <h2>Discover Jobseekers</h2>
                                <p>
                                    Candidates who are open to new opportunities
                                </p>
                            </div>
                        </div>

                        {candidates.length === 0 ? (
                            <div className="home-empty">
                                <span className="empty-icon">⌕</span>
                                <h3>No candidates available</h3>
                                <p>
                                    There are no discoverable candidates right now.
                                </p>
                            </div>
                        ) : (
                            <div className="home-jobs-grid">
                                {candidates.map(candidate => (
                                    <div
                                        className="home-candidate-card"
                                        key={candidate._id}
                                    >
                                        <div className="candidate-card-top">
                                            <div className="candidate-avatar">
                                                {candidate.fullName?.charAt(0)?.toUpperCase() || 'J'}
                                            </div>

                                            <span className="candidate-availability">
                                                Open to opportunities
                                            </span>
                                        </div>

                                        <h3>{candidate.fullName}</h3>

                                        <p className="candidate-headline">
                                            {candidate.headline || 'Jobseeker'}
                                        </p>

                                        <div className="home-job-info">
                                            <span>⌖ {candidate.location}</span>
                                            <span>{candidate.experienceLevel}</span>
                                            <span>
                                                {candidate.yearsOfExperience} years experience
                                            </span>
                                        </div>

                                        <div className="candidate-skills">
                                            {candidate.skills?.slice(0, 5).map(
                                                (skill, index) => (
                                                    <span key={index}>{skill}</span>
                                                )
                                            )}
                                        </div>

                                        <p className="home-job-description">
                                            {candidate.summary || 'No summary provided.'}
                                        </p>
                                    </div>
                                ))}
                            </div>
                        )}
                    </section>
                </>
            )}

        </div>
    );
};

export default Home;
