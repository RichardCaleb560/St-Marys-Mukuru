// components/ChurchFundraiser.tsx
'use client'
import React, { useState } from 'react';
import Head from 'next/head';

const ChurchFundraiser: React.FC = () => {
  const [paymentMethod, setPaymentMethod] = useState<'manual' | 'stk'>('manual');
  const [modalOpen, setModalOpen] = useState(false);
  const [statusMessage, setStatusMessage] = useState<{text: string, type: 'success' | 'error'} | null>(null);
  const [modalStatusMessage, setModalStatusMessage] = useState<{text: string, type: 'success' | 'error'} | null>(null);

  // Form state
  const [donationData, setDonationData] = useState({
    phone: '',
    amount: '',
    modalPhone: '',
    modalAmount: ''
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setDonationData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const isValidPhone = (phone: string): boolean => {
    const phoneRegex = /^2547\d{8}$/;
    return phoneRegex.test(phone);
  };

  const showStatusMessage = (message: string, type: 'success' | 'error', isModal: boolean = false) => {
    if (isModal) {
      setModalStatusMessage({ text: message, type });
      setTimeout(() => setModalStatusMessage(null), 5000);
    } else {
      setStatusMessage({ text: message, type });
      setTimeout(() => setStatusMessage(null), 5000);
    }
  };

  const handleManualDonation = (isModal: boolean = false) => {
    const amount = isModal ? donationData.modalAmount : donationData.amount;
    
    if (!amount || parseInt(amount) < 10) {
      showStatusMessage('Please enter a valid amount (minimum KES 10)', 'error', isModal);
      return;
    }
    
    showStatusMessage(
      `Thank you! Please use Paybill 4089583 and Account "Church Construction" to send KES ${amount}.`, 
      'success', 
      isModal
    );
    
    if (isModal) {
      setTimeout(() => setModalOpen(false), 3000);
    }
  };

  const handleStkDonation = (isModal: boolean = false) => {
    const phone = isModal ? donationData.modalPhone : donationData.phone;
    const amount = isModal ? donationData.modalAmount : donationData.amount;
    
    if (!phone || !isValidPhone(phone)) {
      showStatusMessage('Please enter a valid phone number (format: 2547XXXXXXXX)', 'error', isModal);
      return;
    }
    
    if (!amount || parseInt(amount) < 10) {
      showStatusMessage('Please enter a valid amount (minimum KES 10)', 'error', isModal);
      return;
    }
    
    // Simulate STK push (replace with actual Daraja API call)
    showStatusMessage('Sending STK push request...', 'success', isModal);
    
    setTimeout(() => {
      showStatusMessage(
        `STK push sent to ${phone} for KES ${amount}. Please check your phone to complete the payment.`, 
        'success', 
        isModal
      );
      
      if (isModal) {
        setTimeout(() => setModalOpen(false), 3000);
      }
    }, 2000);
  };

  const handleProductPurchase = (productName: string, price: string) => {
    alert(`Added to cart: ${productName} - ${price}\n\nNote: This is a demo. For actual purchases, please contact the church office.`);
  };

  return (
    <>
      <Head>
        <title>St. Mary's Catholic Parish Mukuru - Church Construction Fundraiser</title>
        <meta name="description" content="Support St. Mary's Catholic Parish Mukuru in building our new church through donations and purchasing charity walk t-shirts." />
        <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css" />
      </Head>

      <div className="church-fundraiser">
        {/* Header Section */}
        <header className="header">
          <div className="container">
            <div className="logo">
              <i className="fas fa-church"></i>
            </div>
            <h1 className="church-name">St. Mary's Catholic Parish Mukuru</h1>
            <p className="tagline">Step To Faith - For Church Construction</p>
            
            <div className="header-content">
              <h2 className="event-title">Charity Walk</h2>
              <p className="event-subtitle">Join us in building our church</p>
              <p className="event-date">October 18, 2025</p>
              <button 
                className="cta-button" 
                onClick={() => setModalOpen(true)}
              >
                Donate Now
              </button>
              <a href="#merchandise" className="cta-button">Buy T-Shirts</a>
            </div>
          </div>
        </header>
        
        {/* Navigation */}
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
        </nav>
        
        {/* About Section */}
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
                <i className="fas fa-hands-helping"></i>
              </div>
            </div>
          </div>
        </section>
        
        {/* Event Details Section */}
        <section id="event" className="event-details-section">
          <div className="container">
            <h2 className="section-title">Event Details</h2>
            <div className="details-grid">
              <div className="detail-card">
                <i className="fas fa-map-marker-alt"></i>
                <h3>Location</h3>
                <p className='text-gray-900'><strong>St. Mary's Catholic Parish Grounds</strong><br />Mukuru, Nairobi</p>
              </div>
              <div className="detail-card">
                <i className="fas fa-calendar-alt"></i>
                <h3>Date & Time</h3>
                <p className='text-gray-900'><strong>Saturday, October 18, 2025</strong><br />7:00 AM - 12:00 PM</p>
              </div>
              <div className="detail-card">
                <i className="fas fa-walking"></i>
                <h3>Route</h3>
                <p className='text-gray-900'><strong>5km scenic walk</strong> through Mukuru<br />Starting and ending at the church</p>
              </div>
          
            </div>
          </div>
        </section>
        
        {/* Donation Section */}
        <section id="donate" className="donation-section">
          <div className="container">
            <h2 className="section-title">Support Our Cause</h2>
            <div className="donation-methods">
              <div className="donation-card">
                <h3>Bank Transfer</h3>
                <p className='text-gray-900'>Make a direct bank transfer to our account:</p>
                <div className="payment-info">
                  <p className='text-gray-900'><strong>Bank:</strong> Co-operative Bank</p>
                  <p className='text-gray-900'><strong>Account Name:</strong> St. Mary's Catholic Parish Mukuru</p>
                  <p className='text-gray-900'><strong>Account Number:</strong> 01128312851401</p>
                </div>
              </div>
              <div className="donation-card">
                <h3>M-Pesa Donation</h3>
                <p className='text-gray-900'>Use M-Pesa to make a quick and secure donation:</p>
                <div className="payment-info">
                  <p className='text-gray-900'><strong>Paybill Number:</strong> 4089583</p>
                  <p className='text-gray-900'><strong>Account Number:</strong> Church Construction</p>
                </div>
                <p className="mpesa-instruction">
                  Go to M-Pesa &gt; Lipa Na M-Pesa &gt; Paybill &gt; Enter Business No. 4089583 &gt; Account: Church Construction
                </p>
                
                <div className="donation-form">
                  <div className="payment-options">
                    <div 
                      className={`payment-option ${paymentMethod === 'manual' ? 'active' : ''}`}
                      onClick={() => setPaymentMethod('manual')}
                    >
                      Manual Payment
                    </div>
                    <div 
                      className={`payment-option ${paymentMethod === 'stk' ? 'active' : ''}`}
                      onClick={() => setPaymentMethod('stk')}
                    >
                      STK Push
                    </div>
                  </div>
                  
                  {paymentMethod === 'manual' ? (
                    <div id="manual-payment">
                      <div className="form-group">
                        <label className='text-gray-900' htmlFor="amount">Donation Amount (KES)</label>
                        <input 
                          type="number" 
                          id="amount" 
                          name="amount"
                          className="form-control" 
                          placeholder="Enter amount" 
                          min="10"
                          value={donationData.amount}
                          onChange={handleInputChange}
                        />
                      </div>
                      <button 
                        className="donate-btn" 
                        onClick={() => handleManualDonation(false)}
                      >
                        Proceed with Manual Payment
                      </button>
                    </div>
                  ) : (
                    <div id="stk-payment">
                      <div className="form-group">
                        <label htmlFor="phone">Phone Number</label>
                        <input 
                          type="tel" 
                          id="phone" 
                          name="phone"
                          className="form-control" 
                          placeholder="2547XXXXXXXX"
                          value={donationData.phone}
                          onChange={handleInputChange}
                        />
                      </div>
                      <div className="form-group">
                        <label htmlFor="stk-amount">Donation Amount (KES)</label>
                        <input 
                          type="number" 
                          id="stk-amount" 
                          name="amount"
                          className="form-control" 
                          placeholder="Enter amount" 
                          min="10"
                          value={donationData.amount}
                          onChange={handleInputChange}
                        />
                      </div>
                      <button 
                        className="donate-btn" 
                        onClick={() => handleStkDonation(false)}
                      >
                        Send STK Push
                      </button>
                    </div>
                  )}
                  
                  {statusMessage && (
                    <div className={`status-message status-${statusMessage.type}`}>
                      {statusMessage.text}
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </section>
        
        {/* Merchandise Section */}
        <section id="merchandise" className="merchandise-section">
          <div className="container">
            <h2 className="section-title">Fundraising T-Shirts</h2>
            <p className="merchandise-description">
              Purchase our exclusive charity walk t-shirts to show your support and help us raise funds for the church construction. 
              Available in various sizes for men, women, and children.
            </p>
            
            <div className="products">
              <div className="product-card">
                <div className="product-image">
                  <i className="fas fa-tshirt"></i>
                </div>
                <div className="product-info">
                  <h3>Charity Walk T-Shirt (Adult)</h3>
                  <p className='text-gray-900'>High-quality cotton t-shirt with the St. Mary's Charity Walk design. Available in sizes S, M, L, XL.</p>
                  <p className="price">KES 2,000</p>
                  <button 
                    className="buy-button" 
                    onClick={() => handleProductPurchase('Charity Walk T-Shirt (Adult)', 'KES 800')}
                  >
                    Add to Cart
                  </button>
                </div>
              </div>
              <div className="product-card">
                <div className="product-image">
                  <i className="fas fa-tshirt"></i>
                </div>
                <div className="product-info">
                  <h3>Charity Walk T-Shirt (Youth)</h3>
                  <p className='text-gray-900'>Perfect for younger participants. Available in sizes for children and teenagers.</p>
                  <p className="price">KES 1,500</p>
                  <button 
                    className="buy-button" 
                    onClick={() => handleProductPurchase('Charity Walk T-Shirt (Youth)', 'KES 600')}
                  >
                    Add to Cart
                  </button>
                </div>
              </div>
              <div className="product-card">
                <div className="product-image">
                  <i className="fas fa-tshirt"></i>
                </div>
                <div className="product-info">
                  <h3>Children
                  </h3>
                  <p className='text-gray-900'>Kids below the age of 11. Shirts are available in all sizes</p>
                  <p className="price">KES 1,000</p>
                  <button 
                    className="buy-button" 
                    onClick={() => handleProductPurchase('Premium Polo Shirt', 'KES 1,200')}
                  >
                    Add to Cart
                  </button>
                </div>
              </div>

              <div className="product-card">
                <div className="product-image">
                  <i className="fas fa-tshirt"></i>
                </div>
                <div className="product-info">
                  <h3>Couples
                  </h3>
                  <p className='text-gray-900'>Comes with 2- Adult shirts plus 2- Kids shirt</p>
                  <p className="price">KES 4,000</p>
                  <button 
                    className="buy-button" 
                    onClick={() => handleProductPurchase('Premium Polo Shirt', 'KES 1,200')}
                  >
                    Add to Cart
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>
        
        {/* Footer */}
        <footer id="contact" className="footer">
          <div className="container">
            <div className="footer-content">
              <div className="footer-section">
                <h3>Contact Us</h3>
                <div className="contact-info">
                  <p><i className="fas fa-map-marker-alt"></i> St. Mary's Catholic Parish, Mukuru, Nairobi</p>
                  <p><i className="fas fa-phone"></i> +254 700 000 000</p>
                  <p><i className="fas fa-envelope"></i> info@stmarysmukuru.org</p>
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
              <p>&copy; 2023 St. Mary's Catholic Parish Mukuru. All Rights Reserved.</p>
            </div>
          </div>
        </footer>

        {/* Donation Modal */}
        {modalOpen && (
          <div className="modal-overlay" onClick={() => setModalOpen(false)}>
            <div className="modal-content" onClick={(e) => e.stopPropagation()}>
              <div className="modal-header">
                <h3 className="modal-title">Make a Donation</h3>
                <button className="close-modal" onClick={() => setModalOpen(false)}>
                  &times;
                </button>
              </div>
              <div className="payment-options">
                <div 
                  className={`payment-option ${paymentMethod === 'manual' ? 'active' : ''}`}
                  onClick={() => setPaymentMethod('manual')}
                >
                  Manual Payment
                </div>
                <div 
                  className={`payment-option ${paymentMethod === 'stk' ? 'active' : ''}`}
                  onClick={() => setPaymentMethod('stk')}
                >
                  STK Push
                </div>
              </div>
              
              {paymentMethod === 'manual' ? (
                <div id="modal-manual-payment">
                  <div className="form-group">
                    <label htmlFor="modal-amount">Donation Amount (KES)</label>
                    <input 
                      type="number" 
                      id="modal-amount" 
                      name="modalAmount"
                      className="form-control" 
                      placeholder="Enter amount" 
                      min="10"
                      value={donationData.modalAmount}
                      onChange={handleInputChange}
                    />
                  </div>
                  <button 
                    className="donate-btn" 
                    onClick={() => handleManualDonation(true)}
                  >
                    Proceed with Manual Payment
                  </button>
                </div>
              ) : (
                <div id="modal-stk-payment">
                  <div className="form-group">
                    <label htmlFor="modal-phone">Phone Number</label>
                    <input 
                      type="tel" 
                      id="modal-phone" 
                      name="modalPhone"
                      className="form-control" 
                      placeholder="2547XXXXXXXX"
                      value={donationData.modalPhone}
                      onChange={handleInputChange}
                    />
                  </div>
                  <div className="form-group">
                    <label htmlFor="modal-stk-amount">Donation Amount (KES)</label>
                    <input 
                      type="number" 
                      id="modal-stk-amount" 
                      name="modalAmount"
                      className="form-control" 
                      placeholder="Enter amount" 
                      min="10"
                      value={donationData.modalAmount}
                      onChange={handleInputChange}
                    />
                  </div>
                  <button 
                    className="donate-btn" 
                    onClick={() => handleStkDonation(true)}
                  >
                    Send STK Push
                  </button>
                </div>
              )}
              
              {modalStatusMessage && (
                <div className={`status-message status-${modalStatusMessage.type}`}>
                  {modalStatusMessage.text}
                </div>
              )}
            </div>
          </div>
        )}
      </div>

      <style jsx>{`
        .church-fundraiser {
          --primary: #1a4b8c;
          --secondary: #d4af37;
          --accent: #8b0000;
          --light: #f8f9fa;
          --dark: #343a40;
          --text: #333;
          --shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
          --shadow-hover: 0 10px 15px rgba(0, 0, 0, 0.15);
          --success: #28a745;
        }
        
        * {
          margin: 0;
          padding: 0;
          box-sizing: border-box;
          font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
        }
        
        .container {
          width: 90%;
          max-width: 1200px;
          margin: 0 auto;
          padding: 0 15px;
        }
        
        /* Header Styles */
        .header {
          background: linear-gradient(rgba(26, 75, 140, 0.9), rgba(26, 75, 140, 0.9)), url('https://images.unsplash.com/photo-1518837695005-2083093ee35b?ixlib=rb-4.0.3&auto=format&fit=crop&w=1926&q=80');
          background-size: cover;
          background-position: center;
          color: white;
          padding: 20px 0;
          text-align: center;
          position: relative;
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
          padding: 40px 0;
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
          margin: 0 10px 20px;
          border: none;
          cursor: pointer;
        }
        
        .cta-button:hover {
          background-color: #e6c12e;
          transform: translateY(-3px);
          box-shadow: var(--shadow);
        }
        
        /* Navigation */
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
        
        /* Section Styles */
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
        
        /* About Section */
        .about-content {
          display: flex;
          flex-wrap: wrap;
          align-items: center;
          gap: 40px;
          background-image:
        }
        
        .about-text {
          flex: 1;
          min-width: 300px;
        }
        
        .about-text p {
          margin-bottom: 20px;
          line-height: 1.7;
        }
        
        .about-text strong {
          color: var(--primary);
          font-weight: 600;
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
        
        /* Event Details */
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
        
        /* Donation Section */
        .donation-methods {
          display: flex;
          flex-wrap: wrap;
          gap: 30px;
          justify-content: center;
        }
        
        .donation-card {
          background-color: white;
          border-radius: 10px;
          box-shadow: var(--shadow);
          padding: 30px;
          flex: 1;
          min-width: 300px;
          max-width: 500px;
        }
        
        .donation-card h3 {
          color: var(--primary);
          margin-bottom: 20px;
          text-align: center;
        }
        
        .payment-info {
          background-color: #f8f9fa;
          padding: 20px;
          border-radius: 8px;
          margin-top: 20px;
        }
        
        .payment-info p {
          margin-bottom: 10px;
          font-family: monospace;
        }
        
        .mpesa-instruction {
          margin-top: 15px;
          font-size: 0.9rem;
          color: #666;
        }
        
        /* Donation Form */
        .donation-form {
          margin-top: 20px;
        }
        
        .form-group {
          margin-bottom: 20px;
        }
        
        .form-group label {
          display: block;
          margin-bottom: 8px;
          font-weight: 600;
        }
        
        .form-control {
          width: 100%;
          padding: 12px;
          border: 1px solid #ddd;
          border-radius: 5px;
          font-size: 1rem;
        }
        
        .donate-btn {
          background-color: var(--primary);
          color: white;
          border: none;
          padding: 12px 20px;
          border-radius: 5px;
          font-size: 1rem;
          cursor: pointer;
          width: 100%;
          transition: background-color 0.3s;
        }
        
        .donate-btn:hover {
          background-color: #0d3a73;
        }
        
        .donate-btn:disabled {
          background-color: #6c757d;
          cursor: not-allowed;
        }
        
        /* Payment Options */
        .payment-options {
          display: flex;
          margin-bottom: 20px;
          border-radius: 5px;
          overflow: hidden;
          border: 1px solid #ddd;
        }
        
        .payment-option {
          flex: 1;
          text-align: center;
          padding: 10px;
          background-color: #f8f9fa;
          cursor: pointer;
          transition: background-color 0.3s;
        }
        
        .payment-option.active {
          background-color: var(--primary);
          color: white;
        }
        
        .payment-option:not(:last-child) {
          border-right: 1px solid #ddd;
        }
        
        /* Status Messages */
        .status-message {
          padding: 15px;
          border-radius: 5px;
          margin-top: 20px;
        }
        
        .status-success {
          background-color: #d4edda;
          color: #155724;
          border: 1px solid #c3e6cb;
        }
        
        .status-error {
          background-color: #f8d7da;
          color: #721c24;
          border: 1px solid #f5c6cb;
        }
        
        /* Merchandise Section */
        .merchandise-section {
          background-color: #f0f4f8;
        }
        
        .merchandise-description {
          text-align: center;
          margin-bottom: 40px;
          max-width: 800px;
          margin-left: auto;
          margin-right: auto;
        }
        
        .products {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
          gap: 30px;
        }
        
        .product-card {
          background-color: white;
          border-radius: 10px;
          overflow: hidden;
          box-shadow: var(--shadow);
          transition: transform 0.3s;
        }
        
        .product-card:hover {
          transform: translateY(-5px);
          box-shadow: var(--shadow-hover);
        }
        
        .product-image {
          height: 250px;
          background-color: #ddd;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 5rem;
          color: #aaa;
        }
        
        .product-info {
          padding: 20px;
        }
        
        .product-info h3 {
          margin-bottom: 10px;
          color: var(--primary);
        }
        
        .price {
          font-size: 1.5rem;
          font-weight: bold;
          color: var(--accent);
          margin: 10px 0;
        }
        
        .buy-button {
          display: block;
          width: 100%;
          background-color: var(--primary);
          color: white;
          border: none;
          padding: 12px;
          border-radius: 5px;
          font-size: 1rem;
          cursor: pointer;
          transition: background-color 0.3s;
        }
        
        .buy-button:hover {
          background-color: #0d3a73;
        }
        
        /* Footer */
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
        
        /* Modal */
        .modal-overlay {
          position: fixed;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          background-color: rgba(0, 0, 0, 0.5);
          z-index: 1000;
          display: flex;
          align-items: center;
          justify-content: center;
        }
        
        .modal-content {
          background-color: white;
          padding: 30px;
          border-radius: 10px;
          max-width: 500px;
          width: 90%;
          box-shadow: var(--shadow);
        }
        
        .modal-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 20px;
        }
        
        .modal-title {
          font-size: 1.5rem;
          color: var(--primary);
        }
        
        .close-modal {
          background: none;
          border: none;
          font-size: 1.5rem;
          cursor: pointer;
          color: var(--dark);
        }
        
        /* Responsive Design */
        @media (max-width: 768px) {
          .navigation ul {
            flex-direction: column;
          }
          
          .event-title {
            font-size: 2rem;
          }
          
          .section-title {
            font-size: 1.8rem;
          }
          
          .donation-methods {
            flex-direction: column;
          }
          
          .donation-card {
            max-width: 100%;
          }
          
          .footer-content {
            flex-direction: column;
          }
        }
      `}</style>
    </>
  );
};

export default ChurchFundraiser;