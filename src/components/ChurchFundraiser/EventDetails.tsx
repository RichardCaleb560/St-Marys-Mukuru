// components/EventDetail/EventDetail.tsx
import React from 'react';

const EventDetail: React.FC = () => {
  return (
    <section id="event" className="event-details-section">
      <div className="container">
        <h2 className="section-title">Event Details</h2>
        <div className="details-grid">
          <div className="detail-card">
            <i className="fas fa-map-marker-alt"></i>
            <h3>Location</h3>
            <p className='text-gray-900'><strong>St. Mary&apos;s Catholic Parish Grounds</strong><br />Mukuru, Nairobi</p>
          </div>
          <div className="detail-card">
            <i className="fas fa-calendar-alt"></i>
            <h3>Date & Time</h3>
            <p className='text-gray-900'><strong>Saturday, October 18, 2025</strong><br />6:30 AM - 1:00 PM</p>
          </div>
          <div className="detail-card">
            <i className="fas fa-walking"></i>
            <h3>Route</h3>
            <p className='text-gray-900'><strong>6km Family Route and 12km Extended Route (for advanced walkers)</strong> through Mukuru<br />Starting and ending at the church</p>
          </div>
        </div>
      </div>

      <style jsx>{`
        .event-details-section {
          padding: 80px 0;
          background-color: #f0f4f8;
        }
        
        .container {
          max-width: 1200px;
          margin: 0 auto;
          padding: 0 20px;
        }
        
        .section-title {
          text-align: center;
          margin-bottom: 60px;
          color: var(--primary);
          font-size: 2.5rem;
          position: relative;
        }
        
        .section-title:after {
          content: '';
          display: block;
          width: 80px;
          height: 4px;
          background-color: var(--secondary);
          margin: 15px auto 0;
          border-radius: 2px;
        }
        
        .details-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(350px, 1fr));
          gap: 40px;
          max-width: 1100px;
          margin: 0 auto;
        }
        
        .detail-card {
          background-color: white;
          padding: 40px 30px;
          border-radius: 15px;
          box-shadow: 0 5px 20px rgba(0, 0, 0, 0.1);
          text-align: center;
          transition: all 0.3s ease;
          border: 2px solid transparent;
          height: 100%;
          display: flex;
          flex-direction: column;
          align-items: center;
        }
        
        .detail-card:hover {
          transform: translateY(-8px);
          box-shadow: 0 15px 35px rgba(0, 0, 0, 0.15);
          border-color: var(--secondary);
        }
        
        .detail-card i {
          font-size: 3.5rem;
          color: var(--primary);
          margin-bottom: 25px;
        }
        
        .detail-card h3 {
          margin-bottom: 20px;
          color: var(--primary);
          font-size: 1.5rem;
          font-weight: 600;
        }
        
        .detail-card p {
          line-height: 1.6;
          color: #4a5568;
        }
        
        .detail-card p strong {
          color: var(--primary);
          font-weight: 600;
        }
        
        @media (max-width: 768px) {
          .event-details-section {
            padding: 60px 0;
          }
          
          .section-title {
            font-size: 2rem;
            margin-bottom: 40px;
          }
          
          .details-grid {
            grid-template-columns: 1fr;
            gap: 30px;
            max-width: 500px;
          }
          
          .detail-card {
            padding: 30px 20px;
          }
          
          .detail-card i {
            font-size: 3rem;
            margin-bottom: 20px;
          }
        }
        
        @media (max-width: 480px) {
          .event-details-section {
            padding: 40px 0;
          }
          
          .container {
            padding: 0 15px;
          }
          
          .section-title {
            font-size: 1.8rem;
          }
          
          .details-grid {
            grid-template-columns: 1fr;
            gap: 25px;
          }
          
          .detail-card {
            padding: 25px 15px;
          }
        }
      `}</style>
    </section>
  );
};

export default EventDetail;