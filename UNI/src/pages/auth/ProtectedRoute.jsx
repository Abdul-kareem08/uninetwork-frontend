import { useEffect, useState } from 'react';
import { Navigate } from 'react-router-dom';
import api from '../../api/axiosConfig'; // <--- Kagua path hii ilingane na pale axiosConfig.js ilipo

const ProtectedRoute = ({ children }) => {
    const [isAuthenticated, setIsAuthenticated] = useState(null); // null = bado inakagua

    useEffect(() => {
        api.get("/auth/me")
            .then(() => {
                setIsAuthenticated(true); // Session ipo hai kwenye Java!
            })
            .catch(() => {
                setIsAuthenticated(false); // Haja-login (401 Unauthorized)
            });
    }, []);

    // Wakati inasubiri jibu kutoka Java Backend
    if (isAuthenticated === null) {
        return (
            <div className="d-flex justify-content-center align-items-center vh-100">
                <div className="spinner-border text-primary" role="status">
                    <span className="visually-hidden">Inakagua ruhusa...</span>
                </div>
            </div>
        );
    }

    // Kama haja-login, mrudishe login
    if (!isAuthenticated) {
        return <Navigate to="/login" replace />;
    }

    // Kama ame-login, mruhusu aone StudentLayout na kurasa zake zote
    return children;
};

export default ProtectedRoute;
