import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate, Link } from 'react-router-dom';

function AdminLogin() {
    const [adminId, setAdminId] = useState('admin');
    const [password, setPassword] = useState('adminpassword');
    const [error, setError] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setIsLoading(true);
        try {
            const res = await axios.post('/api/auth/admin-login', { adminId, password });
            localStorage.setItem('token', res.data.token);
            localStorage.setItem('role', 'admin');
            navigate('/admin/dashboard');
        } catch (err) {
            setError(err.response?.data?.message || "Login failed. Please check your credentials.");
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="form-container">
            <h1 className="form-title">Admin Login</h1>
            <p className="form-subtitle">Access the VeriVote control panel</p>

            <form onSubmit={handleSubmit}>
                {error && <p className="message error-message">{error}</p>}
                <div className="form-group">
                    <label htmlFor="adminId">Admin ID</label>
                    <input
                        type="text"
                        id="adminId"
                        value={adminId}
                        onChange={(e) => setAdminId(e.target.value)}
                        required
                    />
                </div>
                <div className="form-group">
                    <label htmlFor="password">Password</label>
                    <input
                        type="password"
                        id="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                    />
                </div>
                <button type="submit" className="btn btn-primary" disabled={isLoading}>
                    {isLoading ? 'Logging In...' : 'Login'}
                </button>
            </form>
            <div className="mt-4 text-center">
                <Link to="/" className="link">← Back to Home</Link>
            </div>
        </div>
    );
}

export default AdminLogin;