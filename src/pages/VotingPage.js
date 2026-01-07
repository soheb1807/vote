import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const VotingPage = () => {
    const [candidates, setCandidates] = useState([]);
    const [electionStatus, setElectionStatus] = useState(null);
    const [error, setError] = useState('');
    const [message, setMessage] = useState('');
    const navigate = useNavigate();

    useEffect(() => {
        const fetchData = async () => {
            try {
                // Fetch voting data (candidates and election status) in one call
                const res = await axios.get('/api/vote/data', {
                    headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
                });
                setCandidates(res.data.candidates);
                setElectionStatus(res.data.electionStatus);
            } catch (err) {
                setError('Could not fetch election data. Please try again later.');
            }
        };
        fetchData();
    }, []);

    const handleVote = async (candidateId) => {
        if (!window.confirm("Are you sure you want to cast your vote for this candidate? This action cannot be undone.")) return;
        try {
            await axios.post('/api/vote/cast', { candidateId }, {
                headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
            });
            setMessage('Your vote has been cast successfully! Redirecting to results...');
            setTimeout(() => navigate('/results'), 2000);
        } catch (err) {
            setError(err.response?.data?.message || 'An error occurred while casting your vote.');
        }
    };

    const handleLogout = () => {
        localStorage.removeItem('token');
        localStorage.removeItem('role');
        navigate('/login');
    };

    if (error) return <div className="card text-center"><p className="message error-message">{error}</p></div>;
    if (message) return <div className="card text-center"><p className="message success-message">{message}</p></div>;

    if (!electionStatus) {
        return <div className="card text-center"><p>Loading election status...</p></div>;
    }

    if (!electionStatus.isVotingOpen) {
        return (
            <div className="card text-center">
                <h1 className="form-title">Election Not Active</h1>
                <p className="form-subtitle">The voting period is currently closed. Please check back later or view the results.</p>
                <button onClick={() => navigate('/results')} className="btn btn-primary">View Results</button>
            </div>
        );
    }

    return (
        <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
                <h1 className="form-title" style={{ margin: 0 }}>Cast Your Vote</h1>
                <button onClick={handleLogout} className="btn btn-secondary">Logout</button>
            </div>
            <p className="form-subtitle">Select your preferred candidate from the list below.</p>
            <div className="candidates-grid">
                {candidates.map(candidate => (
                    <div key={candidate._id} className="candidate-card">
                        <h2 className="candidate-name">{candidate.name}</h2>
                        <p className="candidate-party">{candidate.party}</p> {/* <-- Shows candidate party */}
                        <button onClick={() => handleVote(candidate._id)} className="btn btn-primary">Vote</button>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default VotingPage;
