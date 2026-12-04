import { useContext } from 'react';
import { Navigate } from 'react-router-dom';
import AuthContext from '../../context/AuthContext';

function GuestRoute({ children }) {

    const { isAuthenticated, loading } = useContext(AuthContext);

    if (loading) return <p>Loading...</p>;

    if (isAuthenticated) {
        return <Navigate to="/" replace />;
    }

    return children;
}

export default GuestRoute;