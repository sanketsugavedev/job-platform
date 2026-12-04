
import { useState, useContext, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import AuthContext from '../../context/AuthContext';
import axios from 'axios';
import './Register.css';

const Register = ({ mode = 'register' }) => {
    const navigate = useNavigate();
    const { login, user } = useContext(AuthContext);

    const isEdit = mode === 'edit';

    const [formData, setFormData] = useState({
        username: '',
        email: '',
        password: '',
        role: 'jobseeker',

        // Company fields
        companyName: '',
        description: '',
        website: '',
        industry: '',
        location: '',
        companySize: '1-10',

        // Jobseeker fields
        fullName: '',
        phone: '',
        headline: '',
        summary: '',
        skills: '',
        experienceLevel: 'Fresher',
        yearsOfExperience: 0,
        education: '',
        isDiscoverable: false
    });

    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState('');

    // Fetch existing profile when editing
    useEffect(() => {
        if (!isEdit || !user) return;

        const fetchProfile = async () => {
            try {
                setLoading(true);

                if (user.role === 'company') {
                    const response = await axios.get('/api/company/me', {
                        withCredentials: true
                    });

                    const company = response.data.company || response.data;

                    setFormData(prev => ({
                        ...prev,
                        username: user.username || '',
                        email: user.email || '',
                        role: 'company',
                        companyName: company.companyName || '',
                        description: company.description || '',
                        website: company.website || '',
                        industry: company.industry || '',
                        location: company.location || '',
                        companySize: company.companySize || '1-10'
                    }));
                }

                if (user.role === 'jobseeker') {
                    const response = await axios.get('/api/jobseeker/me', {
                        withCredentials: true
                    });

                    const profile = response.data.profile || response.data;

                    setFormData(prev => ({
                        ...prev,
                        username: user.username || '',
                        email: user.email || '',
                        role: 'jobseeker',
                        fullName: profile.fullName || '',
                        phone: profile.phone || '',
                        location: profile.location || '',
                        headline: profile.headline || '',
                        summary: profile.summary || '',
                        skills: profile.skills?.join(', ') || '',
                        experienceLevel: profile.experienceLevel || 'Fresher',
                        yearsOfExperience: profile.yearsOfExperience ?? 0,
                        education: profile.education || '',
                        isDiscoverable: profile.isDiscoverable ?? false
                    }));
                }

            } catch (error) {
                setMessage(
                    error.response?.data?.message ||
                    'Failed to load profile information'
                );
            } finally {
                setLoading(false);
            }
        };

        fetchProfile();
    }, [isEdit, user]);

    const handleChange = (e) => {
        const { name, value, type, checked } = e.target;

        setFormData(prev => ({
            ...prev,
            [name]: type === 'checkbox' ? checked : value
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        setLoading(true);
        setMessage('');

        try {
            const skillsArray = formData.skills
                .split(',')
                .map(skill => skill.trim())
                .filter(Boolean);

            if (isEdit) {

                // UPDATE COMPANY PROFILE
                if (user.role === 'company') {
                    await axios.put(
                        '/api/company/me',
                        {
                            companyName: formData.companyName,
                            description: formData.description,
                            website: formData.website,
                            industry: formData.industry,
                            location: formData.location,
                            companySize: formData.companySize
                        },
                        { withCredentials: true }
                    );

                    setMessage('Company profile updated successfully!');
                    navigate('/CompanyProfile');
                }

                // UPDATE JOBSEEKER PROFILE
                else if (user.role === 'jobseeker') {
                    await axios.put(
                        '/api/jobseeker/me',
                        {
                            fullName: formData.fullName,
                            phone: formData.phone,
                            location: formData.location,
                            headline: formData.headline,
                            summary: formData.summary,
                            skills: skillsArray,
                            experienceLevel: formData.experienceLevel,
                            yearsOfExperience: Number(formData.yearsOfExperience),
                            education: formData.education,
                            isDiscoverable: formData.isDiscoverable
                        },
                        { withCredentials: true }
                    );

                    setMessage('Profile updated successfully!');
                    navigate('/profile');
                }

            } else {

                // 1. Create user account
                await axios.post(
                    '/api/user/register',
                    {
                        username: formData.username,
                        email: formData.email,
                        password: formData.password,
                        role: formData.role
                    }
                );

                // 2. Login user and set authentication cookie
                const loginResponse = await axios.post(
                    '/api/user/login',
                    {
                        email: formData.email,
                        password: formData.password
                    },
                    { withCredentials: true }
                );

                // 3. Create the appropriate profile
                if (formData.role === 'company') {
                    await axios.post(
                        '/api/company',
                        {
                            companyName: formData.companyName,
                            description: formData.description,
                            website: formData.website,
                            industry: formData.industry,
                            location: formData.location,
                            companySize: formData.companySize
                        },
                        { withCredentials: true }
                    );

                    // 4. Update AuthContext after profile creation
                    await login(loginResponse.data.user);

                    navigate('/company-dashboard');

                } else {
                    await axios.post(
                        '/api/jobseeker',
                        {
                            fullName: formData.fullName,
                            phone: formData.phone,
                            location: formData.location,
                            headline: formData.headline,
                            summary: formData.summary,
                            skills: skillsArray,
                            experienceLevel: formData.experienceLevel,
                            yearsOfExperience: Number(formData.yearsOfExperience),
                            education: formData.education
                        },
                        { withCredentials: true }
                    );

                    await login(loginResponse.data.user);

                    navigate('/my-dashboard');
                }
            }

        } catch (error) {
            setMessage(
                error.response?.data?.message ||
                (isEdit ? 'Profile update failed' : 'Registration failed')
            );
        } finally {
            setLoading(false);
        }
    };

    if (isEdit && loading && !formData.username) {
        return (
            <div className="register-page">
                <div className="register-loading">
                    <div className="register-spinner"></div>
                    <p>Loading your profile...</p>
                </div>
            </div>
        );
    }

    return (
        <div className="register-page">

            <div className="register-decoration">
                <div className="register-decoration-circle"></div>
            </div>

            <form className="register-form" onSubmit={handleSubmit}>

                {/* Header */}

                <div className="register-header">
                    <div className="register-brand">
                        <span className="register-brand-icon">C</span>
                        <span>CareerOrbit</span>
                    </div>

                    <span className="register-eyebrow">
                        {isEdit ? 'YOUR ACCOUNT' : 'GET STARTED'}
                    </span>

                    <h1>
                        {isEdit ? 'Edit Your Profile' : 'Create Your Account'}
                    </h1>

                    <p>
                        {isEdit
                            ? 'Keep your professional information up to date.'
                            : 'Join CareerOrbit and take the next step in your career.'}
                    </p>
                </div>

                {/* Common User Details */}

                <section className="register-section">
                    <div className="register-section-heading">
                        <span className="register-section-number">01</span>
                        <div>
                            <h3>Account Information</h3>
                            <p>Your basic account details</p>
                        </div>
                    </div>

                    <div className="register-grid">

                        <div className="register-field">
                            <label htmlFor="username">Username</label>
                            <input
                                id="username"
                                type="text"
                                name="username"
                                value={formData.username}
                                onChange={handleChange}
                                placeholder="Enter username"
                                required
                                disabled={isEdit}
                            />
                        </div>

                        <div className="register-field">
                            <label htmlFor="email">Email Address</label>
                            <input
                                id="email"
                                type="email"
                                name="email"
                                value={formData.email}
                                onChange={handleChange}
                                placeholder="Enter email address"
                                required
                                disabled={isEdit}
                            />
                        </div>

                        {!isEdit && (
                            <>
                                <div className="register-field">
                                    <label htmlFor="password">Password</label>
                                    <input
                                        id="password"
                                        type="password"
                                        name="password"
                                        value={formData.password}
                                        onChange={handleChange}
                                        placeholder="Create a password"
                                        required
                                        minLength="6"
                                        autoComplete="new-password"
                                    />
                                </div>

                                <div className="register-field">
                                    <label htmlFor="role">Account Type</label>
                                    <select
                                        id="role"
                                        name="role"
                                        value={formData.role}
                                        onChange={handleChange}
                                    >
                                        <option value="jobseeker">
                                            Job Seeker
                                        </option>
                                        <option value="company">
                                            Company / Recruiter
                                        </option>
                                    </select>
                                </div>
                            </>
                        )}

                    </div>
                </section>

                {/* Company Details */}

                {formData.role === 'company' && (
                    <section className="register-section">

                        <div className="register-section-heading">
                            <span className="register-section-number">02</span>
                            <div>
                                <h3>Company Details</h3>
                                <p>Tell us about your organization</p>
                            </div>
                        </div>

                        <div className="register-grid">

                            <div className="register-field">
                                <label htmlFor="companyName">Company Name</label>
                                <input
                                    id="companyName"
                                    type="text"
                                    name="companyName"
                                    value={formData.companyName}
                                    onChange={handleChange}
                                    placeholder="Enter company name"
                                    required
                                />
                            </div>

                            <div className="register-field">
                                <label htmlFor="industry">Industry</label>
                                <input
                                    id="industry"
                                    type="text"
                                    name="industry"
                                    value={formData.industry}
                                    onChange={handleChange}
                                    placeholder="e.g. Information Technology"
                                    required
                                />
                            </div>

                            <div className="register-field register-field-full">
                                <label htmlFor="description">
                                    Company Description
                                </label>
                                <textarea
                                    id="description"
                                    name="description"
                                    value={formData.description}
                                    onChange={handleChange}
                                    placeholder="Describe your company..."
                                    rows="4"
                                    required
                                />
                            </div>

                            <div className="register-field">
                                <label htmlFor="website">Website</label>
                                <input
                                    id="website"
                                    type="url"
                                    name="website"
                                    value={formData.website}
                                    onChange={handleChange}
                                    placeholder="https://example.com"
                                />
                            </div>

                            <div className="register-field">
                                <label htmlFor="company-location">Location</label>
                                <input
                                    id="company-location"
                                    type="text"
                                    name="location"
                                    value={formData.location}
                                    onChange={handleChange}
                                    placeholder="Company location"
                                    required
                                />
                            </div>

                            <div className="register-field">
                                <label htmlFor="companySize">Company Size</label>
                                <select
                                    id="companySize"
                                    name="companySize"
                                    value={formData.companySize}
                                    onChange={handleChange}
                                    required
                                >
                                    <option value="1-10">1-10 employees</option>
                                    <option value="11-50">11-50 employees</option>
                                    <option value="51-200">51-200 employees</option>
                                    <option value="201-500">201-500 employees</option>
                                    <option value="501-1000">501-1000 employees</option>
                                    <option value="1000+">1000+ employees</option>
                                </select>
                            </div>

                        </div>
                    </section>
                )}

                {/* Jobseeker Details */}

                {formData.role === 'jobseeker' && (
                    <section className="register-section">

                        <div className="register-section-heading">
                            <span className="register-section-number">02</span>
                            <div>
                                <h3>Professional Details</h3>
                                <p>Help companies understand your experience</p>
                            </div>
                        </div>

                        <div className="register-grid">

                            <div className="register-field">
                                <label htmlFor="fullName">Full Name</label>
                                <input
                                    id="fullName"
                                    type="text"
                                    name="fullName"
                                    value={formData.fullName}
                                    onChange={handleChange}
                                    placeholder="Enter your full name"
                                    required
                                />
                            </div>

                            <div className="register-field">
                                <label htmlFor="phone">Phone Number</label>
                                <input
                                    id="phone"
                                    type="tel"
                                    name="phone"
                                    value={formData.phone}
                                    onChange={handleChange}
                                    placeholder="Enter phone number"
                                />
                            </div>

                            <div className="register-field">
                                <label htmlFor="jobseeker-location">Location</label>
                                <input
                                    id="jobseeker-location"
                                    type="text"
                                    name="location"
                                    value={formData.location}
                                    onChange={handleChange}
                                    placeholder="e.g. Pune, Maharashtra"
                                    required
                                />
                            </div>

                            <div className="register-field">
                                <label htmlFor="headline">Professional Headline</label>
                                <input
                                    id="headline"
                                    type="text"
                                    name="headline"
                                    value={formData.headline}
                                    onChange={handleChange}
                                    placeholder="e.g. Full Stack Developer"
                                />
                            </div>

                            <div className="register-field register-field-full">
                                <label htmlFor="summary">Professional Summary</label>
                                <textarea
                                    id="summary"
                                    name="summary"
                                    value={formData.summary}
                                    onChange={handleChange}
                                    placeholder="Tell companies about yourself..."
                                    rows="4"
                                />
                            </div>

                            <div className="register-field register-field-full">
                                <label htmlFor="skills">Skills</label>
                                <input
                                    id="skills"
                                    type="text"
                                    name="skills"
                                    value={formData.skills}
                                    onChange={handleChange}
                                    placeholder="React, Node.js, MongoDB"
                                    required
                                />
                                <small>Separate each skill with a comma.</small>
                            </div>

                            <div className="register-field">
                                <label htmlFor="experienceLevel">
                                    Experience Level
                                </label>
                                <select
                                    id="experienceLevel"
                                    name="experienceLevel"
                                    value={formData.experienceLevel}
                                    onChange={handleChange}
                                    required
                                >
                                    <option value="Fresher">Fresher</option>
                                    <option value="Entry-level">Entry-level</option>
                                    <option value="Junior">Junior</option>
                                    <option value="Mid-level">Mid-level</option>
                                    <option value="Senior">Senior</option>
                                    <option value="Lead">Lead</option>
                                </select>
                            </div>

                            <div className="register-field">
                                <label htmlFor="yearsOfExperience">
                                    Years of Experience
                                </label>
                                <input
                                    id="yearsOfExperience"
                                    type="number"
                                    name="yearsOfExperience"
                                    value={formData.yearsOfExperience}
                                    onChange={handleChange}
                                    min="0"
                                    required
                                />
                            </div>

                            <div className="register-field register-field-full">
                                <label htmlFor="education">Education</label>
                                <input
                                    id="education"
                                    type="text"
                                    name="education"
                                    value={formData.education}
                                    onChange={handleChange}
                                    placeholder="e.g. B.Tech Computer Science"
                                />
                            </div>

                            {isEdit && (
                                <label className="register-discoverability">
                                    <input
                                        type="checkbox"
                                        name="isDiscoverable"
                                        checked={formData.isDiscoverable}
                                        onChange={handleChange}
                                    />

                                    <span>
                                        <strong>Make my profile discoverable</strong>
                                        <small>
                                            Allow companies to find your profile.
                                        </small>
                                    </span>
                                </label>
                            )}

                        </div>
                    </section>
                )}

                {/* Submit */}

                <div className="register-submit-area">
                    <button type="submit" disabled={loading}>
                        {loading
                            ? (isEdit ? 'Saving Changes...' : 'Creating Account...')
                            : (isEdit ? 'Save Changes' : 'Create Account')}

                        {!loading && <span>→</span>}
                    </button>

                    {message && (
                        <p className="register-message" role="alert">
                            {message}
                        </p>
                    )}

                    {!isEdit && (
                        <p className="register-login-link">
                            Already have an account?
                            <Link to="/login"> Sign In</Link>
                        </p>
                    )}
                </div>

            </form>
        </div>
    );
};

export default Register;
