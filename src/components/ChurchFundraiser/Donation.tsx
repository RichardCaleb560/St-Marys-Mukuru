// components/Donation/Donation.tsx
import React, { useState } from 'react';

interface DonationProps {
  paymentMethod: 'manual' | 'stk';
  setPaymentMethod: (method: 'manual' | 'stk') => void;
  donationData: {
    phone: string;
    amount: string;
  };
  handleInputChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  handleManualDonation: (isModal: boolean) => void;
  statusMessage: { text: string; type: 'success' | 'error' } | null;
}

interface STKPushResponse {
  success: boolean;
  data?: {
    MerchantRequestID: string;
    CheckoutRequestID: string;
    ResponseCode: string;
    ResponseDescription: string;
    CustomerMessage: string;
  };
  message?: string;
  error?: string;
}

const Donation: React.FC<DonationProps> = ({
  paymentMethod,
  setPaymentMethod,
  donationData,
  handleInputChange,
  handleManualDonation,
  statusMessage
}) => {
  const [isProcessing, setIsProcessing] = useState(false);
  const [localStatusMessage, setLocalStatusMessage] = useState<{text: string; type: 'success' | 'error'} | null>(null);

  const isValidPhone = (phone: string): boolean => {
    const phoneRegex = /^(?:254|\+254|0)?(7\d{8})$/;
    return phoneRegex.test(phone);
  };

  const formatPhoneNumber = (phone: string): string => {
    // Remove any non-digit characters
    const digits = phone.replace(/\D/g, '');
    
    // Convert to 254 format
    if (digits.startsWith('0')) {
      return '254' + digits.substring(1);
    } else if (digits.startsWith('254')) {
      return digits;
    } else if (digits.length === 9) {
      return '254' + digits;
    }
    
    return digits;
  };

  const showStatusMessage = (message: string, type: 'success' | 'error') => {
    setLocalStatusMessage({ text: message, type });
    setTimeout(() => setLocalStatusMessage(null), 10000);
  };

  const handleStkPush = async () => {
    if (!donationData.phone || !isValidPhone(donationData.phone)) {
      showStatusMessage('Please enter a valid phone number (format: 07XXXXXXXX or 2547XXXXXXXX)', 'error');
      return;
    }

    if (!donationData.amount || parseInt(donationData.amount) < 10) {
      showStatusMessage('Please enter a valid amount (minimum KES 10)', 'error');
      return;
    }

    setIsProcessing(true);
    const amount = parseInt(donationData.amount);
    const formattedPhone = formatPhoneNumber(donationData.phone);

    try {
      showStatusMessage('Initiating M-Pesa donation...', 'success');

      const response = await fetch('/api/mpesa/stk-push', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          phoneNumber: formattedPhone,
          amount: amount,
          accountReference: 'Church Donation',
          transactionDesc: `Donation to St. Mary's Church Construction`,
        }),
      });

      const result: STKPushResponse = await response.json();

      if (!response.ok) {
        throw new Error(result.error || 'Failed to initiate donation');
      }

      if (result.success && result.data) {
        showStatusMessage(
          `STK push sent to ${donationData.phone}. Please check your phone to complete your donation of KES ${amount}.`, 
          'success'
        );
        
        // Reset form after successful initiation
        setTimeout(() => {
          // You might want to clear the form here
          // handleInputChange({ target: { name: 'phone', value: '' } } as any);
          // handleInputChange({ target: { name: 'amount', value: '' } } as any);
        }, 5000);
      } else {
        throw new Error(result.message || 'Donation initiation failed');
      }

    } catch (error) {
      console.error('STK Push error:', error);
      showStatusMessage(
        error instanceof Error ? error.message : 'Failed to initiate donation. Please try again.',
        'error'
      );
    } finally {
      setIsProcessing(false);
    }
  };

  // Use local status message if available, otherwise use the prop
  const displayStatusMessage = localStatusMessage || statusMessage;

  return (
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
                  className={`payment-option ${paymentMethod === 'manual' ? 'active' : ''} text-gray-900`}
                  onClick={() => setPaymentMethod('manual')}
                >
                  Manual Payment
                </div>
                <div 
                  className={`payment-option ${paymentMethod === 'stk' ? 'active' : ''} text-gray-900`}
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
                    <label className='text-gray-900' htmlFor="phone">Phone Number</label>
                    <input 
                      type="tel" 
                      id="phone" 
                      name="phone"
                      className="form-control" 
                      placeholder="07XXXXXXXX or 2547XXXXXXXX"
                      value={donationData.phone}
                      onChange={handleInputChange}
                      disabled={isProcessing}
                    />
                  </div>
                  <div className="form-group">
                    <label className='text-gray-900' htmlFor="stk-amount">Donation Amount (KES)</label>
                    <input 
                      type="number" 
                      id="stk-amount" 
                      name="amount"
                      className="form-control" 
                      placeholder="Enter amount" 
                      min="10"
                      value={donationData.amount}
                      onChange={handleInputChange}
                      disabled={isProcessing}
                    />
                  </div>
                  <button 
                    className="donate-btn" 
                    onClick={handleStkPush}
                    disabled={isProcessing || !donationData.phone || !donationData.amount}
                  >
                    {isProcessing ? 'Processing...' : `Donate via M-Pesa - KES ${donationData.amount || '0'}`}
                  </button>
                </div>
              )}
              
              {displayStatusMessage && (
                <div className={`status-message status-${displayStatusMessage.type}`}>
                  {displayStatusMessage.text}
                </div>
              )}

              {paymentMethod === 'stk' && (
                <div className="payment-instructions">
                  <p><strong>How to donate:</strong></p>
                  <ol>
                    <li>Enter your M-Pesa registered phone number</li>
                    <li>Enter donation amount (minimum KES 10)</li>
                    <li>Click "Donate via M-Pesa"</li>
                    <li>Check your phone for STK push prompt</li>
                    <li>Enter your M-Pesa PIN to complete donation</li>
                  </ol>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        .donation-section {
          background-color: rgb(135, 134, 147);
          padding: 60px 0;
        }
        
        .donation-methods {
          display: flex;
          flex-wrap: wrap;
          gap: 30px;
          justify-content: center;
        }
        
        .donation-card {
          background-color: white;
          border-radius: 10px;
          box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
          padding: 30px;
          flex: 1;
          min-width: 300px;
          max-width: 500px;
        }
        
        .donation-card h3 {
          color: #1a4b8c;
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
          line-height: 1.4;
        }
        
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
          color: #333;
        }
        
        .form-control {
          width: 100%;
          padding: 12px;
          border: 1px solid #ddd;
          border-radius: 5px;
          font-size: 1rem;
          color: #333;
          background-color: white;
        }
        
        .form-control:disabled {
          background-color: #f8f9fa;
          color: #6c757d;
        }
        
        .form-control:focus {
          outline: none;
          border-color: #1a4b8c;
          box-shadow: 0 0 0 2px rgba(26, 75, 140, 0.2);
        }
        
        .donate-btn {
          background-color: #1a4b8c;
          color: white;
          border: none;
          padding: 12px 20px;
          border-radius: 5px;
          font-size: 1rem;
          cursor: pointer;
          width: 100%;
          transition: background-color 0.3s;
          font-weight: 600;
        }
        
        .donate-btn:hover:not(:disabled) {
          background-color: #0d3a73;
        }
        
        .donate-btn:disabled {
          background-color: #6c757d;
          cursor: not-allowed;
          opacity: 0.6;
        }
        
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
          color: #333;
          font-weight: 500;
        }
        
        .payment-option.active {
          background-color: #1a4b8c;
          color: white;
        }
        
        .payment-option:not(:last-child) {
          border-right: 1px solid #ddd;
        }
        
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
        
        .section-title {
          text-align: center;
          margin-bottom: 40px;
          color: white;
          font-size: 2.2rem;
          position: relative;
        }
        
        .section-title:after {
          content: '';
          display: block;
          width: 80px;
          height: 3px;
          background-color: #d4af37;
          margin: 10px auto;
        }

        .container {
          width: 90%;
          max-width: 1200px;
          margin: 0 auto;
          padding: 0 15px;
        }

        .payment-instructions {
          background-color: #fff3cd;
          border: 1px solid #ffeaa7;
          border-radius: 5px;
          padding: 15px;
          font-size: 0.9rem;
          margin-top: 20px;
          color: black;
        }

        .payment-instructions ol {
          margin: 10px 0 0 0;
          padding-left: 20px;
        }

        .payment-instructions li {
          margin-bottom: 5px;
          line-height: 1.4;
        }

        .payment-instructions p {
          margin: 0 0 10px 0;
          font-weight: 600;
          color: #856404;
        }
        
        @media (max-width: 768px) {
          .donation-methods {
            flex-direction: column;
          }
          
          .donation-card {
            max-width: 100%;
          }
          
          .section-title {
            font-size: 1.8rem;
          }
        }
      `}</style>
    </section>
  );
};

export default Donation;