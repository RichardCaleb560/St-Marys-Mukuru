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
          padding: 40px 0 20px;
        }
        
        .footer-content {
          display: flex;
          flex-wrap: wrap;
          justify-content: space-between;
          gap: 40px;
          margin-bottom: 30px;
        }
        
        .footer-section {
          flex: 1;
          min-width: 250px;
        }
          
        
        .footer-section h3 {
          margin-bottom: 20px;
          color: var(--secondary);
        }
        
        .contact-info p {
          margin-bottom: 10px;
          padding-left: 25px;
        }
        
        .footer-section ul {
          list-style: none;
        }
        
        .footer-section ul li {
          margin-bottom: 10px;
        }
        
        .footer-section ul li a {
          color: white;
          text-decoration: none;
          transition: color 0.3s;
        }
        
        .footer-section ul li a:hover {
          color: var(--secondary);
        }
        
        .social-links a {
          display: inline-block;
          color: white;
          background-color: rgba(255, 255, 255, 0.1);
          width: 40px;
          height: 40px;
          border-radius: 50%;
          text-align: center;
          line-height: 40px;
          margin-right: 10px;
          transition: background-color 0.3s;
        }
        
        .social-links a:hover {
          background-color: var(--secondary);
        }
        
        .copyright {
          text-align: center;
          padding-top: 20px;
          border-top: 1px solid rgba(255, 255, 255, 0.1);
        }
        
        @media (max-width: 768px) {
          .footer-content {
            flex-direction: column;
          }
        }
      `}</style>
    </footer>
  );
};

export default Footer;