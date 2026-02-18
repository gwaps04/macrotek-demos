import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';

const MacroBot = () => {
  const navigate = useNavigate();
  const chatContainerRef = useRef(null);
  
  const [hasStarted, setHasStarted] = useState(false);
  const [messages, setMessages] = useState([]);
  const [isTyping, setIsTyping] = useState(false);

  // Auto-scroll logic
  useEffect(() => {
    if (chatContainerRef.current) {
      chatContainerRef.current.scrollTop = chatContainerRef.current.scrollHeight;
    }
  }, [messages, isTyping]);

  const handleNode = (nodeId, userText = null) => {
    // 1. Instantly show the user's click in the chat
    if (userText) {
      setMessages((prev) => [...prev, { sender: 'user', text: userText }]);
    }

    // 2. Start the "Typing" animation
    setIsTyping(true);

    // 3. Set a delay (1500ms = 1.5 seconds) to simulate thinking
    setTimeout(() => {
      let nextMessage = { sender: 'bot' };

      switch (nodeId) {
        case 1:
          nextMessage.text = "Hi! I'm MacroBot, your guide to Macrotek Digital Solutions. I'm here to show you how we help businesses and schools automate their work. What would you like to explore?";
          nextMessage.options = [
            { text: "Our Mission", nextNode: 2 },
            { text: "How We Build Storefronts & Bots", nextNode: 3 },
            { text: "✓ Success Stories", nextNode: 4 },
            { text: "Why Automate?", nextNode: 5 },
            { text: "Contact Us", nextNode: 6 }
          ];
          break;

        case 2:
          nextMessage.text = "At Macrotek, we believe technology should work for people—not the other way around. We build automation that saves hours, reduces stress, and lets you focus on what matters most.";
          nextMessage.options = [
            { text: "How do you do that?", nextNode: 3 },
            { text: "Tell me more about your values", nextNode: '2a' },
            { text: "Back to Main Menu", nextNode: 1 }
          ];
          break;

        case '2a':
          nextMessage.text = "At Macrotek, we value innovation and integrity. We build secure, scalable systems tailored to your unique workflows. As a reliable digital partner, we simplify technology to ensure real business growth.";
          nextMessage.options = [
            { text: "Back to Mission", nextNode: 2 },
            { text: "Back to Main Menu", nextNode: 1 }
          ];
          break;

        case 3:
          nextMessage.text = "At Macrotek, we start by understanding your biggest challenges to design custom automation. We build everything from professional storefront websites to robust enterprise-level applications and systems tailored to your scope.";
          nextMessage.options = [
            { text: "What tools do you use?", nextNode: '3a' },
            { text: "How long does it take?", nextNode: '3b' },
            { text: "Back to Main Menu", nextNode: 1 }
          ];
          break;

        case '3a':
          nextMessage.text = "We power your growth using a modern tech stack: React, Supabase, and PostgreSQL. We also specialize in high-level integrations using n8n, Zapier, and GoHigh Level to connect your tools to CRMs like HubSpot and Monday.com.";
          nextMessage.options = [
            { text: "Back to How We Build", nextNode: 3 },
            { text: "Back to Main Menu", nextNode: 1 }
          ];
          break;

        case '3b':
          nextMessage.text = "Our timelines: Static Storefronts (1-2 weeks), Custom Business Systems (4-8 weeks), and Enterprise Applications (3-6 months). We focus on an iterative process to get you results quickly.";
          nextMessage.options = [
            { text: "Back to How We Build", nextNode: 3 },
            { text: "Back to Main Menu", nextNode: 1 }
          ];
          break;

        case 4:
          nextMessage.text = "Here are a couple of wins from our clients:\n\n• Local Salon: Automated booking, 20% revenue boost.\n• University: FAQ bot reduced admin emails by 60%.\n• Real Estate: Lead qualification bot saved agents 10 hours/week.";
          nextMessage.options = [
            { text: "Tell me one more story!", nextNode: '4a' },
            { text: "I want this for my business", nextNode: 6 },
            { text: "Back to Main Menu", nextNode: 1 }
          ];
          break;

        case '4a':
          nextMessage.text = "One more: A nonprofit used our bot to handle donor inquiries and automate thank-you messages. They saved 15 hours a month and saw a 30% increase in engagement.";
          nextMessage.options = [
            { text: "Back to Success Stories", nextNode: 4 },
            { text: "Back to Main Menu", nextNode: 1 }
          ];
          break;

        case 5:
          nextMessage.text = "In 2026, automation is a necessity. It helps you streamline operations (saving ~3 hours/week per worker), enhance customer experience, and scale growth without increasing costs.";
          nextMessage.options = [
            { text: "How can I start?", nextNode: 6 },
            { text: "Back to Main Menu", nextNode: 1 }
          ];
          break;

        case 6:
          nextMessage.text = "Ready to talk? We'd love to hear about your project. Email us at jeisonmillena@gmail.com or call 09563355850 to schedule a chat!";
          nextMessage.options = [
            { text: "Back to Main Menu", nextNode: 1 }
          ];
          break;

        default:
          nextMessage.text = "Let's head back to the main menu.";
          nextMessage.options = [{ text: "Back to Main Menu", nextNode: 1 }];
      }

      // 4. Add the bot message and stop the typing animation
      setMessages((prev) => [...prev, nextMessage]);
      setIsTyping(false);
    }, 1500); 
  };

  const startChat = () => {
    setHasStarted(true);
    handleNode(1);
  };

  return (
    <div className="macrotek-gradient d-flex align-items-center justify-content-center" style={{ minHeight: '100vh' }}>
      <div className="container" style={{ maxWidth: '600px' }}>
        
        <button onClick={() => navigate('/')} className="btn btn-link text-white mb-3 p-0 text-decoration-none">
          <i className="bi bi-arrow-left me-2"></i> Back to Gallery
        </button>

        <div className="card shadow-lg border-0" style={{ borderRadius: '24px', overflow: 'hidden', height: '85vh' }}>
          
          <div className="card-header bg-white py-3 border-0 d-flex align-items-center shadow-sm">
            <div className="rounded-circle gradient-bot-macro d-flex align-items-center justify-content-center me-3 shadow-sm" style={{ width: '48px', height: '48px' }}>
              <i className="bi bi-robot text-white fs-4"></i>
            </div>
            <div className="flex-grow-1">
              <h5 className="mb-0 fw-bold text-dark">MacroBot</h5>
              <div className="d-flex align-items-center">
                <span className="bg-success rounded-circle me-2" style={{ width: '8px', height: '8px' }}></span>
                <small className="text-muted fw-medium">Active Now</small>
              </div>
            </div>
          </div>

          <div ref={chatContainerRef} className="card-body bg-light d-flex flex-column p-4" style={{ overflowY: 'auto' }}>
            {!hasStarted ? (
              <div className="text-center my-auto">
                <div className="mb-4 d-inline-block p-4 rounded-circle bg-white shadow-sm">
                  <i className="bi bi-robot display-3 text-primary opacity-75"></i>
                </div>
                <h2 className="fw-bold mb-2">Automate Your Workflow</h2>
                <button className="btn btn-lg px-5 py-3 rounded-pill text-white gradient-bot-macro shadow-lg border-0 fw-bold" onClick={startChat}>
                  Get Started
                </button>
              </div>
            ) : (
              <div className="d-flex flex-column gap-3">
                {messages.map((msg, index) => (
                  <div key={index} className={`d-flex flex-column ${msg.sender === 'user' ? 'align-items-end' : 'align-items-start'}`}>
                    <div 
                      className={`p-3 shadow-sm rounded-4 border ${msg.sender === 'user' ? 'bg-primary text-white border-primary' : 'bg-white text-dark border-light'}`} 
                      style={{ 
                        maxWidth: '88%', 
                        borderBottomLeftRadius: msg.sender === 'bot' ? '4px' : '20px',
                        borderBottomRightRadius: msg.sender === 'user' ? '4px' : '20px',
                        whiteSpace: 'pre-line'
                      }}
                    >
                      {msg.text}
                    </div>
                    
                    {index === messages.length - 1 && msg.sender === 'bot' && msg.options && (
                      <div className="d-flex flex-wrap gap-2 mt-3 animate__animated animate__fadeIn">
                        {msg.options.map((opt, i) => (
                          <button 
                            key={i} 
                            className="btn btn-outline-primary rounded-pill bg-white shadow-sm btn-sm py-2 px-3 fw-semibold"
                            onClick={() => handleNode(opt.nextNode, opt.text)}
                          >
                            {opt.text}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
                
                {/* Typing Indicator Bubble */}
                {isTyping && (
                  <div className="d-flex align-items-start mb-3">
                    <div className="bg-white p-3 rounded-4 shadow-sm border border-light" style={{ borderBottomLeftRadius: '4px' }}>
                      <div className="typing-dots d-flex gap-1 align-items-center" style={{ height: '1.2rem' }}>
                        <span className="dot"></span>
                        <span className="dot"></span>
                        <span className="dot"></span>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default MacroBot;