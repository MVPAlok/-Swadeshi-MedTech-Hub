import React from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import '../../styles/global.css';

const ExternalDisease = () => {
  const navigate = useNavigate();
  const { condition } = useParams();

  const conditions = {
    dental: {
      title: "Dental Care",
      icon: "🦷",
      description: "Get expert dental care advice and find specialists",
    },
    injuries: {
      title: "Cuts and Injuries",
      icon: "🩹",
      description: "First aid guidance and wound care specialists",
    },
    hair: {
      title: "Hair Care",
      icon: "💇‍♂️",
      description: "Hair health experts and treatment options",
    },
    eye: {
      title: "Eye Care",
      icon: "👁️",
      description: "Vision care specialists and eye health advice",
    },
    skin: {
      title: "Skin Care",
      icon: "🧴",
      description: "Dermatology experts and skin health solutions",
    }
  };

  const currentCondition = conditions[condition] || conditions.dental;

  const handleDoctorPortal = () => {
    navigate(\`/doctor-portal/\${condition}\`);
  };

  return (
    <div className="dashboard-container">
      <div className="condition-header">
        <h1>
          <span className="condition-icon">{currentCondition.icon}</span>
          {currentCondition.title}
        </h1>
        <p>{currentCondition.description}</p>
      </div>

      <div className="condition-grid">
        <div className="condition-card" onClick={handleDoctorPortal}>
          <h3>🏥 Doctor Portal</h3>
          <p>Find and consult with specialized healthcare providers</p>
        </div>

        <div className="condition-card" onClick={() => navigate(\`/doctor-profile/\${condition}\`)}>
          <h3>👨‍⚕️ Doctor Profiles</h3>
          <p>View detailed doctor profiles and expertise</p>
        </div>

        <div className="condition-card" onClick={() => navigate(\`/doctor-review/\${condition}\`)}>
          <h3>⭐ Doctor Reviews</h3>
          <p>Read patient reviews and experiences</p>
        </div>

        <div className="condition-card" onClick={() => navigate(\`/doctor-report/\${condition}\`)}>
          <h3>📋 Medical Reports</h3>
          <p>Access and manage your medical reports</p>
        </div>

        <div className="condition-card" onClick={() => navigate('/community')}>
          <h3>👥 Community</h3>
          <p>Connect with others and share experiences</p>
        </div>
      </div>
    </div>
  );
};

export default ExternalDisease;