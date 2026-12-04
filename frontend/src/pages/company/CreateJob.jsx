
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import './CreateJob.css';

const CreateJob = () => {
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        title: '',
        description: '',
        requirements: '',
        responsibilities: '',
        location: '',
        jobType: 'Full-time',
        experienceLevel: 'Entry-level',
        salaryMin: '',
        salaryMax: '',
        skills: '',
        deadline: ''
    });

    const [message, setMessage] = useState('');
    const [loading, setLoading] = useState(false);

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        setLoading(true);
        setMessage('');

        try {
            const jobData = {
                ...formData,
                skills: formData.skills
                    .split(',')
                    .map(skill => skill.trim())
                    .filter(Boolean),
                salaryMin: formData.salaryMin
                    ? Number(formData.salaryMin)
                    : undefined,
                salaryMax: formData.salaryMax
                    ? Number(formData.salaryMax)
                    : undefined
            };

            await axios.post('/api/jobs', jobData, {
                withCredentials: true
            });

            navigate('/company-dashboard');

        } catch (error) {
            setMessage(
                error.response?.data?.message || 'Failed to create job'
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="create-job-page">

            <form className="create-job-form" onSubmit={handleSubmit}>

                {/* Header */}

                <div className="create-job-header">
                    <span className="create-job-eyebrow">
                        COMPANY DASHBOARD
                    </span>

                    <h1>Post a New Job</h1>

                    <p>
                        Create a job listing and find the right talent
                        for your company.
                    </p>
                </div>

                {/* Basic Information */}

                <section className="create-job-section">

                    <div className="create-job-section-heading">
                        <span className="create-job-section-number">01</span>

                        <div>
                            <h2>Basic Information</h2>
                            <p>Start with the essential job details.</p>
                        </div>
                    </div>

                    <div className="create-job-grid">

                        <div className="create-job-field full-width">
                            <label htmlFor="title">Job Title</label>

                            <input
                                id="title"
                                type="text"
                                name="title"
                                value={formData.title}
                                onChange={handleChange}
                                placeholder="e.g. Frontend Developer"
                                required
                            />
                        </div>

                        <div className="create-job-field full-width">
                            <label htmlFor="description">
                                Job Description
                            </label>

                            <textarea
                                id="description"
                                name="description"
                                value={formData.description}
                                onChange={handleChange}
                                placeholder="Describe the role and what makes it interesting..."
                                rows="5"
                                required
                            />
                        </div>

                        <div className="create-job-field full-width">
                            <label htmlFor="responsibilities">
                                Responsibilities
                            </label>

                            <textarea
                                id="responsibilities"
                                name="responsibilities"
                                value={formData.responsibilities}
                                onChange={handleChange}
                                placeholder="What will the candidate be responsible for?"
                                rows="4"
                                required
                            />
                        </div>

                        <div className="create-job-field full-width">
                            <label htmlFor="requirements">
                                Requirements
                            </label>

                            <textarea
                                id="requirements"
                                name="requirements"
                                value={formData.requirements}
                                onChange={handleChange}
                                placeholder="What qualifications and experience are required?"
                                rows="4"
                                required
                            />
                        </div>

                    </div>
                </section>

                {/* Job Details */}

                <section className="create-job-section">

                    <div className="create-job-section-heading">
                        <span className="create-job-section-number">02</span>

                        <div>
                            <h2>Job Details</h2>
                            <p>Specify the type of opportunity.</p>
                        </div>
                    </div>

                    <div className="create-job-grid">

                        <div className="create-job-field">
                            <label htmlFor="location">Location</label>

                            <input
                                id="location"
                                type="text"
                                name="location"
                                value={formData.location}
                                onChange={handleChange}
                                placeholder="e.g. Mumbai, India / Remote"
                                required
                            />
                        </div>

                        <div className="create-job-field">
                            <label htmlFor="jobType">Job Type</label>

                            <select
                                id="jobType"
                                name="jobType"
                                value={formData.jobType}
                                onChange={handleChange}
                            >
                                <option value="Full-time">Full-time</option>
                                <option value="Part-time">Part-time</option>
                                <option value="Contract">Contract</option>
                                <option value="Internship">Internship</option>
                                <option value="Freelance">Freelance</option>
                            </select>
                        </div>

                        <div className="create-job-field">
                            <label htmlFor="experienceLevel">
                                Experience Level
                            </label>

                            <select
                                id="experienceLevel"
                                name="experienceLevel"
                                value={formData.experienceLevel}
                                onChange={handleChange}
                            >
                                <option value="Entry-level">Entry-level</option>
                                <option value="Junior">Junior</option>
                                <option value="Mid-level">Mid-level</option>
                                <option value="Senior">Senior</option>
                                <option value="Lead">Lead</option>
                            </select>
                        </div>

                        <div className="create-job-field">
                            <label htmlFor="skills">Required Skills</label>

                            <input
                                id="skills"
                                type="text"
                                name="skills"
                                value={formData.skills}
                                onChange={handleChange}
                                placeholder="React, Node.js, MongoDB"
                            />

                            <small>Separate skills with commas.</small>
                        </div>

                    </div>
                </section>

                {/* Salary Information */}

                <section className="create-job-section">

                    <div className="create-job-section-heading">
                        <span className="create-job-section-number">03</span>

                        <div>
                            <h2>Salary & Deadline</h2>
                            <p>Provide compensation and application details.</p>
                        </div>
                    </div>

                    <div className="create-job-grid">

                        <div className="create-job-field">
                            <label htmlFor="salaryMin">
                                Minimum Annual Salary (₹)
                            </label>

                            <input
                                id="salaryMin"
                                type="number"
                                name="salaryMin"
                                value={formData.salaryMin}
                                onChange={handleChange}
                                placeholder="e.g. 300000"
                                min="0"
                            />
                        </div>

                        <div className="create-job-field">
                            <label htmlFor="salaryMax">
                                Maximum Annual Salary (₹)
                            </label>

                            <input
                                id="salaryMax"
                                type="number"
                                name="salaryMax"
                                value={formData.salaryMax}
                                onChange={handleChange}
                                placeholder="e.g. 600000"
                                min="0"
                            />
                        </div>

                        <div className="create-job-field">
                            <label htmlFor="deadline">
                                Application Deadline
                            </label>

                            <input
                                id="deadline"
                                type="date"
                                name="deadline"
                                value={formData.deadline}
                                onChange={handleChange}
                                min={new Date().toISOString().split('T')[0]}
                            />

                            <small>Leave empty if there is no deadline.</small>
                        </div>

                    </div>
                </section>

                {/* Submit */}

                <div className="create-job-submit-area">

                    {message && (
                        <p className="create-job-message" role="alert">
                            {message}
                        </p>
                    )}

                    <button
                        type="submit"
                        className="create-job-btn"
                        disabled={loading}
                    >
                        {loading ? 'Publishing Job...' : 'Publish Job'}
                        {!loading && <span>→</span>}
                    </button>

                    <p className="create-job-note">
                        Review your job details before publishing.
                    </p>

                </div>

            </form>
        </div>
    );
};

export default CreateJob;
