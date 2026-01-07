import React, { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import axios from 'axios';

// This page handles the logic for QR code login.
const QrLoginHandler = () => {
    const navigate = useNavigate();
    const location = useLocation();
    const [status, setStatus] = useState('Verifying QR code...');
    const [error, setError] = useState('');

    useEffect(() => {
        const params = new URLSearchParams(location.search);
        const token = params.get('token');

        if (!token) {
            setError('Invalid QR code link. No token found.');
            return;
        }

        const verifyToken = async () => {
            try {
                const res = await axios.post('/api/auth/qr-login', { token });
                localStorage.setItem('token', res.data.token);
                localStorage.setItem('role', 'student');
                
                setStatus('Login successful! Redirecting...');
                
                if (res.data.student.hasVoted) {
                    navigate('/results');
                } else {
                    navigate('/vote');
                }
            } catch (err) {
                setError(err.response?.data?.message || 'QR Login failed. The code may be invalid or expired.');
            }
        };

        verifyToken();
    }, [location, navigate]);

    return (
        <div className="card text-center">
            <h1 className="form-title">QR Code Login</h1>
            {error ? (
                <p className="message error-message">{error}</p>
            ) : (
                <p className="form-subtitle">{status}</p>
            )}
        </div>
    );
};

export default QrLoginHandler;