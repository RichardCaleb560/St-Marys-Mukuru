import "@fortawesome/fontawesome-free/css/all.min.css";
import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer id="contact" className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-section">
            <h3>Contact Us</h3>
            <div className="contact-info">
              <p><i className="fas fa-map-marker-alt"></i> St. Mary&apos;s Catholic Parish, Mukuru, Nairobi</p>
              <p><i className="fas fa-phone"></i> +254 700 895 024 | 0768-578-156</p>
              <p><i className="fas fa-envelope"></i> st.maryscparishmukuru@gmail.com</p>
            </div>
          </div>
          <div className="footer-section">
            <h3>Quick Links</h3>
            <ul>
              <li><a href="#about">About the Project</a></li>
              <li><a href="#event">Event Details</a></li>
              <li><a href="#donate">Donation Methods</a></li>
              <li><a href="#merchandise">Buy T-Shirts</a></li>
            </ul>
          </div>
          <div className="footer-section">
            <h3>Follow Us</h3>
            <div className="social-links">
              <a href="#"><i className="fab fa-facebook-f"></i></a>
              <a href="#"><i className="fab fa-twitter"></i></a>
              <a href="#"><i className="fab fa-instagram"></i></a>
              <a href="#"><i className="fab fa-youtube"></i></a>
            </div>
          </div>
        </div>
       
        <div className="copyright">
          &copy; 2025 St Marys Mukuru Parish. All rights reserved. <br/> Designed by <a href="http://epicsoftwares.shop/">Oduor Joseph Owang</a> 
        </div>
      </div>

      <style jsx>{`
        .footer {
          background-color: var(--dark);
          color: white;
          padding: 60px 0 30px;
        }
        
        .container {
          max-width: 1200px;
          margin: 0 auto;
          padding: 0 20px;
        }
        
        .footer-content {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
          gap: 50px;
          margin-bottom: 40px;
          max-width: 1100px;
          margin-left: auto;
          margin-right: auto;
        }
        
        .footer-section {
          display: flex;
          flex-direction: column;
        }
        
        .footer-section h3 {
          margin-bottom: 25px;
          color: var(--secondary);
          font-size: 1.3rem;
          font-weight: 600;
          position: relative;
        }
        
        .footer-section h3::after {
          content: '';
          position: absolute;
          left: 0;
          bottom: -8px;
          width: 40px;
          height: 2px;
          background-color: var(--secondary);
        }
        
        .contact-info p {
          margin-bottom: 15px;
          display: flex;
          align-items: flex-start;
          gap: 12px;
          line-height: 1.5;
        }
        
        .contact-info i {
          color: var(--secondary);
          width: 16px;
          margin-top: 2px;
          flex-shrink: 0;
        }
        
        .footer-section ul {
          list-style: none;
          padding: 0;
          margin: 0;
        }
        
        .footer-section ul li {
          margin-bottom: 12px;
        }
        
        .footer-section ul li a {
          color: #e2e8f0;
          text-decoration: none;
          transition: all 0.3s ease;
          padding: 4px 0;
          display: inline-block;
        }
        
        .footer-section ul li a:hover {
          color: var(--secondary);
          transform: translateX(5px);
        }
        
        .social-links {
          display: flex;
          gap: 12px;
          flex-wrap: wrap;
        }
        
        .social-links a {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          color: white;
          background-color: rgba(255, 255, 255, 0.1);
          width: 45px;
          height: 45px;
          border-radius: 50%;
          text-align: center;
          transition: all 0.3s ease;
          font-size: 1.1rem;
        }
        
        .social-links a:hover {
          background-color: var(--secondary);
          transform: translateY(-3px);
          box-shadow: 0 5px 15px rgba(0, 0, 0, 0.2);
        }
        
        .copyright {
          text-align: center;
          padding-top: 30px;
          border-top: 1px solid rgba(255, 255, 255, 0.15);
          color: #a0aec0;
          line-height: 1.6;
        }
        
        .copyright a {
          color: var(--secondary);
          text-decoration: none;
          transition: color 0.3s ease;
        }
        
        .copyright a:hover {
          color: #e6c12e;
          text-decoration: underline;
        }
        
        @media (max-width: 768px) {
          .footer {
            padding: 40px 0 20px;
          }
          
          .footer-content {
            grid-template-columns: 1fr;
            gap: 40px;
            text-align: center;
          }
          
          .footer-section h3::after {
            left: 50%;
            transform: translateX(-50%);
          }
          
          .contact-info p {
            justify-content: center;
            text-align: left;
          }
          
          .social-links {
            justify-content: center;
          }
          
          .footer-section ul li a:hover {
            transform: none;
          }
        }
        
        @media (max-width: 480px) {
          .container {
            padding: 0 15px;
          }
          
          .footer-content {
            gap: 35px;
          }
          
          .footer-section h3 {
            margin-bottom: 20px;
            font-size: 1.2rem;
          }
          
          .contact-info p {
            flex-direction: column;
            align-items: center;
            text-align: center;
            gap: 8px;
          }
          
          .social-links a {
            width: 40px;
            height: 40px;
            font-size: 1rem;
          }
        }
      `}</style>
    </footer>
  );
};

export default Footer;