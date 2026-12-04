
import { createContext, useState, useEffect } from 'react';
import axios from 'axios';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {

    const [user, setUser] = useState(null);
    const [isAuthenticated, setIsAuthenticated] = useState(false);
    const [loading, setLoading] = useState(true);

    const [company, setCompany] = useState(null);
    const [hasCompany, setHasCompany] = useState(false);

    // GET COMPANY PROFILE
    const refreshCompanyProfile = async () => {
        try {
            const response = await axios.get('/api/company/me', {
                withCredentials: true
            });

            setCompany(response.data.company);
            setHasCompany(true);

        } catch (error) {
            if (error.response?.status === 404) {
                setCompany(null);
                setHasCompany(false);
            } else {
                console.error('Failed to fetch company profile:', error);
            }
        }
    };

    // CHECK AUTHENTICATION
    const authenticate = async () => {
        try {
            const response = await axios.get('/api/user/me', {
                withCredentials: true
            });

            const currentUser = response.data.user;

            setUser(currentUser);
            setIsAuthenticated(true);

            if (currentUser.role === 'company') {
                await refreshCompanyProfile();
            } else {
                setCompany(null);
                setHasCompany(false);
            }

        } catch (error) {
            setUser(null);
            setIsAuthenticated(false);
            setCompany(null);
            setHasCompany(false);

        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        authenticate();
    }, []);

    // LOGIN
    const login = async (userData) => {
        setUser(userData);
        setIsAuthenticated(true);

        if (userData.role === 'company') {
            await refreshCompanyProfile();
        } else {
            setCompany(null);
            setHasCompany(false);
        }
    };

    // LOGOUT
    const logout = async () => {
        try {
            await axios.post('/api/user/logout', {}, {
                withCredentials: true
            });
        } catch (error) {
            console.error('Logout failed:', error);
        } finally {
            setUser(null);
            setIsAuthenticated(false);
            setCompany(null);
            setHasCompany(false);
        }
    };

    return (
        <AuthContext.Provider
            value={{
                user,
                isAuthenticated,
                loading,
                company,
                hasCompany,
                login,
                logout,
                refreshCompanyProfile
            }}
        >
            {children}
        </AuthContext.Provider>
    );
};

export default AuthContext;
