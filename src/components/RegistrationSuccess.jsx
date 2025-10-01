import React from 'react';
import { useNavigate } from 'react-router-dom';
import { FaCheckCircle, FaArrowRight } from 'react-icons/fa';

const RegistrationSuccess = () => {
  const navigate = useNavigate();

  const handleContinue = () => {
    navigate('/dashboard');
  };

  return (
    <div className="success-container">
      <div className="success-card">
        <div className="success-icon">
          <FaCheckCircle />
        </div>
        <h1>Welcome to HealHub!</h1>
        <p className="success-message">
          Your profile has been successfully created. You're all set to start your
          wellness journey.
        </p>
        <div className="next-steps">
          <h2>What's Next?</h2>
          <ul>
            <li>
              <span className="step-number">1</span>
              Complete your health assessment
            </li>
            <li>
              <span className="step-number">2</span>
              Explore available resources and communities
            </li>
            <li>
              <span className="step-number">3</span>
              Connect with healthcare professionals
            </li>
          </ul>
        </div>
        <button className="continue-button" onClick={handleContinue}>
          Go to Dashboard
          <FaArrowRight />
        </button>
      </div>
    </div>
  );
};

export default RegistrationSuccess;