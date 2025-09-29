import { Link } from "react-router-dom";
import { useState } from "react";
import "../styles/global.css";

export default function Resources() {
  const [activeSection, setActiveSection] = useState(null);
  const [showTestResult, setShowTestResult] = useState(false);
  const [userAnswers, setUserAnswers] = useState(Array(10).fill(''));
  const [score, setScore] = useState(0);
  const [activeGame, setActiveGame] = useState(null);

  const stories = [
    { title: "Indigenous Healing Success: From Ayurveda to AI", description: "How traditional Indian medicine is being enhanced with modern MedTech innovations.", link: "#" },
    { title: "Student Innovation Journey: Biotech Breakthrough", description: "A Delhi student's story of developing low-cost diagnostic tools for rural healthcare.", link: "#" },
    { title: "Swadeshi Healthcare Revolution", description: "Real case studies of indigenous medical device innovations transforming patient care.", link: "#" },
  ];

  const music = [
    { title: "Sacred Om Frequency Healing (528 Hz)", link: "#" },
    { title: "Vedic Mantras for Digital Detox", link: "#" },
    { title: "Chakra Balancing Soundscapes", link: "#" },
    { title: "Classical Ragas for Mental Wellness", link: "#" },
  ];

  const jokes = [
    "Why did the Ayurvedic doctor carry a smartphone? To check the patient's digital pulse! 📱😄",
    "What did the AI health assistant say to the stressed student? 'Take a deep breath and remember - even supercomputers need to reboot!' 🤖😌",
    "Why did the yoga app go to therapy? It had too many downward-facing bugs! 🧘‍♀️😂",
  ];

  const exercises = [
    "Pranayama (Breathing): Practice 4-7-8 breathing technique for 5 minutes",
    "Digital Eye Yoga: 20-20-20 rule - every 20 minutes, look at something 20 feet away for 20 seconds",
    "Surya Namaskara (Sun Salutation): 3 rounds to energize your body and mind",
    "Mindful Tech Break: Put devices aside and practice 5 minutes of mindful walking"
  ];

  const quickTest = [
    { question: "Do you spend more than 4 hours daily on digital devices for non-academic purposes?", options: ["Yes", "No"] },
    { question: "Do you experience eye strain or headaches from prolonged screen time?", options: ["Yes", "No"] },
    { question: "Do you feel anxious when disconnected from internet or social media?", options: ["Yes", "No"] },
    { question: "Do you skip meals or delay eating due to digital device usage?", options: ["Yes", "No"] },
    { question: "Do you consume excessive caffeine to stay alert for digital activities?", options: ["Yes", "No"] },
    { question: "Do you experience sleep disruption due to late-night device usage?", options: ["Yes", "No"] },
    { question: "Do you have poor posture from prolonged device usage?", options: ["Yes", "No"] },
    { question: "Do you feel mentally fatigued from information overload?", options: ["Yes", "No"] },
    { question: "Do you check devices immediately upon waking up?", options: ["Yes", "No"] },
    { question: "Do you avoid physical activities in favor of digital entertainment?", options: ["Yes", "No"] },
  ];

  const handleAnswerChange = (index, answer) => {
    const updatedAnswers = [...userAnswers];
    updatedAnswers[index] = answer;
    setUserAnswers(updatedAnswers);
  };

  const submitTest = () => {
    let totalScore = 0;
    userAnswers.forEach(answer => {
      if (answer === "Yes") totalScore += 1;
    });
    setScore(totalScore);
    setShowTestResult(true);
  };

  // --- Tic Tac Toe Component ---
  const TicTacToe = () => {
    const [board, setBoard] = useState(Array(9).fill(null));
    const [isXNext, setIsXNext] = useState(true);

    const winner = calculateWinner(board);

    function calculateWinner(board) {
      const lines = [
        [0, 1, 2],
        [3, 4, 5],
        [6, 7, 8],
        [0, 3, 6],
        [1, 4, 7],
        [2, 5, 8],
        [0, 4, 8],
        [2, 4, 6],
      ];
      for (const [a, b, c] of lines) {
        if (board[a] && board[a] === board[b] && board[a] === board[c]) {
          return board[a];
        }
      }
      return null;
    }

    const handleClick = (index) => {
      if (board[index] || winner) return;
      const newBoard = [...board];
      newBoard[index] = isXNext ? "X" : "O";
      setBoard(newBoard);
      setIsXNext(!isXNext);
    };

    return (
      <div style={{ marginTop: "15px", textAlign: "center" }}>
        <h4 style={{ marginBottom: "10px" }}>{winner ? `Winner: ${winner}` : `Turn: ${isXNext ? "X" : "O"}`}</h4>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 70px)", gap: "8px", justifyContent: "center" }}>
          {board.map((cell, i) => (
            <button
              key={i}
              onClick={() => handleClick(i)}
              style={{
                width: "70px",
                height: "70px",
                fontSize: "24px",
                background: "#ffffff",
                border: "2px solid #ddd",
                borderRadius: "8px",
                cursor: "pointer",
                fontWeight: "bold"
              }}
            >
              {cell}
            </button>
          ))}
        </div>
        <button
          onClick={() => setBoard(Array(9).fill(null))}
          className="btn primary-btn"
          style={{ marginTop: "15px" }}
        >
          Reset
        </button>
      </div>
    );
  };

  // --- Reaction Game Component ---
  const ReactionGame = () => {
    const [gameState, setGameState] = useState("waiting");
    const [startTime, setStartTime] = useState(null);
    const [reactionTime, setReactionTime] = useState(null);

    const startGame = () => {
      setGameState("waiting");
      setReactionTime(null);
      const delay = Math.floor(Math.random() * 3000) + 2000;
      setTimeout(() => {
        setGameState("ready");
        setStartTime(Date.now());
      }, delay);
    };

    const handleClick = () => {
      if (gameState === "ready") {
        setReactionTime(Date.now() - startTime);
        setGameState("done");
      }
    };

    return (
      <div style={{ marginTop: "15px", textAlign: "center" }}>
        <h4>⚡ Test Your Reaction Speed</h4>
        {gameState === "waiting" && (
          <button className="btn primary-btn" onClick={startGame}>Start</button>
        )}
        {gameState === "ready" && (
          <div
            onClick={handleClick}
            style={{
              background: "#ffebee",
              padding: "30px",
              borderRadius: "12px",
              marginTop: "10px",
              cursor: "pointer",
              textAlign: "center",
              fontWeight: "bold",
              border: "2px solid #e57373"
            }}
          >
            CLICK NOW!
          </div>
        )}
        {gameState === "done" && (
          <p style={{ marginTop: "10px", fontWeight: "bold" }}>
            Your Reaction Time: <strong>{reactionTime} ms</strong>
          </p>
        )}
      </div>
    );
  };

  return (
    <div className="dashboard-container">
      <nav className="navbar">
        <div className="navbar-left">
          <Link to="/dashboard" className="nav-item">🏠 Innovation Hub</Link>
          <Link to="/resources" className="nav-item active">📚 MedTech Resources</Link>
          <Link to="/community" className="nav-item">🤝 Healthcare Community</Link>
          <Link to="/chatbot" className="nav-item">🤖 AI Health Assistant</Link>
        </div>
        <div className="navbar-center">
          <span className="healhub-brand">
            <span className="brand-icon">🏥🇮🇳</span> Swadeshi MedTech Hub
          </span>
          <Link to="/about" className="nav-item">Innovation Story</Link>
        </div>
      </nav>

      <div className="content-box resources-container" style={{ textAlign: "center" }}>
        <div style={{ marginBottom: '2rem', textAlign: 'center' }}>
          <h1 style={{ fontSize: '2.5rem', marginBottom: 'var(--space-md)' }}>🚀 MedTech Innovation Resources</h1>
          <p style={{ fontSize: '1.1rem', color: 'var(--text-secondary)', maxWidth: '800px', margin: '0 auto' }}>
            Discover cutting-edge healthcare tools, indigenous medical knowledge, and biotech innovations
            designed to support Atmanirbhar Bharat's vision for self-reliant healthcare.
          </p>
        </div>

        {/* Ayurvedic & Indigenous Health Stories */}
        <button className="btn btn-gradient" onClick={() => setActiveSection(activeSection === "stories" ? null : "stories")}>
          📜 Ayurvedic Healing Stories & Case Studies
        </button>
        {activeSection === "stories" && (
          <div className="challenge-grid">
            {stories.map((story, idx) => (
              <div key={idx} className="challenge-card">
                <h3>{story.title}</h3>
                <p>{story.description}</p>
                <a href={story.link} target="_blank" rel="noreferrer" className="btn primary-btn">Read More</a>
              </div>
            ))}
          </div>
        )}

        {/* Indigenous Sound Therapy & Biofrequency Healing */}
        <button className="btn btn-gradient" onClick={() => setActiveSection(activeSection === "music" ? null : "music")}>
          🌶️ Indigenous Sound Therapy & Healing Frequencies
        </button>
        {activeSection === "music" && (
          <div className="challenge-grid">
            {music.map((track, idx) => (
              <div key={idx} className="challenge-card">
                <h3>{track.title}</h3>
                <a href={track.link} target="_blank" rel="noreferrer" className="btn primary-btn">Listen</a>
              </div>
            ))}
          </div>
        )}

        {/* Laughter Therapy - Ancient Indian Hasya Yoga */}
        <button className="btn btn-gradient" onClick={() => setActiveSection(activeSection === "jokes" ? null : "jokes")}>
          😂 Hasya Yoga - Therapeutic Laughter Therapy
        </button>
        {activeSection === "jokes" && (
          <div className="challenge-grid">
            {jokes.map((joke, idx) => (
              <div key={idx} className="challenge-card">
                <p>{joke}</p>
              </div>
            ))}
          </div>
        )}

        {/* Yoga & Pranayama - Digital Wellness */}
        <button className="btn btn-gradient" onClick={() => setActiveSection(activeSection === "exercises" ? null : "exercises")}>
          🧘‍♀️ Digital Detox Yoga & Pranayama
        </button>
        {activeSection === "exercises" && (
          <div className="challenge-grid">
            {exercises.map((exercise, idx) => (
              <div key={idx} className="challenge-card">
                <p>{exercise}</p>
              </div>
            ))}
          </div>
        )}

        {/* AI-Powered Health Assessment */}
        <button className="btn btn-gradient" onClick={() => setActiveSection(activeSection === "test" ? null : "test")}>
          🤖 AI-Powered Lifestyle & Digital Wellness Assessment
        </button>
        {activeSection === "test" && (
          <div style={{ marginTop: '15px' }}>
            {!showTestResult ? (
              <div>
                {quickTest.map((q, idx) => (
                  <div key={idx} style={{ marginBottom: '15px' }}>
                    <p>{idx + 1}. {q.question}</p>
                    {q.options.map((option, oIdx) => (
                      <label key={oIdx} style={{ marginRight: '10px' }}>
                        <input
                          type="radio"
                          name={`q${idx}`}
                          value={option}
                          checked={userAnswers[idx] === option}
                          onChange={() => handleAnswerChange(idx, option)}
                        /> {option}
                      </label>
                    ))}
                  </div>
                ))}
                <button className="btn primary-btn" onClick={submitTest}>Submit Test</button>
              </div>
            ) : (
              <div style={{ marginTop: '15px', fontWeight: 'bold', padding: 'var(--space-lg)', background: 'var(--bg-secondary)', borderRadius: 'var(--radius-md)' }}>
                <p style={{ fontSize: '1.2rem', marginBottom: 'var(--space-md)' }}>Your Digital Wellness Score: {score} / {quickTest.length}</p>
                {score > 6
                  ? <div>
                      <p style={{ color: 'var(--accent-error)' }}>⚠️ Your digital lifestyle may need optimization for better health.</p>
                      <p style={{ marginTop: 'var(--space-sm)', fontSize: '0.95rem' }}>Recommendation: Try our Digital Detox Yoga sessions and consider implementing the 'Digital Sunset' practice - no devices 1 hour before sleep.</p>
                    </div>
                  : score > 3
                    ? <div>
                        <p style={{ color: 'var(--accent-warning)' }}>🟡 Your digital wellness is moderate. Small improvements can make a big difference!</p>
                        <p style={{ marginTop: 'var(--space-sm)', fontSize: '0.95rem' }}>Recommendation: Practice the 20-20-20 eye exercise and integrate short mindfulness breaks into your daily routine.</p>
                      </div>
                    : <div>
                        <p style={{ color: 'var(--accent-secondary)' }}>✅ Excellent! You maintain healthy digital habits aligned with Ayurvedic principles of balance.</p>
                        <p style={{ marginTop: 'var(--space-sm)', fontSize: '0.95rem' }}>Keep up the great work! Consider sharing your wellness practices with our healthcare community.</p>
                      </div>
                }
              </div>
            )}
          </div>
        )}

        {/* Therapeutic Gaming - Cognitive Health */}
        <button className="btn btn-gradient" onClick={() => setActiveSection(activeSection === "games" ? null : "games")}>
          🧠 Cognitive Health Games - Neuroplasticity Training
        </button>
        {activeSection === "games" && (
          <div style={{ marginTop: "20px" }}>
            <h3 style={{ marginBottom: "15px" }}>Choose a Game</h3>

            <div style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: "15px",
              maxWidth: "400px",
              margin: "0 auto"
            }}>
              <button className="btn primary-btn" style={{ width: "100%" }} onClick={() => setActiveGame("ticTacToe")}>
                ❌⭕ Tic Tac Toe
              </button>
              <button className="btn primary-btn" style={{ width: "100%" }} onClick={() => setActiveGame("reaction")}>
                ⚡ Reaction Speed
              </button>
            </div>

            {activeGame === "ticTacToe" && <TicTacToe />}
            {activeGame === "reaction" && <ReactionGame />}
          </div>
        )}

      </div>
    </div>
  );
}

