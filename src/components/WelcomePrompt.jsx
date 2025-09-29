import React from "react";
import { useNavigate } from "react-router-dom";

const WelcomePrompt = () => {
  const navigate = useNavigate();

  const handleGetStarted = () => {
    navigate("/setup-profile");
  };

  return (
    <div className="welcome-container">
      <div className="welcome-card" style={{ animation: "fadeIn 0.6s ease-out" }}>
        <h1 className="welcome-title">Welcome to Swadeshi MedTech Hub 🚀</h1>
        <p className="welcome-subtitle">
          Your journey towards indigenous healthcare innovation begins here. Let's personalize your MedTech experience for Atmanirbhar Bharat.
        </p>

        <div className="info-section">
          <h3>🎯 Why do we need your health profile?</h3>
          <p>
            To provide personalized healthcare recommendations using cutting-edge AI and biotech solutions.
            Your profile helps our indigenous technology platform deliver tailored wellness insights,
            connect you with relevant healthcare innovations, and support India's self-reliant health ecosystem.
          </p>
        </div>

        <div className="privacy-section">
          <h3>Your data powers Swadeshi innovation 🔒</h3>
          <p>
            We follow Ayushman Digital Mission standards and Indian data protection protocols.
            Your health information stays secure within India's healthcare infrastructure,
            contributing to our nation's medical technology advancement while keeping you in complete control.
          </p>
        </div>

        <p style={{ marginTop: "1rem", fontStyle: "italic", color: "var(--text-muted)", textAlign: 'center' }}>
          Join thousands of students and healthcare innovators building the future of Indian MedTech
        </p>

        <button
          className="btn btn-gradient"
          onClick={handleGetStarted}
          aria-label="Begin MedTech profile setup"
          style={{ width: '100%', marginTop: '1.5rem', padding: '1rem' }}
        >
          🚀 Start My Innovation Journey
        </button>
      </div>
    </div>
  );
};

export default WelcomePrompt;