
import { useState, useContext } from 'react';
import axios from 'axios';
import { Link, useNavigate } from 'react-router-dom';
import AuthContext from '../../context/AuthContext';
import './Login.css';

const Login = () => {
    const { login } = useContext(AuthContext);

    const [formData, setFormData] = useState({
        email: '',
        password: ''
    });

    const [message, setMessage] = useState('');
    const [submitting, setSubmitting] = useState(false);
    const navigate = useNavigate();

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            setSubmitting(true);
            setMessage('');

            const response = await axios.post(
                '/api/user/login',
                formData,
                { withCredentials: true }
            );

            await login(response.data.user);

            setFormData({
                email: '',
                password: ''
            });

            if (response.data.user.role === 'jobseeker') {
                navigate('/my-dashboard');
            } else {
                navigate('/company-dashboard');
            }

        } catch (error) {
            setMessage(
                error.response?.data?.message || 'Login failed'
            );
        } finally {
            setSubmitting(false);
        }
    };

    return (
        <div className="login-page">

            <div className="login-decoration">
                <div className="login-decoration-circle"></div>
                <div className="login-decoration-circle second"></div>
            </div>

            <form className="login-form" onSubmit={handleSubmit}>

                <div className="login-brand">
                    <span className="login-brand-icon">C</span>
                    <span>CareerOrbit</span>
                </div>

                <div className="login-heading">
                    <span className="login-eyebrow">WELCOME BACK</span>
                    <h1>Sign in to your account</h1>
                    <p>
                        Continue your journey with CareerOrbit.
                    </p>
                </div>

                <div className="login-field">
                    <label htmlFor="login-email">Email Address</label>

                    <input
                        id="login-email"
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="you@example.com"
                        autoComplete="email"
                        required
                    />
                </div>

                <div className="login-field">
                    <label htmlFor="login-password">Password</label>

                    <input
                        id="login-password"
                        type="password"
                        name="password"
                        value={formData.password}
                        onChange={handleChange}
                        placeholder="Enter your password"
                        autoComplete="current-password"
                        required
                    />
                </div>

                <button
                    type="submit"
                    disabled={submitting}
                >
                    {submitting ? 'Signing In...' : 'Sign In'}
                    {!submitting && <span>→</span>}
                </button>

                {message && (
                    <p className="login-message" role="alert">
                        {message}
                    </p>
                )}

                <div className="login-footer">
                    <p>
                        Don't have an account?
                        <Link to="/register"> Create Account</Link>
                    </p>
                </div>

            </form>
        </div>
    );
};

export default Login;
