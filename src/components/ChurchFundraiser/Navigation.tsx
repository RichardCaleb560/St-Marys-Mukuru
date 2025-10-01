// components/Navigation/Navigation.tsx
import React from 'react';

const Navigation: React.FC = () => {
  return (
    <nav className="navigation">
      <div className="container">
        <ul>
          <li><a href="#about">About</a></li>
          <li><a href="#event">Event Details</a></li>
          <li><a href="#donate">Donate</a></li>
          <li><a href="#merchandise">T-Shirts</a></li>
          <li><a href="#contact">Contact</a></li>
        </ul>
      </div>

      <style jsx>{`
        .navigation {
          background-color: var(--primary);
          position: sticky;
          top: 0;
          z-index: 100;
          box-shadow: var(--shadow);
        }
        
        .navigation ul {
          display: flex;
          justify-content: center;
          list-style: none;
        }
        
        .navigation li {
          margin: 0;
        }
        
        .navigation a {
          display: block;
          color: white;
          text-decoration: none;
          padding: 15px 25px;
          transition: background-color 0.3s;
        }
        
        .navigation a:hover {
          background-color: rgba(255, 255, 255, 0.1);
        }
        
        @media (max-width: 768px) {
          .navigation ul {
            flex-direction: column;
          }
        }
      `}</style>
    </nav>
  );
};

export default Navigation;