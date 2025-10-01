import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import '../../styles/global.css';

const HealthAssessment = () => {
  const navigate = useNavigate();
  const [currentStep, setCurrentStep] = useState(0);
  const [assessmentData, setAssessmentData] = useState({
    healthType: '',
    diseaseType: '',
    specificCondition: ''
  });

  const healthQuestions = [
    {
      title: "What type of health support are you looking for?",
      options: [
        { label: "Mental Health", value: "mental" },
        { label: "Physical Health", value: "physical" }
      ]
    },
    {
      title: "What kind of physical health concern do you have?",
      options: [
        { label: "Internal Disease", value: "internal" },
        { label: "External Disease", value: "external" }
      ],
      showWhen: (data) => data.healthType === "physical"
    },
    {
      title: "What specific external condition are you concerned about?",
      options: [
        { label: "Dental Care", value: "dental" },
        { label: "Cuts and Injuries", value: "injuries" },
        { label: "Hair Care", value: "hair" },
        { label: "Eye Care", value: "eye" },
        { label: "Skin Care", value: "skin" }
      ],
      showWhen: (data) => data.diseaseType === "external"
    }
  ];

  const handleOptionSelect = (value) => {
    if (currentStep === 0) {
      setAssessmentData({ ...assessmentData, healthType: value });
      if (value === "mental") {
        navigate('/mental-health');
      } else {
        setCurrentStep(1);
      }
    } else if (currentStep === 1) {
      setAssessmentData({ ...assessmentData, diseaseType: value });
      if (value === "internal") {
        navigate('/internal-disease');
      } else {
        setCurrentStep(2);
      }
    } else if (currentStep === 2) {
      setAssessmentData({ ...assessmentData, specificCondition: value });
      navigate(\`/external-disease/\${value}\`);
    }
  };

  const currentQuestion = healthQuestions[currentStep];

  if (!currentQuestion || (currentQuestion.showWhen && !currentQuestion.showWhen(assessmentData))) {
    return null;
  }

  return (
    <div className="health-assessment-container">
      <div className="assessment-card">
        <div className="assessment-progress">
          <div 
            className="progress-bar" 
            style={{ width: \`\${((currentStep + 1) / healthQuestions.length) * 100}%\` }}
          ></div>
        </div>

        <h2>{currentQuestion.title}</h2>

        <div className="options-grid">
          {currentQuestion.options.map((option) => (
            <button
              key={option.value}
              className="option-card"
              onClick={() => handleOptionSelect(option.value)}
            >
              {option.label}
            </button>
          ))}
        </div>

        {currentStep > 0 && (
          <button 
            className="back-button"
            onClick={() => setCurrentStep(currentStep - 1)}
          >
            ← Back
          </button>
        )}
      </div>
    </div>
  );
};

export default HealthAssessment;