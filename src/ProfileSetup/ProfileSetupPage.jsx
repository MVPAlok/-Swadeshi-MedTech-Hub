import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { doc, setDoc } from 'firebase/firestore';
import { auth, db } from '../firebase';
import { FaUser, FaHeartbeat, FaRunning, FaBrain, FaPhone, FaMapMarkerAlt, FaCheck } from 'react-icons/fa';

import BasicInfo from './BasicInfo';
import HealthInfo from './HealthInfo';
import LifestyleInfo from './LifestyleInfo';
import MentalWellbeing from './MentalWellbeing';
import EmergencyContact from './EmergencyContact';
import LocationInfo from './LocationInfo';

const ProfileSetupPage = () => {
  const [step, setStep] = useState(1);
  const [profileData, setProfileData] = useState({});
  const [saving, setSaving] = useState(false);
  const navigate = useNavigate();

  const steps = [
    { id: 1, title: 'Basic Info', icon: FaUser, color: '#4CAF50' },
    { id: 2, title: 'Health Info', icon: FaHeartbeat, color: '#2196F3' },
    { id: 3, title: 'Lifestyle', icon: FaRunning, color: '#FF9800' },
    { id: 4, title: 'Mental Wellbeing', icon: FaBrain, color: '#9C27B0' },
    { id: 5, title: 'Emergency Contact', icon: FaPhone, color: '#F44336' },
    { id: 6, title: 'Location', icon: FaMapMarkerAlt, color: '#607D8B' }
  ];

  const handleNext = (section, data) => {
    const updatedData = { ...profileData, [section]: data };
    setProfileData(updatedData);
    if (step === 6) {
      saveProfile(updatedData);
    } else {
      setStep(step + 1);
    }
  };

  const handlePrevious = () => {
    setStep(step - 1);
  };

  const saveProfile = async (data) => {
    const user = auth.currentUser;
    if (!user) {
      alert("You must be logged in to save your profile.");
      return;
    }

    setSaving(true);
    try {
      await setDoc(
        doc(db, 'users', user.uid),
        {
          ...data,
          profileCompleted: true,
          completedAt: Date.now()
        },
        { merge: true }
      );
      navigate('/registration-success');
    } catch (e) {
      console.error("Error saving profile: ", e);
      alert("Failed to save profile. Please try again.");
    } finally {
      setSaving(false);
    }
  };

  const renderStep = () => {
    switch (step) {
      case 1:
        return <BasicInfo onNext={handleNext} initialData={profileData} />;
      case 2:
        return <HealthInfo onNext={handleNext} onPrevious={handlePrevious} initialData={profileData} />;
      case 3:
        return <LifestyleInfo onNext={handleNext} onPrevious={handlePrevious} initialData={profileData} />;
      case 4:
        return <MentalWellbeing onNext={handleNext} onPrevious={handlePrevious} initialData={profileData} />;
      case 5:
        return <EmergencyContact onNext={handleNext} onPrevious={handlePrevious} initialData={profileData} />;
      case 6:
        return <LocationInfo onNext={handleNext} onPrevious={handlePrevious} initialData={profileData} />;
      default:
        return <div><p>Profile setup complete!</p></div>;
    }
  };

  return (
    <div className="profile-setup-container">
      <div className="setup-progress">
        <div className="steps-indicator">
          {steps.map((s) => {
            const Icon = s.icon;
            return (
              <div
                key={s.id}
                className={`step-item ${s.id === step ? 'active' : ''} ${
                  s.id < step ? 'completed' : ''
                }`}
                style={{ '--step-color': s.color }}
              >
                <div className="step-icon">
                  {s.id < step ? <FaCheck /> : <Icon />}
                </div>
                <div className="step-label">{s.title}</div>
                {s.id < steps.length && (
                  <div className="step-connector" />
                )}
              </div>
            );
          })}
        </div>
        <div className="progress-bar">
          <div
            className="progress-fill"
            style={{ width: `${((step - 1) / (steps.length - 1)) * 100}%` }}
          />
        </div>
      </div>
      
      <div className="setup-content">
        {saving ? (
          <div className="saving-overlay">
            <div className="saving-spinner" />
            <p>Saving your profile...</p>
          </div>
        ) : (
          renderStep()
        )}
      </div>
    </div>
  );
};

export default ProfileSetupPage;