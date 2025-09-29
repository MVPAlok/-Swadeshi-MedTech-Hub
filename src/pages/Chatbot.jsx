import { useState, useRef, useEffect } from "react";
import { Link } from "react-router-dom";
import "../styles/global.css";

export default function Chatbot() {
  const [messages, setMessages] = useState([
    {
      text: "Namaste! I'm Saksham, your AI-powered health companion built with indigenous knowledge and cutting-edge MedTech. I integrate Ayurvedic principles with modern healthcare insights to support your wellness journey. How can I assist you today? 🙏🇮🇳",
      sender: "bot",
    },
  ]);
  const [inputText, setInputText] = useState("");
  const [loading, setLoading] = useState(false);
  const chatWindowRef = useRef(null);

  useEffect(() => {
    if (chatWindowRef.current) {
      chatWindowRef.current.scrollTop = chatWindowRef.current.scrollHeight;
    }
  }, [messages]);

  const formatBotReply = (text) => {
    return text
      .replace(/### (.*?)\n?/g, '<h4>$1</h4>')
      .replace(/- \*\*(.*?)\*\* \((.*?)\) – (.*?)\n?/g, '<li><strong>$1</strong> <em>($2)</em>: $3</li>')
      .replace(/- (.*?)\n?/g, '<li>$1</li>')
      .replace(/\n/g, '<br>');
  };

  const handleSendMessage = async () => {
    if (inputText.trim() === "") return;

    const newUserMessage = { text: inputText, sender: "user" };
    setMessages((prevMessages) => [...prevMessages, newUserMessage]);

    const messageToSend = inputText;
    setInputText("");
    setLoading(true);

    try {
      const response = await fetch("https://heal-hub-healing-3.onrender.com/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: messageToSend }),
      });

      const data = await response.json();
      console.log("Saksham response:", data);

      if (data.message) {
        setMessages((prevMessages) => [
          ...prevMessages,
          { text: data.message, sender: "bot" },
        ]);
      } else {
        setMessages((prevMessages) => [
          ...prevMessages,
          {
            text: "⚠️ No response received. Please try again later.",
            sender: "bot",
          },
        ]);
      }
    } catch (error) {
      console.error("Error fetching Saksham response:", error);
      setMessages((prevMessages) => [
        ...prevMessages,
        {
          text: "⚠️ Oops! Something went wrong. You're not alone—let's try again in a moment.",
          sender: "bot",
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="dashboard-container">
      <nav className="navbar">
        <div className="navbar-left">
          <Link to="/dashboard" className="nav-item">🏠 Innovation Hub</Link>
          <Link to="/resources" className="nav-item">📚 MedTech Resources</Link>
          <Link to="/community" className="nav-item">🤝 Healthcare Community</Link>
          <Link to="/chatbot" className="nav-item active">🤖 AI Health Assistant</Link>
        </div>
        <div className="navbar-center">
          <span className="healhub-brand">
            <span className="brand-icon">🏥🇮🇳</span> Swadeshi MedTech Hub
          </span>
          <Link to="/about" className="nav-item">Innovation Story</Link>
        </div>
      </nav>

      <div className="content-box chatbot-container">
        <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
          <h2 style={{ fontSize: '2rem', marginBottom: 'var(--space-md)' }}>🤖 Saksham AI - Your Swadeshi Health Assistant</h2>
          <p className="chat-intro" style={{ fontSize: '1.1rem', color: 'var(--text-secondary)', maxWidth: '700px', margin: '0 auto' }}>
            Meet Saksham, India's first AI health companion that combines ancient Ayurvedic wisdom with 
            modern MedTech innovations. Get personalized health insights, wellness guidance, and connect 
            with indigenous healthcare knowledge. 🇮🇳❤️
          </p>
        </div>

        <div className="chat-window" ref={chatWindowRef}>
          {messages.map((m, index) => (
            <div key={index} className={`message ${m.sender === "user" ? "sent" : "received"}`}>
              {m.sender === "bot" ? (
                <div
                  className="bot-reply"
                  dangerouslySetInnerHTML={{ __html: formatBotReply(m.text) }}
                />
              ) : (
                m.text
              )}
            </div>
          ))}
          {loading && <div className="message received">⏳ Saksham is thinking...</div>}
        </div>

        <div className="chat-input-area">
          <input
            type="text"
            placeholder="Type your message..."
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleSendMessage()}
          />
          <button onClick={handleSendMessage} disabled={loading}>
            {loading ? "..." : "Send"}
          </button>
        </div>

        {/* Enhanced Disclaimer */}
        <div className="chat-disclaimer" style={{ 
          background: 'var(--bg-secondary)', 
          padding: 'var(--space-lg)', 
          borderRadius: 'var(--radius-md)', 
          marginTop: 'var(--space-lg)',
          borderLeft: '4px solid var(--accent-primary)'
        }}>
          <p style={{ margin: 0, fontSize: '0.9rem', lineHeight: 1.6 }}>
            🇮🇳 <strong>Swadeshi AI Notice:</strong> Saksham represents India's innovation in healthcare AI, 
            combining traditional wellness knowledge with modern technology. While designed to provide 
            helpful health insights, please consult qualified healthcare professionals for serious 
            medical concerns. This AI assistant supports Atmanirbhar Bharat's vision for indigenous 
            healthcare technology.
          </p>
        </div>
      </div>
    </div>
  );
}