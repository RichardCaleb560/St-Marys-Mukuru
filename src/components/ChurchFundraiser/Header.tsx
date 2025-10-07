// components/Header/Header.tsx
import React from 'react';

interface HeaderProps {
  onDonateClick: () => void;
}

const Header: React.FC<HeaderProps> = ({ onDonateClick }) => {
  return (
    <header className="header">
      <div className="container">
        <div className="logo">
          <i className="fas fa-church"></i>
        </div>
        <h1 className="church-name">St. Mary&apos;s Catholic Parish Mukuru</h1>
        <p className="tagline">Step In Faith - For Church Construction</p>
        
        <div className="header-content">
          <div className="header-text">
            <h2 className="event-title">Charity Walk</h2>
            <p className="event-subtitle">Join us in building our church</p>
            <p className="event-date">October 18, 2025</p>
            <div className="cta-buttons">
              <button 
                className="cta-button" 
                onClick={onDonateClick}
              >
                Donate Now
              </button>
              <a href="#merchandise" className="cta-button secondary">Buy T-Shirts</a>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        .header {
          background: linear-gradient(rgba(26, 75, 140, 0.9), rgba(26, 75, 140, 0.9)), url('https://images.unsplash.com/photo-1518837695005-2083093ee35b?ixlib=rb-4.0.3&auto=format&fit=crop&w=1926&q=80');
          background-size: cover;
          background-position: center;
          color: white;
          padding: 20px 0;
          text-align: center;
          position: relative;
          display: flex;
          align-items: center;
        }
        
        .container {
          width: 100%;
          max-width: 1200px;
          margin: 0 auto;
          padding: 0 20px;
        }
        
        .logo {
          font-size: 2.5rem;
          margin-bottom: 10px;
        }
        
        .church-name {
          font-size: 1.8rem;
          margin-bottom: 5px;
        }
        
        .tagline {
          font-size: 1.2rem;
          margin-bottom: 20px;
          font-style: italic;
        }
        
        .header-content {
          display: flex;
          justify-content: center;
          align-items: center;
          padding: 40px 0;
          width: 100%;
        }
        
        .header-text {
          max-width: 800px;
          margin: 0 auto;
        }
        
        .event-title {
          font-size: 2.5rem;
          margin-bottom: 10px;
          text-transform: uppercase;
          letter-spacing: 2px;
        }
        
        .event-subtitle {
          font-size: 1.5rem;
          margin-bottom: 20px;
        }
        
        .event-date {
          font-size: 1.8rem;
          font-weight: bold;
          margin-bottom: 30px;
          color: var(--secondary);
        }
        
        .cta-buttons {
          display: flex;
          justify-content: center;
          gap: 20px;
          flex-wrap: wrap;
        }
        
        .cta-button {
          display: inline-block;
          background-color: var(--secondary);
          color: var(--dark);
          padding: 12px 30px;
          border-radius: 30px;
          text-decoration: none;
          font-weight: bold;
          font-size: 1.1rem;
          transition: all 0.3s ease;
          border: none;
          cursor: pointer;
          min-width: 150px;
        }
        
        .cta-button.secondary {
          background-color: transparent;
          color: white;
          border: 2px solid var(--secondary);
        }
        
        .cta-button:hover {
          background-color: #e6c12e;
          transform: translateY(-3px);
          box-shadow: var(--shadow);
        }
        
        .cta-button.secondary:hover {
          background-color: var(--secondary);
          color: var(--dark);
        }
        
        @media (max-width: 768px) {
          .header {
            min-height: auto;
            padding: 40px 0;
          }
          
          .event-title {
            font-size: 2rem;
          }
          
          .cta-buttons {
            flex-direction: column;
            align-items: center;
          }
          
          .cta-button {
            width: 200px;
            margin: 5px 0;
          }
        }
        
        @media (max-width: 480px) {
          .church-name {
            font-size: 1.4rem;
          }
          
          .event-title {
            font-size: 1.8rem;
          }
          
          .event-subtitle {
            font-size: 1.2rem;
          }
          
          .event-date {
            font-size: 1.4rem;
          }
        }
      `}</style>
    </header>
  );
};

export default Header;