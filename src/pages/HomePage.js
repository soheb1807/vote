import React from 'react';
import { Link } from 'react-router-dom';

function HomePage() {
    return (
        <div className="homepage-container">
            {/* CSS for HomePage - embedded for simplicity, typically in a separate CSS file */}
            <style>{`
                /* Applying a fresh, subtle gradient background to the body */
                body {
                    font-family: var(--font-family);
                    color: var(--text-color);
                    line-height: 1.6;
                    min-height: 100vh;
                    
                    /* --- Background Image Setup --- */
                    /* NOTE: The provided Google URL is a redirect link and won't work directly here. 
                       Please replace the placeholder URL with the direct link to your image source. */
                    background-image: url('https://quodem.com/wp-content/uploads/2019/10/Voto-electr%C3%B3nico.jpeg'); 
                    background-size: cover;
                    background-position: center;
                    background-attachment: fixed; /* Ensures image doesn't scroll with content */
                    position: relative;
                }

                /* --- Semi-Transparent Overlay for Readability --- */
                /* This darkens the background image so the white card stands out */
                body::before {
                    content: '';
                    position: fixed;
                    top: 0;
                    left: 0;
                    width: 100%;
                    height: 100%;
                    background-color: rgba(0, 0, 0, 0.5); /* 50% Black overlay */
                    z-index: -1; 
                }
                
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


                .homepage-container {
                    /* Semi-transparent white background for the card */
                    background: rgba(255, 255, 255, 0.95);
                    border-radius: var(--radius-xl);
                    padding: clamp(3rem, 6vw, 4rem);
                    box-shadow: var(--shadow-lift);
                    max-width: 580px;
                    margin: 8rem auto;
                    border: 1px solid var(--border-color);
                    text-align: center;
                    overflow: hidden;
                    transition: all 0.3s ease;
                    animation: cardFadeIn 0.8s ease-out forwards;
                    position: relative; /* Ensures card is above the dark overlay */
                    z-index: 10;
                }
                .homepage-container:hover {
                    box-shadow: 0 15px 40px rgba(0, 123, 255, 0.2);
                    transform: translateY(-5px);
                }

                @keyframes cardFadeIn {
                    from { opacity: 0; transform: translateY(30px) scale(0.95); }
                    to { opacity: 1; transform: translateY(0) scale(1); }
                }

                /* --- Logo Visibility Fix & Enhanced Animation --- */
                .logo-animation {
                    display: inline-block;
                    font-size: clamp(3rem, 8vw, 4.5rem);
                    font-weight: 800;
                    color: var(--primary-color);
                    margin-bottom: 0.5rem;
                    position: relative;
                    opacity: 1; 
                    transform: scale(0.9);
                    animation: logoScaleIn 0.7s cubic-bezier(0.175, 0.885, 0.32, 1.275) forwards;
                    animation-delay: 0.2s;
                }
                @keyframes logoScaleIn {
                    to { transform: scale(1); }
                }

                .logo-animation span {
                    display: inline-block;
                    transform-origin: bottom;
                    transform: scale(0);
                    animation: bounceIn 0.5s cubic-bezier(0.68, -0.55, 0.265, 1.55) forwards;
                    opacity: 0; 
                }
                
                /* Staggered Bounce */
                .logo-animation span:nth-child(1) { animation-delay: 0.3s; }
                .logo-animation span:nth-child(2) { animation-delay: 0.35s; }
                .logo-animation span:nth-child(3) { animation-delay: 0.4s; }
                .logo-animation span:nth-child(4) { animation-delay: 0.45s; }
                .logo-animation span:nth-child(5) { animation-delay: 0.5s; }
                .logo-animation span:nth-child(6) { animation-delay: 0.55s; }
                .logo-animation span:nth-child(7) { animation-delay: 0.6s; }
                
                @keyframes bounceIn {
                    0% { transform: scale(0); opacity: 0; }
                    60% { transform: scale(1.1); opacity: 1; }
                    100% { transform: scale(1); opacity: 1; }
                }


                .homepage-title {
                    font-size: clamp(2rem, 5vw, 2.8rem);
                    font-weight: 700;
                    color: var(--text-color);
                    margin-bottom: 0.75rem;
                    animation: fadeInDown 0.6s ease-out forwards;
                    animation-delay: 0.8s;
                    opacity: 0;
                }

                .homepage-subtitle {
                    font-size: clamp(1rem, 2.5vw, 1.2rem);
                    color: var(--light-text-color);
                    margin-bottom: 2.5rem;
                    animation: fadeInDown 0.6s ease-out forwards;
                    animation-delay: 1s;
                    opacity: 0;
                }

                @keyframes fadeInDown {
                    from { opacity: 0; transform: translateY(-20px); }
                    to { opacity: 1; transform: translateY(0); }
                }

                .button-group {
                    display: flex;
                    flex-direction: column;
                    gap: 1.25rem;
                    margin-top: 2rem;
                }

                .button-group .btn {
                    animation: fadeInRight 0.6s ease-out forwards;
                    opacity: 0;
                }
                .button-group .btn:nth-child(1) { animation-delay: 1.2s; }
                .button-group .btn:nth-child(2) { animation-delay: 1.4s; }

                @keyframes fadeInRight {
                    from { opacity: 0; transform: translateX(-20px); }
                    to { opacity: 1; transform: translateX(0); }
                }

                .homepage-link-wrapper {
                    margin-top: 2rem;
                    animation: fadeInUp 0.6s ease-out forwards;
                    animation-delay: 1.6s;
                    opacity: 0;
                }

                @keyframes fadeInUp {
                    from { opacity: 0; transform: translateY(20px); }
                    to { opacity: 1; transform: translateY(0); }
                }

                /* Mobile Responsiveness */
                @media (max-width: 576px) {
                    .homepage-container {
                        margin: 4rem 1rem;
                        padding: 2.5rem 1.5rem;
                        max-width: 95%;
                        transform: none !important;
                    }
                    .homepage-container:hover {
                        transform: none !important;
                    }
                    .logo-animation {
                        font-size: clamp(2.5rem, 10vw, 3.5rem);
                    }
                    .homepage-title {
                        font-size: clamp(1.8rem, 5vw, 2.2rem);
                    }
                }
            `}</style>

            {/* VeriVote Logo - Animated (Now more robust) */}
            <h1 className="logo-animation">
                <span>V</span><span>e</span><span>r</span><span>i</span><span>V</span><span>o</span><span>t</span><span>e</span>
            </h1>

            <p className="homepage-title">Online Voting System</p>
            <p className="homepage-subtitle">A transparent system designed for fairness and trust, where every vote is securely counted.</p>

            <div className="button-group">
                <Link to="/login" className="btn btn-primary">Student Login / Register</Link>
                <Link to="/admin-login" className="btn btn-secondary">Admin Login</Link>
            </div>
             <div className="homepage-link-wrapper">
                <Link to="/results" className="link">View Live Election Results</Link>
            </div>
        </div>
    );
}

export default HomePage;
