// EduBot.jsx
import React from 'react';
import { useNavigate } from 'react-router-dom';

const EduBot = () => {
  const navigate = useNavigate();

  return (
    /* We use overflow-hidden on the main container to prevent the whole page from scrolling */
    <div className="macrotek-gradient vh-100 d-flex flex-column overflow-hidden">
      
      {/* Header - Fixed height */}
      <nav className="navbar navbar-dark py-3 px-4 shadow-sm" style={{ backgroundColor: 'rgba(46, 0, 62, 0.9)', zIndex: 10 }}>
        <button 
          className="btn btn-outline-light btn-sm fw-bold" 
          onClick={() => navigate('/')}
        >
          <i className="bi bi-arrow-left me-2"></i>Back to Gallery
        </button>
        <span className="navbar-brand mb-0 h4 fw-bold mx-auto text-white d-none d-md-inline">
           <i className="bi bi-mortarboard-fill me-2"></i>EduBot Assistant
        </span>
      </nav>

      {/* Main Chat Area - Expanded to fill remaining space */}
      <main className="flex-grow-1 container-fluid p-0 d-flex justify-content-center align-items-center" style={{ backgroundColor: 'rgba(0,0,0,0.1)' }}>
        <div className="col-12 col-lg-10 h-100 p-3 p-md-4">
          
          <div className="card h-100 shadow-lg border-0 shadow" style={{ borderRadius: '15px', overflow: 'hidden' }}>
            {/* By setting the card-body to h-100 and the iframe to h-100, 
                the n8n chat will handle its own scrolling properly 
            */}
            <div className="card-body p-0 h-100">
              <iframe
                src="http://n8n.macrotek-edubot.cloud:5678/webhook/163b1854-21bc-4d70-9ccd-5f5e4ea9d401/chat" 
                style={{ width: '100%', height: '100%', border: 'none' }}
                title="n8n EduBot"
                allow="microphone"
              ></iframe>
            </div>
          </div>

        </div>
      </main>

      {/* Footer - Minimalist */}
      <footer className="py-2 text-center text-white-50" style={{ fontSize: '0.8rem', backgroundColor: 'rgba(0,0,0,0.2)' }}>
        Macrotek AI Assistant Interface
      </footer>
    </div>
  );
};

export default EduBot;