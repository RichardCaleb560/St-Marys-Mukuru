
import React, { useState } from 'react';

interface DonationModalProps {
  isOpen: boolean;
  onClose: () => void;
  paymentMethod: 'manual' | 'stk';
  setPaymentMethod: (method: 'manual' | 'stk') => void;
  donationData: {
    modalPhone: string;
    modalAmount: string;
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

const DonationModal: React.FC<DonationModalProps> = ({
  isOpen,
  onClose,
  paymentMethod,
  setPaymentMethod,
  donationData,
  handleInputChange,
  handleManualDonation,
  statusMessage
}) => {
  const [isProcessing, setIsProcessing] = useState(false);
  const [localStatusMessage, setLocalStatusMessage] = useState<{text: string; type: 'success' | 'error'} | null>(null);

  if (!isOpen) return null;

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
    if (!donationData.modalPhone || !isValidPhone(donationData.modalPhone)) {
      showStatusMessage('Please enter a valid phone number (format: 07XXXXXXXX or 2547XXXXXXXX)', 'error');
      return;
    }

    if (!donationData.modalAmount || parseInt(donationData.modalAmount) < 10) {
      showStatusMessage('Please enter a valid amount (minimum KES 10)', 'error');
      return;
    }

    setIsProcessing(true);
    const amount = parseInt(donationData.modalAmount);
    const formattedPhone = formatPhoneNumber(donationData.modalPhone);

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
          `STK push sent to ${donationData.modalPhone}. Please check your phone to complete your donation of KES ${amount}.`, 
          'success'
        );
        
        // Close modal after successful initiation
        setTimeout(() => {
          onClose();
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
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h3 className="modal-title">Make a Donation</h3>
          <button className="close-modal" onClick={onClose}>
            &times;
          </button>
        </div>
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
          <div id="modal-manual-payment">
            <div className="form-group">
              <label className='text-gray-900' htmlFor="modal-amount">Donation Amount (KES)</label>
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
              <label className='text-gray-900' htmlFor="modal-phone">Phone Number</label>
              <input 
                type="tel" 
                id="modal-phone" 
                name="modalPhone"
                className="form-control" 
                placeholder="07XXXXXXXX or 2547XXXXXXXX"
                value={donationData.modalPhone}
                onChange={handleInputChange}
                disabled={isProcessing}
              />
            </div>
            <div className="form-group">
              <label className="text-gray-900" htmlFor="modal-stk-amount">Donation Amount (KES)</label>
              <input 
                type="number" 
                id="modal-stk-amount" 
                name="modalAmount"
                className="form-control" 
                placeholder="Enter amount" 
                min="10"
                value={donationData.modalAmount}
                onChange={handleInputChange}
                disabled={isProcessing}
              />
            </div>
            <button 
              className="donate-btn" 
              onClick={handleStkPush}
              disabled={isProcessing || !donationData.modalPhone || !donationData.modalAmount}
            >
              {isProcessing ? 'Processing...' : `Donate via M-Pesa - KES ${donationData.modalAmount || '0'}`}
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

      <style jsx>{`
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
          padding: 20px;
        }
        
        .modal-content {
          background-color: white;
          padding: 30px;
          border-radius: 10px;
          max-width: 500px;
          width: 100%;
          box-shadow: 0 10px 30px rgba(0, 0, 0, 0.3);
          max-height: 90vh;
          overflow-y: auto;
        }
        
        .modal-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 20px;
          padding-bottom: 15px;
          border-bottom: 1px solid #e9ecef;
        }
        
        .modal-title {
          font-size: 1.5rem;
          color: #1a4b8c;
          margin: 0;
        }
        
        .close-modal {
          background: none;
          border: none;
          font-size: 1.5rem;
          cursor: pointer;
          color: #6c757d;
          padding: 0;
          width: 30px;
          height: 30px;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: color 0.3s;
        }
        
        .close-modal:hover {
          color: #495057;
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
          transition: border-color 0.3s;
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
          .modal-content {
            padding: 20px;
            margin: 10px;
          }
          
          .modal-title {
            font-size: 1.3rem;
          }
        }
      `}</style>
    </div>
  );
};

export default DonationModal;