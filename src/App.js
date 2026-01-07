import React from 'react';
import { BrowserRouter as Router, Route, Routes, Navigate } from 'react-router-dom';
import './App.css';
// Import Pages (with correct capitalization)
import HomePage from './pages/HomePage';
import AdminLogin from './pages/AdminLogin';
import StudentLogin from './pages/StudentLogin';
import StudentRegister from './pages/StudentRegister';
import VotingPage from './pages/VotingPage';
import ResultsPage from './pages/ResultsPage';
import QrLoginHandler from './pages/QrLoginHandler';
import NotFound from './pages/NotFound';

// Import Components
import AdminDashboard from './components/AdminDashboard';
import Chatbot from './components/Chatbot';

const ProtectedRoute = ({ children, role }) => {
    const token = localStorage.getItem('token');
    const userRole = localStorage.getItem('role');
    if (!token || userRole !== role) {
        const redirectPath = role === 'admin' ? '/admin-login' : '/login';
        return <Navigate to={redirectPath} replace />;
    }
    return children;
};

const LayoutWithChatbot = ({ children }) => (
    <>
        {children}
        <Chatbot />
    </>
);

function App() {
    return (
        <Router>
            <div className="app-container">
                <Routes>
                    <Route path="/" element={<LayoutWithChatbot><HomePage /></LayoutWithChatbot>} />
                    <Route path="/login" element={<LayoutWithChatbot><StudentLogin /></LayoutWithChatbot>} />
                    <Route path="/register" element={<LayoutWithChatbot><StudentRegister /></LayoutWithChatbot>} />
                    <Route path="/qr-login" element={<LayoutWithChatbot><QrLoginHandler /></LayoutWithChatbot>} />
                    <Route path="/results" element={<LayoutWithChatbot><ResultsPage /></LayoutWithChatbot>} />
                    <Route path="/admin-login" element={<AdminLogin />} />
                    <Route
                        path="/admin/dashboard"
                        element={<ProtectedRoute role="admin"><AdminDashboard /></ProtectedRoute>}
                    />
                    <Route
                        path="/vote"
                        element={<ProtectedRoute role="student"><LayoutWithChatbot><VotingPage /></LayoutWithChatbot></ProtectedRoute>}
                    />
                    <Route path="*" element={<NotFound />} />
                </Routes>
            </div>
        </Router>
    );
}

export default App;