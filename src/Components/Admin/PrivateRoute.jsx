import React, { useEffect, useState } from 'react';
import { Navigate, useLocation } from 'react-router-dom';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'https://peccii.pust.ac.bd';

const PrivateRoute = ({ children }) => {
    const [isAuthenticated, setIsAuthenticated] = useState(null);
    const location = useLocation();

    useEffect(() => {
        const verifySession = async () => {
            try {
                const response = await fetch(`${API_BASE_URL}/api/admin/verify`, {
                    method: 'GET',
                    credentials: 'include',
                });

                if (response.ok) {
                    setIsAuthenticated(true);
                } else {
                    setIsAuthenticated(false);
                }
            } catch (error) {
                console.error('Session verification failed:', error);
                setIsAuthenticated(false);
            }
        };

        verifySession();
    }, []);

    // Show nothing (or a spinner) while checking authentication
    if (isAuthenticated === null) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-gray-50">
                <div className="flex flex-col items-center">
                    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#923330]"></div>
                    <p className="mt-4 text-gray-500 font-medium tracking-wide">Verifying Session...</p>
                </div>
            </div>
        );
    }

    if (!isAuthenticated) {
        console.log('[Frontend: PrivateRoute] Redirecting unauthorized user to login.');
        // Redirect to login but save the current location they were trying to go to
        return <Navigate to="/admin/login" state={{ from: location }} replace />;
    }

    return children;
};

export default PrivateRoute;
