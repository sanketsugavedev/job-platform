
import { BrowserRouter, Routes, Route } from 'react-router-dom';

import ProtectedRoute from './components/common/ProtectedRoute';
import GuestRoute from './components/common/guestRoute';

import Navbar from './components/common/Navbar';

import Register from './pages/common/Register';
import Login from './pages/common/Login';
import Home from './pages/common/Home';
import Jobs from './pages/common/Jobs';
import JobDetails from './pages/common/JobDetails';

import Dashboard from './pages/jobseeker/Dashboard';
import MyApplications from './pages/jobseeker/MyApplications';
import ApplicationDetails from './pages/jobseeker/ApplicationDetails';
import Profile from './pages/jobseeker/Profile';

import CompanyProfile from './pages/company/CompanyProfile';
import CompanyDashboard from './pages/company/Dashboard';
import CreateJob from './pages/company/CreateJob';
import Applicants from './pages/company/Applicants';
import ApplicantDetails from './pages/company/ApplicantDetails';

import './App.css';

function App() {
    return (
        <BrowserRouter>
            <Navbar />

            <Routes>
                {/* Home */}
                <Route path="/" element={<Home />} />

                {/* Authentication */}
                <Route
                    path="/login"
                    element={
                        <GuestRoute>
                            <Login />
                        </GuestRoute>
                    }
                />

                <Route
                    path="/register"
                    element={
                        <GuestRoute>
                            <Register mode="register" />
                        </GuestRoute>
                    }
                />

                {/* Jobseeker routes */}
                <Route
                    path="/my-dashboard"
                    element={
                        <ProtectedRoute allowedRoles={['jobseeker']}>
                            <Dashboard />
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/my-applications"
                    element={
                        <ProtectedRoute allowedRoles={['jobseeker']}>
                            <MyApplications />
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/my-applications/:id"
                    element={
                        <ProtectedRoute allowedRoles={['jobseeker']}>
                            <ApplicationDetails />
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/profile"
                    element={
                        <ProtectedRoute allowedRoles={['jobseeker']}>
                            <Profile />
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/edit-profile"
                    element={
                        <ProtectedRoute allowedRoles={['jobseeker']}>
                            <Register mode="edit" />
                        </ProtectedRoute>
                    }
                />

                {/* Company routes */}
                <Route
                    path="/company-dashboard"
                    element={
                        <ProtectedRoute allowedRoles={['company']}>
                            <CompanyDashboard />
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/CompanyProfile"
                    element={
                        <ProtectedRoute allowedRoles={['company']}>
                            <CompanyProfile />
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/edit-company-profile"
                    element={
                        <ProtectedRoute allowedRoles={['company']}>
                            <Register mode="edit" />
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/create-job"
                    element={
                        <ProtectedRoute allowedRoles={['company']}>
                            <CreateJob />
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/manage-jobs"
                    element={
                        <ProtectedRoute allowedRoles={['company']}>
                            <Jobs mode="mine" />
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/company-applicants"
                    element={
                        <ProtectedRoute allowedRoles={['company']}>
                            <Applicants />
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/company-applicants/:applicationId"
                    element={
                        <ProtectedRoute allowedRoles={['company']}>
                            <ApplicantDetails />
                        </ProtectedRoute>
                    }
                />

                {/* Public job routes */}
                <Route path="/jobs" element={<Jobs mode="all" />} />
                <Route path="/jobs/:id" element={<JobDetails />} />

            </Routes>
        </BrowserRouter>
    );
}

export default App;
