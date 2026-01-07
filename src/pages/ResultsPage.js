import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Bar } from 'react-chartjs-2';
import {
    Chart as ChartJS,
    CategoryScale,
    LinearScale,
    BarElement,
    Title,
    Tooltip,
    Legend,
} from 'chart.js';
import { Link } from 'react-router-dom';

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

const ResultsPage = () => {
    const [results, setResults] = useState(null);       // For final results
    const [liveResults, setLiveResults] = useState(null); // For live results
    const [showFinal, setShowFinal] = useState(false);  // Flag to switch
    const [error, setError] = useState('');

    // Poll live results every 30 seconds
    useEffect(() => {
        const fetchLiveResults = async () => {
            try {
                const res = await axios.get('/api/public/live-results');
                setLiveResults(res.data);
                if (res.data.electionStatus?.resultsDeclared) {
                    setShowFinal(true);  // Switch to final results view
                }
            } catch (err) {
                setError(err.response?.data?.message || 'Could not fetch live results.');
            }
        };
        fetchLiveResults();
        const interval = setInterval(fetchLiveResults, 30000); // 30 seconds
        return () => clearInterval(interval);
    }, []);

    // Fetch final declared results once ready
    useEffect(() => {
        if (!showFinal) return;
        const fetchFinalResults = async () => {
            try {
                const res = await axios.get('/api/public/results');
                setResults(res.data);
            } catch (err) {
                setError(err.response?.data?.message || 'Could not fetch final results.');
            }
        };
        fetchFinalResults();
    }, [showFinal]);

    // Determine which results to display
    const displayResults = showFinal ? results : liveResults;

    const chartData = {
        labels: displayResults?.candidates?.map((c) => c.name) || [],
        datasets: [
            {
                label: 'Votes Received',
                data: displayResults?.candidates?.map((c) => c.votes) || [],
                backgroundColor: 'rgba(74, 144, 226, 0.6)',
                borderColor: 'rgba(74, 144, 226, 1)',
                borderWidth: 1,
            },
        ],
    };

    const chartOptions = {
        responsive: true,
        plugins: {
            legend: { position: 'top' },
            title: { display: true, text: showFinal ? 'Final Election Results' : 'Live Election Results' },
        },
        scales: {
            y: {
                beginAtZero: true,
                ticks: {
                    stepSize: 1,
                },
            },
        },
    };

    if (error) {
        return (
            <div className="card text-center">
                <h1 className="form-title">Results Not Available</h1>
                <p className="form-subtitle">{error}</p>
                <Link to="/" className="btn btn-primary">Back to Home</Link>
            </div>
        );
    }

    if (!displayResults) {
        return (
            <div className="card text-center">
                <p>Loading results...</p>
            </div>
        );
    }

    return (
        <div className="card" style={{ maxWidth: '800px' }}>
            <h1 className="form-title">{showFinal ? 'Final Election Results' : 'Live Election Results'}</h1>

            {showFinal && results?.winner ? (
                <div className="message success-message">
                    <strong>Winner: {results.winner.name}</strong> from the {results.winner.party} party with {results.winner.votes} votes!
                </div>
            ) : (
                !showFinal && <p className="form-subtitle">Election underway: current vote counts below.</p>
            )}

            <Bar options={chartOptions} data={chartData} />

            <div className="mt-4 text-center">
                <Link to="/" className="link">← Back to Home</Link>
            </div>
        </div>
    );
};

export default ResultsPage;
