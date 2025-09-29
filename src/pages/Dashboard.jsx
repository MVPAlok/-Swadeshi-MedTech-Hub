import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { auth, db } from '../firebase';
import { signOut } from 'firebase/auth';
import { getDoc, doc } from 'firebase/firestore';
import { MdOutlineLightMode, MdModeNight, MdFilterVintage } from 'react-icons/md';
import { FaUserCircle } from 'react-icons/fa'; 
import Diary from '../components/Diary';
import '../styles/global.css';

const Dashboard = () => {
  const navigate = useNavigate();
  const [theme, setTheme] = useState('light-theme');
  const [streakCount, setStreakCount] = useState(0);
  const [streakMessage, setStreakMessage] = useState('Start your Swadeshi health innovation journey by tracking your wellness data!');
  const [currentSound, setCurrentSound] = useState(null);
  const [audioUrl, setAudioUrl] = useState('');
  const [moodScore, setMoodScore] = useState(50);
  const [shortThought, setShortThought] = useState('');
  const [moodFeedback, setMoodFeedback] = useState('');
  const [aiResponse, setAIResponse] = useState('');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [showInsightMenu, setShowInsightMenu] = useState(false);

  const soundSources = {
    rain: '/rain.mp3',
    forest: '/forest.mp3',
    ocean: '/ocean.mp3',
  };

  useEffect(() => {
    const savedTheme = localStorage.getItem('theme') || 'light-theme';
    setTheme(savedTheme);
    document.body.className = savedTheme;

    const savedStreak = parseInt(localStorage.getItem('streakCount')) || 0;
    setStreakCount(savedStreak);

    // ✅ Profile completion check
    const checkProfileCompletion = async () => {
      const user = auth.currentUser;
      if (!user) return;
      const docRef = doc(db, 'users', user.uid);
      const docSnap = await getDoc(docRef);
      if (docSnap.exists() && docSnap.data().profileCompleted !== true) {
        navigate('/setup-profile');
      }
    };
    checkProfileCompletion();
  }, []);

  const toggleTheme = () => {
    const themes = ['light-theme', 'dark-theme', 'zen-theme'];
    const currentThemeIndex = themes.indexOf(theme);
    const newTheme = themes[(currentThemeIndex + 1) % themes.length];
    setTheme(newTheme);
    localStorage.setItem('theme', newTheme);
    document.body.className = newTheme;
  };

  const updateStreak = () => {
    const today = new Date().toDateString();
    const lastCheckIn = localStorage.getItem('lastCheckInDate');
    let streak = parseInt(localStorage.getItem('streakCount')) || 0;

    const yesterday = new Date();
    yesterday.setDate(yesterday.getDate() - 1);
    const yesterdayString = yesterday.toDateString();

    if (lastCheckIn === today) {
      setStreakMessage('🎆 You\'ve already contributed to Atmanirbhar healthcare innovation today!');
    } else if (lastCheckIn === yesterdayString) {
      streak++;
      setStreakMessage('🚀 Outstanding! Your consistent participation strengthens India\'s health tech ecosystem!');
    } else {
      streak = 1;
      setStreakMessage('🌱 Welcome to your Swadeshi wellness journey! Every step counts towards self-reliant healthcare!');
    }

    localStorage.setItem('streakCount', streak);
    localStorage.setItem('lastCheckInDate', today);
    setStreakCount(streak);
  };

  const toggleSound = (soundType) => {
    if (currentSound === soundType) {
      setCurrentSound(null);
      setAudioUrl('');
    } else {
      setCurrentSound(soundType);
      setAudioUrl(soundSources[soundType]);
    }
  };

  const handleLogout = async () => {
    try {
      await signOut(auth);
      navigate('/');
    } catch (err) {
      alert('Failed to log out');
    }
  };

  const handleMoodSubmit = () => {
    let feedback = '';
    if (moodScore <= 33) {
      feedback = '😔 We notice you might need some support today. Our MedTech resources include personalized wellness recommendations and AI-powered health insights to help uplift your spirits!';
    } else if (moodScore <= 66) {
      feedback = '😐 You seem to be having an okay day. Let\'s explore how our indigenous healthcare solutions and community support can help optimize your wellness journey!';
    } else {
      feedback = '😊 Excellent! Your positive energy aligns perfectly with our Swadeshi wellness philosophy. Keep leveraging our innovative health tools to maintain this great momentum!';
    }
    setMoodFeedback(feedback);
  };

  const handleAIAnalysis = async (diaryEntry) => {
    setIsAnalyzing(true);
    setAIResponse('');

    try {
      const backendUrl = process.env.REACT_APP_BACKEND_URL || 'https://heal-hub-healing-3.onrender.com';
      const res = await fetch(`${backendUrl}/api/analyze-diary`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ diaryText: diaryEntry }),
      });

      const data = await res.json();
      setAIResponse(data.analysis);
    } catch (err) {
      console.error(err);
      setAIResponse('AI analysis failed. Please try again later.');
    } finally {
      setIsAnalyzing(false);
    }
  };

  return (
    <div className="dashboard-container">
      <nav className="navbar">
        <div className="navbar-left">
          <a href="/" className="nav-item">🏠 Innovation Hub</a>
          <a href="/resources" className="nav-item">📚 MedTech Resources</a>
          <a href="/community" className="nav-item">🤝 Healthcare Community</a>
          <a href="/chatbot" className="nav-item">🤖 AI Health Assistant</a>
          

          <div
            className="nav-dropdown"
            onMouseEnter={() => setShowInsightMenu(true)}
            onMouseLeave={() => setShowInsightMenu(false)}
          >
            <span className="nav-item">📈 Analytics & Insights ▾</span>
            {showInsightMenu && (
              <div className="dropdown-menu">
                <Link to="/insight" className="dropdown-link">📋 View Health Records</Link>
                <Link to="/insight" className="dropdown-link">📈 Health Analytics Report</Link>
              </div>
            )}
          </div>
          <Link to="/chattr" className="nav-item">💬 HealthChat Connect</Link>

        </div>
        <div className="navbar-center">
          <span className="healhub-brand">
            <span className="brand-icon">🏥🇮🇳</span> Swadeshi MedTech Hub
          </span>
          <Link to="/about" className="nav-item">Innovation Story</Link>
        </div>
        <div className="navbar-right">
          <button onClick={toggleTheme} className="theme-switcher-btn" title="Toggle Theme">
            {theme === 'light-theme' ? <MdOutlineLightMode /> : theme === 'dark-theme' ? <MdModeNight /> : <MdFilterVintage />}
          </button>
          <Link to="/profile" className="profile-icon-link" title="Profile">
            <FaUserCircle size={24} />
          </Link>
          <button 
            onClick={handleLogout} 
            className="logout-btn"
            title="Logout"
          >
            <span className="hidden sm:inline">Logout</span>
            <span className="sm:hidden">🚪</span>
          </button>
        </div>
      </nav>

      <div className="dashboard-grid">
        <div className="card diary-entry-card">
          <Diary
            onAIAnalyze={handleAIAnalysis}
            aiResponse={aiResponse}
            isAnalyzing={isAnalyzing}
          />
        </div>

        <div className="card mood-analysis-card">
          <h3>🧠 Daily Health & Wellness Tracker</h3>
          <p className="mood-question-label">How are you feeling today? Your wellness data helps our AI provide personalized healthcare insights.</p>
          <div className="mood-slider-container">
            <input
              type="range"
              min="0"
              max="100"
              value={moodScore}
              onChange={(e) => setMoodScore(Number(e.target.value))}
              style={{ width: '100%', marginTop: '10px' }}
            />
            <div className="mood-labels">
              <span>😞</span><span>😐</span><span>😊</span>
            </div>
          </div>
          <input
            type="text"
            className="short-thought-input"
            placeholder="Share your health thoughts (10 words max)"
            value={shortThought}
            onChange={(e) => setShortThought(e.target.value)}
            style={{ width: '100%', marginTop: '10px', padding: '5px' }}
          />
          <button
            style={{ marginTop: '10px', padding: '8px 12px', cursor: 'pointer' }}
            onClick={handleMoodSubmit}
          >
            📊 Analyze Wellness Data
          </button>
          {moodFeedback && <p style={{ marginTop: '10px', fontWeight: 'bold' }}>{moodFeedback}</p>}
        </div>

        
        <div className="card streak-card">
          <h3>🏆 Swadeshi Health Innovation Streak</h3>
          <div className="streak-display">
            <span id="streak-count">{streakCount}</span>
            <p>days of consistent health tracking!</p>
          </div>
          <p className="streak-message">{streakMessage}</p>
          <button
            onClick={updateStreak}
            className="btn btn-success"
            style={{
              marginTop: '10px',
              backgroundColor: '#138808',
              color: 'white',
              border: 'none',
              borderRadius: '8px',
              padding: '8px 12px',
              cursor: 'pointer'
            }}
          >
            ✅ Daily Health Check-in
          </button>
        </div>

        <div className="card sound-player-card">
          <h3>🎵 Therapeutic Soundscapes for Healing</h3>
          <p style={{ textAlign: 'center', marginBottom: 'var(--space-md)', color: 'var(--text-secondary)' }}>
            Indigenous healing sounds inspired by Ayurvedic practices
          </p>
          <div className="sound-buttons">
            <button
              className={`sound-btn ${currentSound === 'rain' ? 'active' : ''}`}
              onClick={() => toggleSound('rain')}
            >
              🌧️ Monsoon Rain
            </button>
            <button
              className={`sound-btn ${currentSound === 'forest' ? 'active' : ''}`}
              onClick={() => toggleSound('forest')}
            >
              🌳 Sacred Grove
            </button>
            <button
              className={`sound-btn ${currentSound === 'ocean' ? 'active' : ''}`}
              onClick={() => toggleSound('ocean')}
            >
              🌊 Healing Waters
            </button>
          </div>

          {audioUrl && (
            <audio
              src={audioUrl}
              controls
              autoPlay
              style={{ marginTop: '16px', width: '100%' }}
            />
          )}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;

