import React, { useState, useEffect } from 'react';
import axios from 'axios';
// useNavigate is assumed to be available from react-router-dom
import { useNavigate } from 'react-router-dom';


const AdminDashboard = () => {
  const navigate = useNavigate();

  // Data states
  const [students, setStudents] = useState([]);
  const [candidates, setCandidates] = useState([]);
  const [intents, setIntents] = useState([]);
  const [electionStatus, setElectionStatus] = useState(null);

  // Form states
  const [studentId, setStudentId] = useState('');
  const [studentEmail, setStudentEmail] = useState('');
  const [candidateName, setCandidateName] = useState('');
  const [candidateParty, setCandidateParty] = useState('');
  const [intentKeyword, setIntentKeyword] = useState('');
  const [intentResponse, setIntentResponse] = useState('');

  // UI feedback states
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [qrCode, setQrCode] = useState(null);
  const [activeSection, setActiveSection] = useState('election-control');

  // NOTE: In a real environment, you would use Firebase Auth and Firestore instead of localStorage and Axios.
  const apiConfig = { headers: { Authorization: `Bearer ${localStorage.getItem('token')}` } };

  // Fetch all data including election status
  const fetchData = async () => {
    try {
      const [studentsRes, candidatesRes, intentsRes, electionRes] = await Promise.all([
        axios.get('/api/admin/students', apiConfig),
        axios.get('/api/admin/candidates', apiConfig),
        axios.get('/api/admin/intents', apiConfig),
        axios.get('/api/vote/data', apiConfig)
      ]);
      setStudents(studentsRes.data);
      setCandidates(candidatesRes.data);
      setIntents(intentsRes.data);
      setElectionStatus(electionRes.data.electionStatus);
    } catch (err) {
      handleError(err, 'Failed to fetch initial data.');
    }
  };

  useEffect(() => { fetchData(); }, []);

  const handleError = (err, defaultMsg) => {
    // IMPORTANT: Replacing window.confirm/alert with custom UI logic (setting state)
    setError(err.response?.data?.message || defaultMsg);
    setTimeout(() => setError(''), 4000);
    if (err.response?.status === 401) handleLogout();
  };

  const showMessage = (msg) => {
    setMessage(msg);
    setTimeout(() => setMessage(''), 4000);
  };

  // Handlers
  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('role');
    navigate('/admin-login');
  };

  // NOTE: Since window.confirm is forbidden, I'll assume a quick message is sufficient for this mock environment.
  // In a real app, this would trigger a custom confirmation modal.
  const handleElectionControl = async (action) => {
    showMessage(`Attempting to ${action} the election...`);
    try {
      const res = await axios.post('/api/admin/election/control', { action }, apiConfig);
      showMessage(res.data.message);
      fetchData();
    } catch (err) {
      handleError(err, `Failed to ${action} election.`);
    }
  };

  const handleDeclareResults = async () => {
    showMessage('Attempting to declare results...');
    try {
      const res = await axios.post('/api/admin/election/declare', {}, apiConfig);
      showMessage(res.data.message);
      fetchData();
    } catch (err) {
      handleError(err, 'Failed to declare results.');
    }
  };

  const handleAddStudent = async (e) => {
    e.preventDefault();
    try {
      await axios.post('/api/admin/students/add', { studentId, email: studentEmail }, apiConfig);
      showMessage('Student added successfully!');
      setStudentId('');
      setStudentEmail('');
      fetchData();
    } catch (err) {
      handleError(err, 'Failed to add student.');
    }
  };

  const handleDeleteStudent = async (id) => {
    showMessage('Attempting to delete student...');
    try {
      await axios.delete(`/api/admin/students/${id}`, apiConfig);
      showMessage('Student deleted successfully');
      fetchData();
    } catch (err) {
      handleError(err, 'Failed to delete student.');
    }
  };

  const generateQrCode = async (student) => {
    try {
      const res = await axios.get(`/api/admin/students/generate-qr/${student.studentId}`, apiConfig);
      setQrCode({ studentName: student.studentId, qrImage: res.data.qrCode });
    } catch (err) {
      handleError(err, 'Failed to generate QR code.');
    }
  };

  const handleAddCandidate = async (e) => {
    e.preventDefault();
    try {
      await axios.post('/api/admin/candidates/add', { name: candidateName, party: candidateParty }, apiConfig);
      showMessage('Candidate added successfully!');
      setCandidateName('');
      setCandidateParty('');
      fetchData();
    } catch (err) {
      handleError(err, 'Failed to add candidate.');
    }
  };

  const handleDeleteCandidate = async (id) => {
    showMessage('Attempting to delete candidate...');
    try {
      await axios.delete(`/api/admin/candidates/${id}`, apiConfig);
      showMessage('Candidate deleted successfully');
      fetchData();
    } catch (err) {
      handleError(err, 'Failed to delete candidate.');
    }
  };

  const handleAddIntent = async (e) => {
    e.preventDefault();
    try {
      await axios.post('/api/admin/intents/add', { keyword: intentKeyword, response: intentResponse }, apiConfig);
      showMessage('Intent added successfully!');
      setIntentKeyword('');
      setIntentResponse('');
      fetchData();
    } catch (err) {
      handleError(err, 'Failed to add intent.');
    }
  };

  const handleDeleteIntent = async (id) => {
    showMessage('Attempting to delete intent...');
    try {
      await axios.delete(`/api/admin/intents/${id}`, apiConfig);
      showMessage('Intent deleted successfully');
      fetchData();
    } catch (err) {
      handleError(err, 'Failed to delete intent.');
    }
  };

  // NavLink Component
  const NavLink = ({ section, children }) => (
    <a
      href={`#${section}`}
      onClick={(e) => { e.preventDefault(); setActiveSection(section); }}
      className={activeSection === section ? 'active' : ''}
    >
      {children}
    </a>
  );


  return (
    <div className="dashboard-container">
      {/* --- STYLES START --- */}
      <style>{`
        /* --- Root Colors & Fonts (Modernized Palette) --- */
        :root {
          --primary-color: #007bff; /* Vibrant Blue */
          --primary-hover: #0056b3;
          --secondary-color: #f8f9fa; /* Light Background for Forms/Table Headers */
          --text-color: #212529; /* Dark, Readable Text */
          --light-text-color: #6c757d; /* Subtle Secondary Text */
          --border-color: #dee2e6;
          --success-color: #28a745;
          --error-color: #dc3545;
          --bg-color: #ffffff; /* Card/Container Background */
          --font-family: 'Poppins', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, 'Helvetica Neue', sans-serif;
          --shadow-light: 0 4px 12px rgba(0, 0, 0, 0.08); /* Softer Shadow */
          --shadow-lift: 0 10px 30px rgba(0, 0, 0, 0.15);
          --radius-xl: 16px;
          --radius-lg: 12px;
          /* New Background Animation Colors */
          --glow-color-1: rgba(0, 123, 255, 0.05); /* Soft primary glow */
          --glow-color-2: rgba(255, 165, 0, 0.05); /* Subtle warmth/secondary glow */
        }

        /* Import Poppins font */
        @import url('https://fonts.googleapis.com/css2?family=Poppins:wght@400;600;700;800&display=swap');

        /* Global & Body Reset */
        *, *::before, *::after {
          box-sizing: border-box;
          margin: 0;
          padding: 0;
        }

        body {
          font-family: var(--font-family);
          /* Clean background gradient & animation setup */
          background: linear-gradient(135deg, #f0f4f8, #e3e8f0);
          color: var(--text-color);
          line-height: 1.6;
          min-height: 100vh;
          position: relative;
          overflow-x: hidden;
        }

        /* Sublte Light Animation Effect for the Dashboard Background */
        body::before {
          content: '';
          position: fixed;
          top: -50%;
          left: -50%;
          width: 200vw;
          height: 200vh;
          background: radial-gradient(circle at 75% 25%, var(--glow-color-1) 0%, transparent 40%),
                      radial-gradient(circle at 25% 75%, var(--glow-color-2) 0%, transparent 40%);
          background-repeat: no-repeat;
          pointer-events: none;
          z-index: -1;
          animation: backgroundGlow 20s infinite alternate ease-in-out;
        }

        @keyframes backgroundGlow {
          0% { transform: translate(0, 0); opacity: 1; }
          50% { transform: translate(-10vw, 10vh) rotate(5deg); opacity: 0.9; }
          100% { transform: translate(10vw, -10vh) rotate(-5deg); opacity: 1; }
        }

        /* Dashboard Container */
        .dashboard-container {
          max-width: 1300px;
          margin: 2.5rem auto 5rem;
          padding: 0 1.5rem;
        }

        /* --- Header & Nav (Frosted Glass Effect & Sticky) --- */
        .dashboard-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          background-color: #ffffffc0; /* Semi-transparent white */
          backdrop-filter: blur(8px); /* Frosted glass effect */
          border-radius: var(--radius-xl);
          padding: 1.5rem 2.5rem;
          box-shadow: var(--shadow-lift);
          position: sticky;
          top: 1.5rem;
          z-index: 1100;
          transition: all 0.3s ease;
          border: 1px solid rgba(255, 255, 255, 0.5);
        }

        .dashboard-title {
          font-weight: 800;
          font-size: clamp(1.8rem, 4vw, 2.4rem);
          color: var(--primary-color);
          margin: 0;
        }

        .dashboard-nav {
          display: flex;
          gap: 1.5rem;
          font-weight: 600;
          font-size: 1.05rem;
        }

        .dashboard-nav a {
          color: var(--light-text-color);
          text-decoration: none;
          padding-bottom: 0.4rem;
          border-bottom: 3px solid transparent;
          transition: all 0.3s ease;
          cursor: pointer;
        }

        .dashboard-nav a:hover,
        .dashboard-nav a.active {
          color: var(--primary-color);
          border-bottom-color: var(--primary-color);
          font-weight: 700;
          transform: translateY(-2px);
        }

        /* --- Buttons (Generalized for Primary/Submit) --- */
        button[type="submit"],
        .dashboard-card button:not(.btn-secondary):not(.btn-danger) {
          background-color: var(--primary-color);
          color: white;
          border: none;
          border-radius: 18px;
          padding: 0.85rem 1.25rem;
          font-weight: 700;
          font-size: 1.1rem;
          cursor: pointer;
          box-shadow: 0 8px 20px rgba(0, 123, 255, 0.3);
          transition: all 0.3s ease;
          display: block; /* Default for forms/control section */
          width: 100%;
          text-align: center;
        }
        
        /* Override primary button display for inline actions (like in the control section) */
        .dashboard-card > div button:not(.btn-secondary):not(.btn-danger) {
            display: inline-block;
            width: auto;
        }

        button[type="submit"]:hover,
        .dashboard-card button:not(.btn-secondary):not(.btn-danger):hover {
          background-color: var(--primary-hover);
          box-shadow: 0 10px 28px rgba(0, 123, 255, 0.5);
          transform: translateY(-3px);
        }

        /* Logout Button (Smaller, specific styling) */
        .btn-logout {
          background-color: var(--primary-color);
          color: white;
          padding: 0.6rem 1.5rem;
          font-weight: 700;
          font-size: 1rem;
          border-radius: 30px;
          border: none;
          cursor: pointer;
          box-shadow: 0 6px 16px rgba(0, 123, 255, 0.35);
          transition: transform 0.3s ease, box-shadow 0.3s ease;
          user-select: none;
          width: auto;
          display: inline-block;
        }

        .btn-logout:hover {
          box-shadow: 0 10px 25px rgba(0, 123, 255, 0.5);
          transform: scale(1.05);
        }
        
        /* Secondary and Danger Buttons (Used inside the table and control panel) */
        .btn-secondary {
          background-color: transparent !important;
          border: 1.6px solid var(--border-color) !important;
          color: var(--primary-color) !important;
          padding: 0.5rem 1rem !important;
          font-size: 0.9rem !important;
          border-radius: 14px !important;
          cursor: pointer;
          transition: all 0.3s ease;
          box-shadow: none !important;
          display: inline-block !important;
          width: auto !important;
        }

        .btn-secondary:hover {
          background-color: #e6f0ff !important;
          border-color: var(--primary-hover) !important;
          color: var(--primary-hover) !important;
          transform: translateY(-2px) !important;
        }

        .btn-danger {
          background-color: var(--error-color) !important;
          color: white !important;
          border-radius: 14px !important;
          font-size: 0.9rem !important;
          padding: 0.5rem 1rem !important;
          cursor: pointer;
          border: none !important;
          transition: background-color 0.3s ease, box-shadow 0.3s ease, transform 0.3s ease;
          box-shadow: 0 5px 15px rgba(220,53,69,0.3) !important;
          display: inline-block !important;
          width: auto !important;
        }

        .btn-danger:hover {
          background-color: #c82333 !important;
          box-shadow: 0 8px 24px rgba(200,35,51,0.45) !important;
          transform: translateY(-2px) !important;
        }
        
        /* --- Messaging (Fade Slide Animation) --- */
        .message {
          padding: 1.2rem 1.5rem;
          border-radius: var(--radius-lg);
          font-weight: 600;
          text-align: center;
          margin: 1.5rem auto;
          max-width: 600px;
          animation: fadeSlideIn 0.5s forwards cubic-bezier(0.25, 0.8, 0.25, 1);
          opacity: 0;
          box-shadow: var(--shadow-light);
        }

        @keyframes fadeSlideIn {
          from { opacity: 0; transform: translateY(-20px); }
          to { opacity: 1; transform: translateY(0); }
        }

        .success-message {
          background-color: #d4edda;
          color: #155724;
          border: 2px solid var(--success-color);
        }

        .error-message {
          background-color: #f8d7da;
          color: #721c24;
          border: 2px solid var(--error-color);
        }

        /* --- Main Content Cards --- */
        main {
          margin-top: 3rem;
        }

        .dashboard-card {
          background: var(--bg-color);
          border-radius: 20px;
          padding: clamp(2rem, 5vw, 3rem);
          box-shadow: var(--shadow-light);
          max-width: 100%;
          margin: 0 auto 2.5rem;
          border: 1px solid var(--border-color);
          transition: box-shadow 0.3s ease, transform 0.3s ease;
        }

        .dashboard-card:hover {
          box-shadow: var(--shadow-lift);
          transform: translateY(-3px);
        }

        .dashboard-card:not(.active) {
          display: none;
        }

        .dashboard-card-title {
          font-size: 2rem;
          font-weight: 800;
          margin-bottom: 1.5rem;
          color: var(--primary-color);
          border-bottom: 2px solid var(--border-color);
          padding-bottom: 0.75rem;
        }

        /* Election Control Layout */
        #election-control > div {
          display: flex;    
          gap: 1rem;    
          flex-wrap: wrap;
          margin-top: 1.5rem;
        }

        /* --- Form Styles (Used for adding students/candidates/intents) --- */
        form {
          max-width: 480px;
          margin: 0 auto 3rem;
          padding: 1.5rem;
          border-radius: var(--radius-lg);
          background: var(--secondary-color);
          box-shadow: 0 4px 10px rgba(0,0,0,0.05);
        }

        .form-group {
          margin-bottom: 1.5rem;
        }

        form input[type="text"],
        form input[type="email"] {
          width: 100%;
          font-size: 1rem;
          padding: 0.9rem 1.2rem;
          border-radius: 12px;
          border: 2px solid var(--border-color);
          transition: border-color 0.3s ease, box-shadow 0.3s ease;
          color: var(--text-color);
          background-color: var(--bg-color);
        }

        form input:focus {
          outline: none;
          border-color: var(--primary-color);
          box-shadow: 0 0 0 4px rgba(0, 123, 255, 0.15);
        }

        h3 {
          font-size: 1.5rem;
          font-weight: 700;
          margin-top: 2.5rem;
          margin-bottom: 1rem;
          color: var(--text-color);
        }

        .table-scroll-container {
          max-height: 400px;
          overflow-y: auto;
          scrollbar-width: thin;
          padding-right: 5px;
        }

        /* --- Table Styles (Styled and Responsive) --- */
        .styled-table {
          width: 100%;
          border-collapse: separate;
          border-spacing: 0 10px;
          font-size: 0.95rem;
          color: var(--text-color);
        }

        .styled-table thead tr {
          background-color: transparent;
          border-bottom: 2px solid var(--border-color);
          font-weight: 600;
          color: var(--light-text-color);
          text-transform: uppercase;
        }

        .styled-table th,
        .styled-table td {
          padding: 1rem 1.5rem;
          text-align: left;
          vertical-align: middle;
        }

        .styled-table tbody tr {
          background: var(--bg-color);
          border-radius: 12px;
          box-shadow: 0 4px 10px rgba(0, 0, 0, 0.05);
          transition: transform 0.3s ease, box-shadow 0.3s ease;
        }

        .styled-table tbody tr:hover {
          transform: translateY(-3px);
          box-shadow: 0 10px 20px rgba(0, 123, 255, 0.1);
        }
        
        /* --- QR Code Modal --- */
        .modal-backdrop {
          position: fixed;
          background-color: rgba(0,0,0,0.6);
          top: 0; left: 0; width: 100%; height: 100%;
          display: flex;
          justify-content: center;
          align-items: center;
          z-index: 4000;
          animation: fadeIn 0.3s ease forwards;
        }

        @keyframes fadeIn {
            from { opacity: 0; }
            to { opacity: 1; }
        }
        
        @keyframes popIn {
            from { opacity: 0; transform: scale(0.7); }
            to { opacity: 1; transform: scale(1); }
        }

        .modal-content {
          background: white;
          padding: 2.5rem 3rem;
          border-radius: 20px;
          box-shadow: 0 20px 50px rgba(0,0,0,0.3);
          max-width: 400px;
          width: 90%;
          text-align: center;
          animation: popIn 0.35s cubic-bezier(0.175, 0.885, 0.32, 1.275) forwards;
        }
        
        .modal-content img {
          width: 100%;
          max-width: 250px;
          height: auto;
          margin: 1.5rem auto;
          padding: 1rem;
          border: 1px solid var(--border-color);
          border-radius: var(--radius-lg);
        }

        .modal-content h3 {
          color: var(--primary-color);
          margin-bottom: 0.5rem;
          border-bottom: none;
          font-size: 1.6rem;
        }

        .modal-content p {
          color: var(--light-text-color);
          margin-bottom: 1.5rem;
        }
        
        .modal-content .btn-close {
            background-color: transparent !important;
            color: var(--text-color) !important;
            border: 2px solid var(--border-color) !important;
            padding: 0.75rem 1.5rem !important;
            font-weight: 600;
            box-shadow: none !important;
            width: auto !important;
            display: inline-block !important;
            border-radius: 18px !important;
        }

        .modal-content .btn-close:hover {
            border-color: var(--primary-color) !important;
            color: var(--primary-color) !important;
        }


        /* --- Mobile Responsiveness (Screen < 768px) --- */
        @media (max-width: 768px) {
          .dashboard-header {
            flex-direction: column;
            gap: 1rem;
            align-items: center;
            padding: 1rem;
            top: 0;
            position: relative; /* Not sticky on mobile */
          }
          
          .dashboard-nav {
            width: 100%;
            gap: 0.75rem;
            flex-wrap: wrap;
            justify-content: center;
            border-top: 1px solid var(--border-color);
            padding-top: 0.75rem;
          }
          
          .dashboard-container {
            padding: 0 0.5rem;
          }

          .dashboard-card {
            padding: 1.5rem;
            margin-bottom: 1.5rem;
            transform: none !important;
          }
          .dashboard-card:hover {
            transform: none !important;
          }

          /* Control Panel Buttons Stack */
          #election-control > div {
            flex-direction: column;
            gap: 1rem !important;
          }
          #election-control > div button {
            width: 100%;
            display: block;
          }

          form {
            padding: 1rem;
          }

          /* Responsive Table Transformation */
          .styled-table {
            border-spacing: 0 5px;
          }
          .styled-table thead {
            display: none;
          }
          .styled-table, .styled-table tbody, .styled-table tr, .styled-table td {
            display: block;
            width: 100%;
          }
          .styled-table tr {
            margin-bottom: 1rem;
            border: 1px solid var(--border-color);
            box-shadow: var(--shadow-light);
            padding: 0.5rem 0;
          }
          .styled-table td {
            text-align: right;
            padding-left: 50%;
            position: relative;
            border-bottom: 1px dashed rgba(0,0,0,0.05);
          }
          .styled-table td:last-child {
            border-bottom: none;
          }
          .styled-table td::before {
            content: attr(data-label);
            position: absolute;
            left: 1rem;
            width: 50%;
            padding-right: 10px;
            white-space: nowrap;
            text-align: left;
            font-weight: 600;
            color: var(--primary-color);
            font-size: 0.9rem;
          }
          
          .modal-content {
            padding: 2rem 1.5rem;
          }
        }
      `}</style>
      {/* --- STYLES END --- */}

      <header className="dashboard-header">
        <h1 className="dashboard-title">VeriVote Admin</h1>
        <nav className="dashboard-nav">
          <NavLink section="election-control">Control</NavLink>
          <NavLink section="students">Students</NavLink>
          <NavLink section="candidates">Candidates</NavLink>
          <NavLink section="chatbot">Chatbot</NavLink>
        </nav>
        <button onClick={handleLogout} className="btn-logout">Sign Out</button>
      </header>

      {message && <p className="message success-message">{message}</p>}
      {error && <p className="message error-message">{error}</p>}

      <main>
        {/* --- Election Control --- */}
        <section id="election-control" className={`dashboard-card ${activeSection === 'election-control' ? 'active' : ''}`}>
          <h2 className="dashboard-card-title">Election Control</h2>
          <p>
            Current Status:{' '}
            <strong>
              {electionStatus
                ? electionStatus.isVotingOpen
                  ? 'RUNNING (Voting is Open)'
                  : electionStatus.resultsDeclared
                    ? 'RESULTS DECLARED'
                    : 'STOPPED (Idle)'
                : 'Loading Status...'}
            </strong>
          </p>
          {/* Flexbox container for buttons - styling moved to CSS */}
          <div>
            <button disabled={electionStatus?.isVotingOpen} onClick={() => handleElectionControl('start')}>
              Start Election
            </button>
            <button disabled={!electionStatus?.isVotingOpen} onClick={() => handleElectionControl('stop')} className="btn-secondary">
              Stop Election
            </button>
            <button disabled={electionStatus?.isVotingOpen || electionStatus?.resultsDeclared} onClick={handleDeclareResults} className="btn-danger">
              Declare Results
            </button>
          </div>
          {electionStatus?.resultsDeclared && (
            <p style={{ color: 'var(--success-color)', marginTop: '1rem', fontWeight: 600 }}>
              The election results have been finalized and declared.
            </p>
          )}
        </section>

        {/* --- Manage Students --- */}
        <section id="students" className={`dashboard-card ${activeSection === 'students' ? 'active' : ''}`}>
          <h2 className="dashboard-card-title">Manage Students</h2>
          <form onSubmit={handleAddStudent}>
            <div className="form-group">
              <input type="text" placeholder="Student ID (e.g., S12345)" value={studentId} onChange={(e) => setStudentId(e.target.value)} required />
            </div>
            <div className="form-group">
              <input type="email" placeholder="Student Email (for voting link)" value={studentEmail} onChange={(e) => setStudentEmail(e.target.value)} required />
            </div>
            <button type="submit">Add Student</button>
          </form>

          <h3>Registered Students</h3>
          <div className="table-scroll-container">
            <table className="styled-table">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Email</th>
                  <th>Status</th>
                  <th>QR Code</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {students.map((s) => (
                  <tr key={s._id}>
                    <td data-label="Student ID">{s.studentId}</td>
                    <td data-label="Email">{s.email}</td>
                    <td data-label="Status">{s.isRegistered ? <span style={{color: 'var(--success-color)', fontWeight: 600}}>Registered</span> : <span style={{color: 'var(--error-color)', fontWeight: 600}}>Pending</span>}</td>
                    <td data-label="QR Code">
                      <button onClick={() => generateQrCode(s)} className="btn-secondary">
                        View QR
                      </button>
                    </td>
                    <td data-label="Action">
                      <button onClick={() => handleDeleteStudent(s._id)} className="btn-danger">
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* --- Manage Candidates --- */}
        <section id="candidates" className={`dashboard-card ${activeSection === 'candidates' ? 'active' : ''}`}>
          <h2 className="dashboard-card-title">Manage Candidates</h2>
          <form onSubmit={handleAddCandidate}>
            <div className="form-group">
              <input type="text" placeholder="Candidate Name" value={candidateName} onChange={(e) => setCandidateName(e.target.value)} required />
            </div>
            <div className="form-group">
              <input type="text" placeholder="Party / Position" value={candidateParty} onChange={(e) => setCandidateParty(e.target.value)} required />
            </div>
            <button type="submit">Add Candidate</button>
          </form>

          <h3>Current Candidates</h3>
          <div className="table-scroll-container">
            <table className="styled-table">
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Party/Position</th>
                  <th>Total Votes</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {candidates.map((c) => (
                  <tr key={c._id}>
                    <td data-label="Candidate Name">{c.name}</td>
                    <td data-label="Party/Position">{c.party}</td>
                    <td data-label="Total Votes">{c.votes}</td>
                    <td data-label="Action">
                      <button onClick={() => handleDeleteCandidate(c._id)} className="btn-danger">Delete</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* --- Manage Chatbot --- */}
        <section id="chatbot" className={`dashboard-card ${activeSection === 'chatbot' ? 'active' : ''}`}>
          <h2 className="dashboard-card-title">Manage Chatbot Intents</h2>
          <form onSubmit={handleAddIntent}>
            <div className="form-group">
              <input type="text" placeholder="Keyword (e.g., 'help me')" value={intentKeyword} onChange={(e) => setIntentKeyword(e.target.value)} required />
            </div>
            <div className="form-group">
              <input type="text" placeholder="Bot's Response" value={intentResponse} onChange={(e) => setIntentResponse(e.target.value)} required />
            </div>
            <button type="submit">Add Intent</button>
          </form>

          <h3>Defined Intents</h3>
          <div className="table-scroll-container">
            <table className="styled-table">
              <thead>
                <tr>
                  <th>Keyword</th>
                  <th>Response</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {intents.map((i) => (
                  <tr key={i._id}>
                    <td data-label="Keyword">{i.keyword}</td>
                    <td data-label="Response">{i.response}</td>
                    <td data-label="Action">
                      <button onClick={() => handleDeleteIntent(i._id)} className="btn-danger">Delete</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </main>

      {/* QR Code Modal (now using CSS classes for backdrop and content) */}
      {qrCode && (
        <div className="modal-backdrop" onClick={() => setQrCode(null)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <h3>QR Code for {qrCode.studentName}</h3>
            <img src={qrCode.qrImage} alt={`QR code for ${qrCode.studentName}`} />
            <p>Scan this for one-time login. This link will expire after first use.</p>
            <button onClick={() => setQrCode(null)} className="btn-close">Close</button>
          </div>
        </div>
      )}
    </div>
  );
};


export default AdminDashboard;