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
            <p className='text-gray-900'><strong>6km Family Route and 12km Extended Route( for advanced walkers)</strong> through Mukuru<br />Starting and ending at the church</p>
          </div>
        </div>
      </div>

      <style jsx>{`
        .event-details-section {
          background-color: #f0f4f8;
        }
        
        .details-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
          gap: 30px;
        }
        
        .detail-card {
          background-color: white;
          padding: 30px;
          border-radius: 10px;
          box-shadow: var(--shadow);
          text-align: center;
          transition: all 0.3s ease;
          border: 2px solid transparent;
        }
        
        .detail-card:hover {
          transform: translateY(-5px);
          box-shadow: var(--shadow-hover);
          border-color: var(--secondary);
        }
        
        .detail-card i {
          font-size: 3rem;
          color: var(--primary);
          margin-bottom: 20px;
        }
        
        .detail-card h3 {
          margin-bottom: 15px;
          color: var(--primary);
        }
        
        .detail-card p strong {
          color: var(--primary);
        }
        
        section {
          padding: 60px 0;
        }
        
        .section-title {
          text-align: center;
          margin-bottom: 40px;
          color: var(--primary);
          font-size: 2.2rem;
          position: relative;
        }
        
        .section-title:after {
          content: '';
          display: block;
          width: 80px;
          height: 3px;
          background-color: var(--secondary);
          margin: 10px auto;
        }
      `}</style>
    </section>
  );
};

export default EventDetail;