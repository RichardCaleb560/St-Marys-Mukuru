// components/ChurchFundraiser.tsx
'use client'
import React, { useState } from 'react';
import Head from 'next/head';
import Header from './Header';
import Navigation from './Navigation';
import About from './About';
import EventDetail from './EventDetails';
import Donation from './Donation';
import Merchandise from './Merchandise';
import Footer from './Footer';
import DonationModal from './DonationModal';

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

  const showStatusMessage = (message: string, type: 'success' | 'error', isModal: boolean = false) => {
    if (isModal) {
      setModalStatusMessage({ text: message, type });
      setTimeout(() => setModalStatusMessage(null), 10000);
    } else {
      setStatusMessage({ text: message, type });
      setTimeout(() => setStatusMessage(null), 10000);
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

  const handleProductPurchase = (productName: string, price: string) => {
    // This will now be handled by the Merchandise component with real STK push
    console.log(`Product purchase initiated: ${productName} - ${price}`);
  };

  return (
    <>
      <Head>
        <title>St. Mary's Catholic Parish Mukuru - Church Construction Fundraiser</title>
        <meta name="description" content="Support St. Mary's Catholic Parish Mukuru in building our new church through donations and purchasing charity walk t-shirts." />
        <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css" />
      </Head>

      <div className="church-fundraiser">
        <Header onDonateClick={() => setModalOpen(true)} />
        <Navigation />
        <About />
        <EventDetail />
        <Donation 
          paymentMethod={paymentMethod}
          setPaymentMethod={setPaymentMethod}
          donationData={donationData}
          handleInputChange={handleInputChange}
          handleManualDonation={handleManualDonation}
          statusMessage={statusMessage}
        />
        <Merchandise onProductPurchase={handleProductPurchase} />
        <Footer />

        <DonationModal 
          isOpen={modalOpen}
          onClose={() => setModalOpen(false)}
          paymentMethod={paymentMethod}
          setPaymentMethod={setPaymentMethod}
          donationData={donationData}
          handleInputChange={handleInputChange}
          handleManualDonation={handleManualDonation}
          statusMessage={modalStatusMessage}
        />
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

        /* Global styles for the entire application */
        body {
          background-color: #ffffff;
          color: var(--text);
          line-height: 1.6;
        }

        .container {
          width: 90%;
          max-width: 1200px;
          margin: 0 auto;
          padding: 0 15px;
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

        section {
          padding: 60px 0;
        }

        /* Button styles */
        .btn-primary {
          background-color: var(--primary);
          color: white;
          border: none;
          padding: 12px 24px;
          border-radius: 5px;
          font-size: 1rem;
          cursor: pointer;
          transition: background-color 0.3s;
          font-weight: 600;
        }

        .btn-primary:hover {
          background-color: #0d3a73;
        }

        .btn-secondary {
          background-color: var(--secondary);
          color: var(--dark);
          border: none;
          padding: 12px 24px;
          border-radius: 5px;
          font-size: 1rem;
          cursor: pointer;
          transition: background-color 0.3s;
          font-weight: 600;
        }

        .btn-secondary:hover {
          background-color: #e6c12e;
        }

        /* Form styles */
        .form-control {
          width: 100%;
          padding: 12px;
          border: 1px solid #ddd;
          border-radius: 5px;
          font-size: 1rem;
          color: #333;
          background-color: white;
          transition: border-color 0.3s;
        }

        .form-control:focus {
          outline: none;
          border-color: var(--primary);
          box-shadow: 0 0 0 2px rgba(26, 75, 140, 0.2);
        }

        .form-group {
          margin-bottom: 20px;
        }

        .form-group label {
          display: block;
          margin-bottom: 8px;
          font-weight: 600;
          color: #333;
        }

        /* Status message styles */
        .status-message {
          padding: 15px;
          border-radius: 5px;
          margin-top: 20px;
          font-weight: 500;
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

        /* Responsive design */
        @media (max-width: 768px) {
          .section-title {
            font-size: 1.8rem;
          }
          
          section {
            padding: 40px 0;
          }
          
          .container {
            width: 95%;
            padding: 0 10px;
          }
        }

        @media (max-width: 480px) {
          .section-title {
            font-size: 1.5rem;
          }
          
          section {
            padding: 30px 0;
          }
        }
      `}</style>
    </>
  );
};

export default ChurchFundraiser;