// components/About/About.tsx
import React from 'react';

const About: React.FC = () => {
  return (
    <section id="about" className="about-section">
      <div className="container">
        <h2 className="section-title">About Our Mission</h2>
        <div className="about-content">
          <div className="about-text">
            <p>
              <strong>St. Mary's Catholic Parish in Mukuru</strong> is embarking on a significant journey of faith - 
              the construction of our new church. This sacred space will serve as a spiritual home for our growing community, 
              a place of worship, fellowship, and service.
            </p>
            <p>
              Our <strong>Charity Walk on October 18, 2025</strong>, is a pivotal fundraising event to support this holy endeavor. 
              We invite all members of our community and beyond to join us in this act of faith and generosity.
            </p>
            <p>
              Through your participation and donations, we will build not just a physical structure, but a lasting legacy of faith for generations to come.
            </p>
          </div>
          <div className="about-image">
             <img src="mary1.jpg" alt="mother Mary" className='about-img'/>
          </div>
        </div>
      </div>

      <style jsx>{`
        .about-content {
          display: flex;
          flex-wrap: wrap;
          align-items: center;
          gap: 40px;
        
        }
        .about-section {
          background-color:rgb(128, 132, 137);
        }
        .about-text {
          flex: 1;
          min-width: 300px;
          margin-left:30px
        }
        
        .about-text p {
          margin-bottom: 20px;
          line-height: 1.7;
        }
        
        .about-text strong {
          color: var(--primary);
          font-weight: 600;
        }
            
        .about-img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          object-position: center;
          transition: transform 0.3s ease;
        }
        
        .about-image {
          flex: 1;
          min-width: 300px;
          border-radius: 10px;
          overflow: hidden;
          box-shadow: var(--shadow);
          display: flex;
          align-items: center;
          justify-content: center;
          height: 300px;
          background-color: #f0f4f8;
        }
        
        .about-image i {
          font-size: 200px;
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

export default About;