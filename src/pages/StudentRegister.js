import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate, Link } from 'react-router-dom';

function StudentRegister() {
    const [studentId, setStudentId] = useState('');
    const [password, setPassword] = useState('');
    const [message, setMessage] = useState('');
    const [error, setError] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setMessage('');
        setIsLoading(true);
        try {
            await axios.post('/api/auth/register', { studentId, password });
            setMessage("Registration successful! You will be redirected to login shortly.");
            setTimeout(() => {
                navigate('/login');
            }, 2000);
        } catch (err) {
            setError(err.response?.data?.message || "Registration failed. Make sure your ID was added by an admin.");
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="form-container">
            <style>{`
                /* Ensure all core styles from previous steps are available */
                :root {
                    --primary-color: #007bff;
                    --primary-hover: #0056b3;
                    --secondary-color: #f8f9fa;
                    --text-color: #212529;
                    --light-text-color: #6c757d;
                    --border-color: #dee2e6;
                    --success-color: #28a745;
                    --error-color: #dc3545;
                    --bg-color: #ffffff;
                    --font-family: 'Poppins', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, 'Helvetica Neue', sans-serif;
                    --shadow-light: 0 4px 12px rgba(0, 0, 0, 0.08);
                    --shadow-lift: 0 10px 30px rgba(0, 0, 0, 0.15);
                    --radius-xl: 16px;
                    --radius-lg: 12px;
                }

                /* --- Full Page Background Image Setup --- */
                body {
                    /* Placeholder for technical background image */
                    background-image: url('https://t3.ftcdn.net/jpg/05/27/14/72/360_F_527147254_oly8dgVuBi0KAY0KM96sxVdtaQw16jpM.jpg'); 
                    background-size: cover;
                    background-position: center;
                    background-attachment: fixed;
                    position: relative;
                    min-height: 100vh;
                    margin: 0;
                    display: flex; /* Helps center the content */
                    justify-content: center;
                    align-items: center;
                }

                /* --- Semi-Transparent Overlay for Contrast --- */
                /* This darkens the background image so the white form stands out */
                body::before {
                    content: '';
                    position: fixed;
                    top: 0;
                    left: 0;
                    width: 100%;
                    height: 100%;
                    background-color: rgba(0, 0, 0, 0.7); /* Stronger dark overlay for better text contrast */
                    z-index: -1; 
                }

                /* Re-applying form container styles with transparency */
                .form-container {
                    /* Use transparent white for the card background */
                    background: rgba(255, 255, 255, 0.95);
                    border-radius: var(--radius-xl);
                    padding: 3rem 2.5rem;
                    box-shadow: 0 15px 40px rgba(0, 0, 0, 0.4); /* Stronger shadow on dark background */
                    max-width: 480px;
                    /* Reset margin set by global CSS to allow flex centering */
                    margin: 2rem; 
                    border: 1px solid var(--border-color);
                    transition: box-shadow 0.3s ease, transform 0.3s ease;
                    z-index: 10;
                    /* Ensure content is centered in the viewport */
                    align-self: center; 
                }
                
                .form-container:hover {
                    transform: translateY(-5px);
                    box-shadow: 0 20px 50px rgba(0, 123, 255, 0.4);
                }

                /* Ensure the button primary color is properly defined */
                .btn-primary {
                    background-color: var(--primary-color);
                    color: white;
                    box-shadow: 0 8px 20px rgba(0, 123, 255, 0.3);
                    transition: all 0.3s cubic-bezier(0.25, 0.8, 0.25, 1);
                }

                .btn-primary:hover {
                    background-color: var(--primary-hover);
                    box-shadow: 0 15px 35px rgba(0, 123, 255, 0.45);
                    transform: translateY(-4px);
                }

                /* Mobile adjustment to ensure the form is always visible */
                @media (max-width: 500px) {
                    .form-container {
                        margin: 1rem;
                        max-width: 95%;
                        padding: 2rem 1.5rem;
                    }
                }
            `}</style>
            <h1 className="form-title">Student Registration</h1>
            <p className="form-subtitle">Set your password to activate your account</p>

            <form onSubmit={handleSubmit}>
                {error && <p className="message error-message">{error}</p>}
                {message && <p className="message success-message">{message}</p>}
                <div className="form-group">
                    <label htmlFor="studentId">Student ID</label>
                    <input
                        type="text"
                        id="studentId"
                        placeholder="The ID provided by the admin"
                        value={studentId}
                        onChange={(e) => setStudentId(e.target.value)}
                        required
                    />
                </div>
                <div className="form-group">
                    <label htmlFor="password">Set Your Password</label>
                    <input
                        type="password"
                        id="password"
                        placeholder="Choose a secure password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                    />
                </div>
                <button type="submit" className="btn btn-primary" disabled={isLoading}>
                    {isLoading ? 'Registering...' : 'Register'}
                </button>
            </form>

            <div className="mt-4 text-center">
                <p>Already have an account? <Link to="/login" className="link">Login Here</Link></p>
                <Link to="/" className="link">← Back to Home</Link>
            </div>
        </div>
    );
}

export default StudentRegister;