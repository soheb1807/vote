import React from 'react';
import { Link } from 'react-router-dom';

const NotFound = () => {
    return (
        <div className="card text-center">
            <h1 className="form-title" style={{ fontSize: '4rem', marginBottom: '1rem' }}>404</h1>
            <p className="form-subtitle" style={{ fontSize: '1.5rem' }}>Page Not Found</p>
            <p>The page you are looking for does not exist or has been moved.</p>
            <div className="mt-4">
                 <Link to="/" className="btn btn-primary">Go Back to Home</Link>
            </div>
        </div>
    );
};

export default NotFound;