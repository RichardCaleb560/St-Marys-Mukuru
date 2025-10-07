// components/Navigation/Navigation.tsx
import React from 'react';

const Navigation: React.FC = () => {
  return (
    <nav className="navigation">
      <div className="container">
        <div className="nav-scroll-container">
          <ul className="nav-list">
            <li><a href="#about">About</a></li>
            <li><a href="#event">Event Details</a></li>
            <li><a href="#donate">Donate</a></li>
            <li><a href="#merchandise">T-Shirts</a></li>
            <li><a href="#contact">Contact</a></li>
          </ul>
        </div>
      </div>

      <style jsx>{`
        .navigation {
          background-color: var(--primary);
          position: sticky;
          top: 0;
          z-index: 100;
          box-shadow: var(--shadow);
        }
        
        .container {
          width: 100%;
          max-width: 1200px;
          margin: 0 auto;
          padding: 0 15px;
        }
        
        .nav-scroll-container {
          width: 100%;
          overflow-x: auto;
          overflow-y: hidden;
          -webkit-overflow-scrolling: touch;
          scrollbar-width: none; /* Firefox */
          -ms-overflow-style: none; /* IE and Edge */
        }
        
        .nav-scroll-container::-webkit-scrollbar {
          display: none; /* Chrome, Safari and Opera */
        }
        
        .nav-list {
          display: flex;
          justify-content: center;
          list-style: none;
          margin: 0;
          padding: 0;
          min-width: min-content; /* Allow content to determine minimum width */
          white-space: nowrap;
        }
        
        .navigation li {
          margin: 0;
          flex-shrink: 0; /* Prevent items from shrinking */
        }
        
        .navigation a {
          display: block;
          color: white;
          text-decoration: none;
          padding: 15px 20px;
          transition: all 0.3s ease;
          font-weight: 500;
          text-align: center;
          border-bottom: 2px solid transparent;
        }
        
        .navigation a:hover {
          background-color: rgba(255, 255, 255, 0.1);
          border-bottom-color: rgba(255, 255, 255, 0.3);
        }
        
        /* Active state for better UX */
        .navigation a:active {
          background-color: rgba(255, 255, 255, 0.2);
        }
        
        /* Desktop - Center the navigation */
        @media (min-width: 769px) {
          .nav-list {
            justify-content: center;
          }
          
          .navigation a {
            padding: 15px 25px;
          }
        }
        
        /* Tablet */
        @media (max-width: 768px) {
          .nav-list {
            justify-content: flex-start;
            padding: 5px 0;
          }
          
          .navigation a {
            padding: 12px 18px;
            font-size: 0.95rem;
          }
          
          .container {
            padding: 0 10px;
          }
        }
        
        /* Mobile */
        @media (max-width: 480px) {
          .nav-list {
            justify-content: flex-start;
            padding: 3px 0;
          }
          
          .navigation a {
            padding: 10px 15px;
            font-size: 0.9rem;
          }
          
          .container {
            padding: 0 8px;
          }
        }
        
        /* Small mobile devices */
        @media (max-width: 360px) {
          .navigation a {
            padding: 8px 12px;
            font-size: 0.85rem;
          }
        }
        
        /* Optional: Add gradient fade on edges to indicate scrollability */
        .nav-scroll-container {
          position: relative;
        }
        
        .nav-scroll-container::before,
        .nav-scroll-container::after {
          content: '';
          position: absolute;
          top: 0;
          bottom: 0;
          width: 20px;
          pointer-events: none;
          z-index: 1;
          opacity: 0;
          transition: opacity 0.3s ease;
        }
        
        .nav-scroll-container::before {
          left: 0;
          background: linear-gradient(to right, var(--primary) 0%, transparent 100%);
        }
        
        .nav-scroll-container::after {
          right: 0;
          background: linear-gradient(to left, var(--primary) 0%, transparent 100%);
        }
        
        /* Show gradients when scrollable */
        .nav-scroll-container.scrollable::before,
        .nav-scroll-container.scrollable::after {
          opacity: 1;
        }
      `}</style>
    </nav>
  );
};

export default Navigation;