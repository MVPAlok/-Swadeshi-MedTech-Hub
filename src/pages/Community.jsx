// Healthcare Innovation Community

import React from 'react';
import { useNavigate, Link } from 'react-router-dom';
import MentorsPage from '../components/MentorsPage';

const Community = () => {
  const navigate = useNavigate();
  return (
    <div className="dashboard-container">
      <nav className="navbar">
        <div className="navbar-left">
          <Link to="/dashboard" className="nav-item">🏠 Innovation Hub</Link>
          <Link to="/resources" className="nav-item">📚 MedTech Resources</Link>
          <Link to="/community" className="nav-item active">🤝 Healthcare Community</Link>
          <Link to="/chatbot" className="nav-item">🤖 AI Health Assistant</Link>
        </div>
        <div className="navbar-center">
          <span className="healhub-brand">
            <span className="brand-icon">🏥🇮🇳</span> Swadeshi MedTech Hub
          </span>
          <Link to="/about" className="nav-item">Innovation Story</Link>
        </div>
      </nav>
      
      <div className="community-container" style={{padding: '2rem 0'}}>
        <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
          <h1 style={{ fontSize: '2.5rem', marginBottom: 'var(--space-md)' }}>🤝 Healthcare Innovation Community</h1>
          <p style={{ fontSize: '1.1rem', color: 'var(--text-secondary)', maxWidth: '800px', margin: '0 auto' }}>
            Connect with healthcare innovators, medical professionals, and students building the future of 
            Atmanirbhar Bharat's health ecosystem. Share knowledge, collaborate on projects, and learn from experts.
          </p>
        </div>
        <MentorsPage />
      </div>
    </div>
  );
};

export default Community;
