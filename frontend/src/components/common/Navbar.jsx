
import { useContext, useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import AuthContext from '../../context/AuthContext';
import './Navbar.css';

const Navbar = () => {
    const { isAuthenticated, user, logout } = useContext(AuthContext);
    const [menuOpen, setMenuOpen] = useState(false);

    const closeMenu = () => setMenuOpen(false);

    const getNavClass = ({ isActive }) =>
        isActive ? 'nav-link active' : 'nav-link';

    const handleLogout = () => {
        closeMenu();
        logout();
    };

    return (
        <nav className="navbar">
            <div className="navbar-inner">
                <Link to="/" className="logo" onClick={closeMenu}>
                    <span className="logo-mark">C</span>
                    <span>Career<span className="logo-highlight">Orbit</span></span>
                </Link>

                <button
                    type="button"
                    className={`navbar-toggle ${menuOpen ? 'open' : ''}`}
                    onClick={() => setMenuOpen(prev => !prev)}
                    aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
                    aria-expanded={menuOpen}
                >
                    <span></span>
                    <span></span>
                    <span></span>
                </button>

                <div className={`nav-links ${menuOpen ? 'show' : ''}`}>
                    <NavLink to="/" end className={getNavClass} onClick={closeMenu}>
                        Home
                    </NavLink>

                    {isAuthenticated ? (
                        <>
                            {user?.role === 'jobseeker' ? (
                                <>
                                    <NavLink
                                        to="/my-dashboard"
                                        className={getNavClass}
                                        onClick={closeMenu}
                                    >
                                        Dashboard
                                    </NavLink>

                                    <NavLink
                                        to="/jobs"
                                        className={getNavClass}
                                        onClick={closeMenu}
                                    >
                                        Find Jobs
                                    </NavLink>

                                    <NavLink
                                        to="/my-applications"
                                        className={getNavClass}
                                        onClick={closeMenu}
                                    >
                                        My Applications
                                    </NavLink>

                                    <Link
                                        to="/profile"
                                        className="nav-user"
                                        onClick={closeMenu}
                                    >
                                        <span className="nav-user-avatar">
                                            {user?.username?.charAt(0).toUpperCase()}
                                        </span>
                                        <span>{user?.username}</span>
                                    </Link>
                                </>
                            ) : (
                                <>
                                    <NavLink
                                        to="/company-dashboard"
                                        className={getNavClass}
                                        onClick={closeMenu}
                                    >
                                        Dashboard
                                    </NavLink>

                                    <NavLink
                                        to="/manage-jobs"
                                        className={getNavClass}
                                        onClick={closeMenu}
                                    >
                                        Manage Jobs
                                    </NavLink>

                                    <NavLink
                                        to="/create-job"
                                        className="nav-create"
                                        onClick={closeMenu}
                                    >
                                        + Post a Job
                                    </NavLink>

                                    <Link
                                        to="/CompanyProfile"
                                        className="nav-user"
                                        onClick={closeMenu}
                                    >
                                        <span className="nav-user-avatar">
                                            {user?.username?.charAt(0).toUpperCase()}
                                        </span>
                                        <span>{user?.username}</span>
                                    </Link>
                                </>
                            )}

                            <button
                                type="button"
                                className="nav-logout"
                                onClick={handleLogout}
                            >
                                Logout
                            </button>
                        </>
                    ) : (
                        <>
                            <NavLink
                                to="/login"
                                className={getNavClass}
                                onClick={closeMenu}
                            >
                                Login
                            </NavLink>

                            <NavLink
                                to="/register"
                                className="nav-register"
                                onClick={closeMenu}
                            >
                                Get Started
                            </NavLink>
                        </>
                    )}
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
