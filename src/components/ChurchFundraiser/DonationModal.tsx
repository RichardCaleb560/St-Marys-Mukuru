//  the top component
import React, { useState } from 'react';
import toast from 'react-hot-toast';

interface DonationModalProps {
  isOpen: boolean;
  onClose: () => void;
  donationData: {
    modalPhone: string;
    modalAmount: string;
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

const DonationModal: React.FC<DonationModalProps> = ({
  isOpen,
  onClose,
  donationData,
  handleInputChange,
  statusMessage
}) => {
  const [isProcessing, setIsProcessing] = useState(false);

  if (!isOpen) return null;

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
  const isPhoneValid = donationData.modalPhone ? isValidPhone(donationData.modalPhone) : false;
  const isAmountValid = donationData.modalAmount && parseInt(donationData.modalAmount) >= 10;

  const handleStkPush = async () => {
    if (!donationData.modalPhone || !isValidPhone(donationData.modalPhone)) {
      // Validation will be shown via UI feedback
      return;
    }

    if (!donationData.modalAmount || parseInt(donationData.modalAmount) < 10) {
      // Validation will be shown via UI feedback
      return;
    }

    setIsProcessing(true);
    const amount = parseInt(donationData.modalAmount);
    const formattedPhone = formatPhoneNumber(donationData.modalPhone);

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
          transactionDesc: `Donation to St. Mary&apos;s Church Construction`,
        }),
      });

      const result: STKPushResponse = await response.json();

      if (!response.ok) {
        toast.error(result.error || 'Donation initiation failed, Please try again');
        throw new Error(result.error || 'Failed to initiate donation');
        
      }

      if (result.success && result.data) {
        // Success message will be handled by parent component
        toast.success("STK push initiated. Check your phone to complete the donation 📲.");
        console.log('STK push initiated successfully:', result.data);
        
        
        // Close modal after successful initiation
        setTimeout(() => {
          onClose();
        }, 5000);
      } else {
        toast.error(result.message || 'Donation initiation failed, Please try again  ❌');
        throw new Error(result.message || 'Donation initiation failed');
      }

    } catch (error) {
      console.error('STK Push error:', error);
    
      // Error handling is managed by parent component
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h3 className="modal-title">Make a Donation</h3>
          <button className="close-modal" onClick={onClose}>
            &times;
          </button>
        </div>
        
        <div id="modal-stk-payment">
          <div className="form-group">
            <label className='text-gray-900' htmlFor="modal-phone">Phone Number</label>
            <input 
              type="tel" 
              id="modal-phone" 
              name="modalPhone"
              className={`form-control ${donationData.modalPhone && !isPhoneValid ? 'input-error' : ''} ${isPhoneValid ? 'input-success' : ''}`}
              placeholder="07XXXXXXXX, 2547XXXXXXXX, or 7XXXXXXXX"
              value={donationData.modalPhone}
              onChange={handleInputChange}
              disabled={isProcessing}
            />
            <div className={`phone-hint ${isPhoneValid ? 'hint-success' : 'hint-normal'}`}>
              {getPhoneFormatHint(donationData.modalPhone)}
            </div>
          </div>
          <div className="form-group">
            <label className="text-gray-900" htmlFor="modal-stk-amount">Donation Amount (KES)</label>
            <input 
              type="number" 
              id="modal-stk-amount" 
              name="modalAmount"
              className={`form-control ${donationData.modalAmount && !isAmountValid ? 'input-error' : ''} ${isAmountValid ? 'input-success' : ''}`}
              placeholder="Enter amount" 
              min="10"
              value={donationData.modalAmount}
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
              `Donate via M-Pesa - KES ${donationData.modalAmount || '0'}`
            )}
          </button>
        </div>
        
        {statusMessage && (
          <div className={`status-message status-${statusMessage.type}`}>
            {statusMessage.text}
          </div>
        )}

        <div className="payment-instructions">
          <p><strong>How to donate:</strong></p>
          <ol>
            <li>Enter your M-Pesa registered phone number</li>
            <li>Enter donation amount (minimum KES 10)</li>
            <li>Click &quot;Donate via M-Pesa&quot;</li>
            <li>Check your phone for STK push prompt</li>
            <li>Enter your M-Pesa PIN to complete donation</li>
          </ol>
        </div>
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