import React from 'react';
import { FaHeartbeat } from 'react-icons/fa';

const InternalDisease = () => {
  const internalConditions = [
    {
      id: 1,
      title: 'Cardiovascular Health',
      description: 'Heart and blood vessel conditions, including hypertension, arrhythmias, and coronary artery disease.',
      icon: '❤️'
    },
    {
      id: 2,
      title: 'Respiratory System',
      description: 'Lung and breathing conditions such as asthma, COPD, and bronchitis.',
      icon: '🫁'
    },
    {
      id: 3,
      title: 'Digestive Health',
      description: 'Gastrointestinal conditions including GERD, IBD, and stomach ulcers.',
      icon: '🫃'
    },
    {
      id: 4,
      title: 'Endocrine System',
      description: 'Hormonal conditions including diabetes, thyroid disorders, and adrenal issues.',
      icon: '⚡'
    },
    {
      id: 5,
      title: 'Neurological Health',
      description: 'Brain and nervous system conditions including migraines, epilepsy, and MS.',
      icon: '🧠'
    },
    {
      id: 6,
      title: 'Immune System',
      description: 'Autoimmune conditions and disorders affecting the immune response.',
      icon: '🛡️'
    }
  ];

  const handleConditionClick = (conditionId) => {
    // TODO: Navigate to detailed view or open modal
    console.log(`Clicked condition ${conditionId}`);
  };

  return (
    <div className="internal-disease-container">
      <div className="condition-header">
        <h1>
          <FaHeartbeat className="condition-icon" />
          Internal Health Conditions
        </h1>
        <p>
          Monitor and manage your internal health conditions. Click on a category to
          learn more and access specialized resources.
        </p>
      </div>

      <div className="condition-grid">
        {internalConditions.map((condition) => (
          <div
            key={condition.id}
            className="condition-card"
            onClick={() => handleConditionClick(condition.id)}
          >
            <h3>
              <span>{condition.icon}</span>
              {condition.title}
            </h3>
            <p>{condition.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default InternalDisease;