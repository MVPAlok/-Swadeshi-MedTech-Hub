import React, { useState } from 'react';
import { FaUserMd, FaCalendarAlt, FaComments, FaFileMedical } from 'react-icons/fa';

const DoctorPortal = () => {
  const [activeTab, setActiveTab] = useState('appointments');

  const tabs = [
    {
      id: 'appointments',
      label: 'Appointments',
      icon: <FaCalendarAlt />,
      content: 'Manage your upcoming appointments and schedule'
    },
    {
      id: 'patients',
      label: 'Patient Records',
      icon: <FaFileMedical />,
      content: 'Access and update patient medical records'
    },
    {
      id: 'consultations',
      label: 'Virtual Consultations',
      icon: <FaComments />,
      content: 'Conduct virtual consultations and follow-ups'
    }
  ];

  return (
    <div className="doctor-portal">
      <div className="condition-header">
        <h1>
          <FaUserMd className="condition-icon" />
          Doctor Portal
        </h1>
        <p>
          Welcome to your personalized doctor portal. Manage appointments,
          access patient records, and conduct virtual consultations.
        </p>
      </div>

      <div className="portal-tabs">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            className={`tab-button ${activeTab === tab.id ? 'active' : ''}`}
            onClick={() => setActiveTab(tab.id)}
          >
            {tab.icon}
            <span>{tab.label}</span>
          </button>
        ))}
      </div>

      <div className="portal-content">
        {tabs.map((tab) => (
          <div
            key={tab.id}
            className={`tab-content ${activeTab === tab.id ? 'active' : ''}`}
          >
            <div className="condition-grid">
              {/* Placeholder content - replace with actual functionality */}
              <div className="condition-card">
                <h3>
                  {tab.icon}
                  {tab.label}
                </h3>
                <p>{tab.content}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default DoctorPortal;