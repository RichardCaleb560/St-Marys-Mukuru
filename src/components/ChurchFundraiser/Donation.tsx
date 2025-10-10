// components/Donation/Donation.tsx
import React, { useState } from 'react';
import toast from 'react-hot-toast';

interface DonationProps {
  donationData: {
    phone: string;
    amount: string;
  };
  handleInputChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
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
  donationData,
  handleInputChange,
  statusMessage
}) => {
  const [isProcessing, setIsProcessing] = useState(false);

  // Enhanced phone validation that accepts multiple formats
  const isValidPhone = (phone: string): boolean => {
    if (!phone.trim()) return false;
    
    // Remove all non-digit characters
    const digits = phone.replace(/\D/g, '');
    
    // Check if it's a valid Kenyan phone number
    // Accepts: 07XXXXXXXX, 7XXXXXXXX, 2547XXXXXXXX, +2547XXXXXXXX
    if (digits.startsWith('254') && digits.length === 12) {
      return true;
    } else if (digits.startsWith('0') && digits.length === 10) {
      return true;
    } else if (digits.startsWith('7') && digits.length === 9) {
      return true;
    } else if (digits.startsWith('1') && digits.length === 9) {
      return true; // For numbers starting with 1 (like 1XXXXXXXX)
    }
    
    return false;
  };

  // Enhanced phone formatter that handles all patterns
  const formatPhoneNumber = (phone: string): string => {
    if (!phone.trim()) return '';
    
    // Remove all non-digit characters
    const digits = phone.replace(/\D/g, '');
    
    // Convert to 254 format
    if (digits.startsWith('254') && digits.length === 12) {
      return digits; // Already in correct format
    } else if (digits.startsWith('0') && digits.length === 10) {
      return '254' + digits.substring(1); // Convert 07... to 2547...
    } else if (digits.startsWith('7') && digits.length === 9) {
      return '254' + digits; // Convert 7... to 2547...
    } else if (digits.startsWith('1') && digits.length === 9) {
      return '254' + digits; // Convert 1... to 2541...
    } else if (digits.startsWith('254') && digits.length > 12) {
      return digits.substring(0, 12); // Trim extra digits
    }
    
    // Return original if we can't format (validation will catch this)
    return digits;
  };

  // Get phone format hint based on current input
  const getPhoneFormatHint = (phone: string): string => {
    if (!phone) return 'Enter your M-Pesa registered phone number';
    
    const digits = phone.replace(/\D/g, '');
    
    if (digits.startsWith('254') && digits.length === 12) {
      return '✓ Valid 254 format';
    } else if (digits.startsWith('0') && digits.length === 10) {
      return '✓ Valid 07 format';
    } else if (digits.startsWith('7') && digits.length === 9) {
      return '✓ Valid 7 format';
    } else if (digits.startsWith('1') && digits.length === 9) {
      return '✓ Valid 1 format';
    } else if (digits.length > 0) {
      return 'Enter a valid Kenyan phone number';
    }
    
    return 'Formats accepted: 07XXXXXXXX, 2547XXXXXXXX, 7XXXXXXXX';
  };

  // Check if phone is valid for real-time UI feedback
  const isPhoneValid = donationData.phone ? isValidPhone(donationData.phone) : false;
  const isAmountValid = donationData.amount && parseInt(donationData.amount) >= 10;

  const handleStkPush = async () => {
    if (!donationData.phone || !isValidPhone(donationData.phone)) {
      // We'll rely on the parent component to show error messages if needed
      return;
    }

    if (!donationData.amount || parseInt(donationData.amount) < 10) {
      // We'll rely on the parent component to show error messages if needed
      return;
    }

    setIsProcessing(true);
    const amount = parseInt(donationData.amount);
    const formattedPhone = formatPhoneNumber(donationData.phone);

    try {
      const response = await fetch('/api/mpesa/stk-push', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          phoneNumber: formattedPhone,
          amount: amount,
          accountReference: 'Church Donation',
          transactionDesc: `Donation to St. Mary&apos;s Church Constructiono`,
        }),
      });

      const result: STKPushResponse = await response.json();

      if (!response.ok) {
        throw new Error(result.error || 'Failed to initiate donation');
      }

      if (result.success && result.data) {
        // Success message will be handled by parent component if needed
        toast.success("STK push initiated. Check your phone to complete the donation 📲.");
        console.log('STK push initiated successfully:', result.data);
        
        // Optional: Reset form after successful initiation
        // You can call a function from parent to reset if needed
      } else {
        toast.error(result.error || 'Donation initiation failed, Please try again');
        throw new Error(result.message || 'Donation initiation failed');
      }

    } catch (error) {
      toast.error("Something went wrong. Try again  ❌");
      console.error('STK Push error:', error);
      // Error handling is managed by parent component
    } finally {
      setIsProcessing(false);
    }
  };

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
              <p className='text-gray-900'><strong>Account Name:</strong> St. Mary&apos;s Catholic Parish Mukuru</p>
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
              <div className="stk-payment-section">
                <h4>Quick Donation via STK Push</h4>
                <div className="form-group">
                  <label className='text-gray-900' htmlFor="phone">Phone Number</label>
                  <input 
                    type="tel" 
                    id="phone" 
                    name="phone"
                    className={`form-control ${donationData.phone && !isPhoneValid ? 'input-error' : ''} ${isPhoneValid ? 'input-success' : ''}`}
                    placeholder="07XXXXXXXX, 2547XXXXXXXX, or 7XXXXXXXX"
                    value={donationData.phone}
                    onChange={handleInputChange}
                    disabled={isProcessing}
                  />
                  <div className={`phone-hint ${isPhoneValid ? 'hint-success' : 'hint-normal'}`}>
                    {getPhoneFormatHint(donationData.phone)}
                  </div>
                </div>
                <div className="form-group">
                  <label className='text-gray-900' htmlFor="amount">Donation Amount (KES)</label>
                  <input 
                    type="number" 
                    id="amount" 
                    name="amount"
                    className={`form-control ${donationData.amount && !isAmountValid ? 'input-error' : ''} ${isAmountValid ? 'input-success' : ''}`}
                    placeholder="Enter amount" 
                    min="10"
                    value={donationData.amount}
                    onChange={handleInputChange}
                    disabled={isProcessing}
                  />
                  <div className="amount-hint">
                    Minimum donation: KES 10
                  </div>
                </div>
                <button 
                  className="donate-btn" 
                  onClick={handleStkPush}
                  disabled={isProcessing || !isPhoneValid || !isAmountValid}
                >
                  {isProcessing ? (
                    <>
                      <span className="spinner"></span>
                      Processing...
                    </>
                  ) : (
                    `Donate via M-Pesa - KES ${donationData.amount || '0'}`
                  )}
                </button>
              </div>
              
              {statusMessage && (
                <div className={`status-message status-${statusMessage.type}`}>
                  {statusMessage.text}
                </div>
              )}

              <div className="payment-instructions">
                <p><strong>How to donate via STK Push:</strong></p>
                <ol>
                  <li>Enter your M-Pesa registered phone number</li>
                  <li>Enter donation amount (minimum KES 10)</li>
                  <li>Click &quot;Donate via M-Pesa&quot;</li>
                  <li>Check your phone for STK push prompt</li>
                  <li>Enter your M-Pesa PIN to complete donation</li>
     

                </ol>
              </div>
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
        
        .donation-card h4 {
          color: #1a4b8c;
          margin-bottom: 15px;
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
        
        .stk-payment-section {
          display: flex;
          flex-direction: column;
          gap: 20px;
        }
        
        .form-group {
          display: flex;
          flex-direction: column;
          gap: 8px;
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
          transition: all 0.3s ease;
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
        
        .input-success {
          border-color: #28a745;
          box-shadow: 0 0 0 2px rgba(40, 167, 69, 0.2);
        }
        
        .input-error {
          border-color: #dc3545;
          box-shadow: 0 0 0 2px rgba(220, 53, 69, 0.2);
        }
        
        .phone-hint {
          font-size: 0.8rem;
          margin-top: 4px;
          transition: color 0.3s ease;
        }
        
        .hint-normal {
          color: #6c757d;
        }
        
        .hint-success {
          color: #28a745;
          font-weight: 500;
        }
        
        .amount-hint {
          font-size: 0.8rem;
          color: #6c757d;
          margin-top: 4px;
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
          transition: all 0.3s;
          font-weight: 600;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
        }
        
        .donate-btn:hover:not(:disabled) {
          background-color: #0d3a73;
          transform: translateY(-1px);
        }
        
        .donate-btn:disabled {
          background-color: #6c757d;
          cursor: not-allowed;
          opacity: 0.6;
          transform: none;
        }
        
        .spinner {
          width: 16px;
          height: 16px;
          border: 2px solid transparent;
          border-top: 2px solid white;
          border-radius: 50%;
          animation: spin 1s linear infinite;
        }
        
        @keyframes spin {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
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