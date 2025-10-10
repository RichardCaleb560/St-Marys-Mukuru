import React, { useState } from 'react';
import Image from 'next/image';
import toast from 'react-hot-toast';

interface MerchandiseProps {
  onProductPurchase: (productName: string, price: string) => void;
}

interface Product {
  name: string;
  price: number;
  description: string;
  image: string;
  category: 'adult' | 'youth' | 'children';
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

const Merchandise: React.FC<MerchandiseProps> = ({ onProductPurchase }) => {
  const [purchaseModalOpen, setPurchaseModalOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [quantity, setQuantity] = useState(1);
  const [phoneNumber, setPhoneNumber] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [statusMessage, setStatusMessage] = useState<{text: string, type: 'success' | 'error'} | null>(null);
  const [selectedSize, setSelectedSize] = useState<string>('');
  const [showSizeAlert, setShowSizeAlert] = useState(false);

  const products: Product[] = [
    {
      name: "Charity Walk T-Shirt (Adult)",
      price: 2000,
      description: "High-quality cotton t-shirt with the St. Mary&apos;s Charity Walk design. Available in sizes S, M, L, XL, XXL.",
      image: "/merchandise/Adult.png",
      category: 'adult'
    },
    {
      name: "Charity Walk T-Shirt (Youth)",
      price: 1500,
      description: "For our Future, The Youths. Also Available in all sizes.",
      image: "/merchandise/youth.png",
      category: 'youth'
    },
    {
      name: "Children T-Shirt",
      price: 1000,
      description: "Perfect for younger participants below the age of 11",
      image: "/merchandise/kid.png",
      category: 'children'
    },
  ];

  // Size options for Adult and Youth shirts
  const sizeOptions = ['S', 'M', 'L', 'XL', 'XXL', 'XXXL'];

  const handlePurchaseClick = (product: Product) => {
    setSelectedProduct(product);
    setQuantity(1);
    setPhoneNumber('');
    setSelectedSize('');
    setStatusMessage(null);
    setShowSizeAlert(false);
    setPurchaseModalOpen(true);
  };

  const closeModal = () => {
    setPurchaseModalOpen(false);
    setIsProcessing(false);
    setStatusMessage(null);
    setSelectedSize('');
    setPhoneNumber('');
    setQuantity(1);
    setShowSizeAlert(false);
  };

  // Show size alert toast
  const showSizeAlertToast = () => {
    setShowSizeAlert(true);
    // Auto hide after 4 seconds
    setTimeout(() => setShowSizeAlert(false), 5000);
  };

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
      return true;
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
      return digits;
    } else if (digits.startsWith('0') && digits.length === 10) {
      return '254' + digits.substring(1);
    } else if (digits.startsWith('7') && digits.length === 9) {
      return '254' + digits;
    } else if (digits.startsWith('1') && digits.length === 9) {
      return '254' + digits;
    } else if (digits.startsWith('254') && digits.length > 12) {
      return digits.substring(0, 12);
    }
    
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

  const showStatusMessage = (message: string, type: 'success' | 'error') => {
    setStatusMessage({ text: message, type });
    setTimeout(() => setStatusMessage(null), 10000);
  };

  const handleStkPush = async () => {
    if (!selectedProduct) return;

    if (!phoneNumber || !isValidPhone(phoneNumber)) {
      showStatusMessage('Please enter a valid phone number', 'error');
      return;
    }

    if (quantity < 1) {
      showStatusMessage('Please enter a valid quantity', 'error');
      return;
    }

    // Check if size is required but not selected - show toast alert
    if ((selectedProduct.category === 'adult' || selectedProduct.category === 'youth') && !selectedSize) {
      showSizeAlertToast();
      return;
    }

    setIsProcessing(true);
    const totalAmount = selectedProduct.price * quantity;
    const formattedPhone = formatPhoneNumber(phoneNumber);

    // Include size in transaction description if applicable
    const sizeInfo = selectedSize ? `, Size: ${selectedSize}` : '';
    const transactionDesc = `Purchase of ${quantity} ${selectedProduct.name}${sizeInfo}`;

    try {
      showStatusMessage('Initiating M-Pesa payment...', 'success');

      const response = await fetch('/api/mpesa/stk-push', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          phoneNumber: formattedPhone,
          amount: totalAmount,
          accountReference: 'TShirt Purchase',
          transactionDesc: transactionDesc,
        }),
      });

      const result: STKPushResponse = await response.json();

      if (!response.ok) {
        toast.success('Payment initiation failed, Please try again');
        throw new Error(result.error || 'Failed to initiate payment');

      }

      if (result.success && result.data) {
        const sizeMessage = selectedSize ? ` (Size: ${selectedSize})` : '';
        showStatusMessage(
          `STK push sent to ${phoneNumber}. Please check your phone to complete payment of KES ${totalAmount} for ${quantity} ${selectedProduct.name}${sizeMessage}.`, 
          'success'
        );
        toast.success(  `STK push sent to ${phoneNumber}. Please check your phone to complete payment of KES ${totalAmount} for ${quantity} ${selectedProduct.name}${sizeMessage}.`, 
        )
        
        // Close modal after successful initiation
        setTimeout(() => {
          closeModal();
          onProductPurchase(selectedProduct.name, `KES ${totalAmount}`);
        }, 5000);
      } else {
        toast.error(result.message || 'Payment initiation failed, Please try again');
        throw new Error(result.message || 'Payment initiation failed');
      }

    } catch (error) {
      console.error('STK Push error:', error);
      showStatusMessage(
        error instanceof Error ? error.message : 'Failed to initiate payment. Please try again.',
        'error'
      );
      toast.error("Something went wrong. Try again  ❌");
    } finally {
      setIsProcessing(false);
    }
  };

  const totalAmount = selectedProduct ? selectedProduct.price * quantity : 0;
  const isPhoneValid = phoneNumber ? isValidPhone(phoneNumber) : false;
  const isAmountValid = totalAmount >= 10; // Minimum amount for M-Pesa

  return (
    <>
      <section id="merchandise" className="merchandise-section">
        <div className="container">
          <h2 className="section-title">Fundraising T-Shirts</h2>
          <p className="merchandise-description">
            Purchase our exclusive charity walk t-shirts to show your support and help us raise funds for the church construction. 
            Available in various sizes for men, women, and children.
          </p>
          
          <div className="products">
            {products.map((product, index) => (
              <div key={index} className="product-card">
                <div className="product-image">
                  <Image 
                    src={product.image} 
                    alt={product.name} 
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    style={{ objectFit: 'cover' }}
                    className='product-img'
                  />
                </div>
                <div className="product-info">
                  <h3>{product.name}</h3>
                  <p className='text-gray-900'>{product.description}</p>
                  <p className="price">KES {product.price.toLocaleString()}</p>
                  <button 
                    className="buy-button" 
                    onClick={() => handlePurchaseClick(product)}
                  >
                    Purchase
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Purchase Modal */}
      {purchaseModalOpen && selectedProduct && (
        <div className="modal-overlay" onClick={closeModal}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h3 className="modal-title">Purchase T-Shirt</h3>
              <button className="close-modal" onClick={closeModal}>
                &times;
              </button>
            </div>

            <div className="modal-body">
              <div className="product-summary">
                <div className="product-image-small">
                  <Image 
                    src={selectedProduct.image} 
                    alt={selectedProduct.name}
                    width={60}
                    height={60}
                    style={{ objectFit: 'cover' }}
                  />
                </div>
                <div className="product-details">
                  <h4>{selectedProduct.name}</h4>
                  <p className="product-price">KES {selectedProduct.price.toLocaleString()} each</p>
                </div>
              </div>

              {/* Size Selection - Only for Adult and Youth */}
              {(selectedProduct.category === 'adult' || selectedProduct.category === 'youth') && (
                <div className="form-group">
                  <label htmlFor="size">Select Size</label>
                  <div className="size-options">
                    {sizeOptions.map((size) => (
                      <button
                        key={size}
                        type="button"
                        className={`size-option ${selectedSize === size ? 'selected' : ''}`}
                        onClick={() => setSelectedSize(size)}
                      >
                        {size}
                      </button>
                    ))}
                  </div>
                  {!selectedSize && (
                    <div className="size-hint">
                      ⚠️ Please select your t-shirt size
                    </div>
                  )}
                </div>
              )}

              <div className="form-group">
                <label htmlFor="quantity">Quantity</label>
                <div className="quantity-selector">
                  <button 
                    type="button" 
                    className="quantity-btn"
                    onClick={() => setQuantity(prev => Math.max(1, prev - 1))}
                    disabled={quantity <= 1}
                  >
                    -
                  </button>
                  <input
                    type="number"
                    id="quantity"
                    className="quantity-input"
                    value={quantity}
                    onChange={(e) => setQuantity(Math.max(1, parseInt(e.target.value) || 1))}
                    min="1"
                  />
                  <button 
                    type="button" 
                    className="quantity-btn"
                    onClick={() => setQuantity(prev => prev + 1)}
                  >
                    +
                  </button>
                </div>
              </div>

              <div className="total-amount">
                <strong>Total Amount: KES {totalAmount.toLocaleString()}</strong>
              </div>

              <div className="form-group">
                <label htmlFor="phone">Phone Number (M-Pesa)</label>
                <input
                  type="tel"
                  id="phone"
                  className={`form-control ${phoneNumber && !isPhoneValid ? 'input-error' : ''} ${isPhoneValid ? 'input-success' : ''}`}
                  placeholder="07XXXXXXXX, 2547XXXXXXXX, or 7XXXXXXXX"
                  value={phoneNumber}
                  onChange={(e) => setPhoneNumber(e.target.value)}
                  disabled={isProcessing}
                />
                <div className={`phone-hint ${isPhoneValid ? 'hint-success' : 'hint-normal'}`}>
                  {getPhoneFormatHint(phoneNumber)}
                </div>
              </div>

              {statusMessage && (
                <div className={`status-message status-${statusMessage.type}`}>
                  {statusMessage.text}
                </div>
              )}

              <button 
                className="stk-button"
                onClick={handleStkPush}
                disabled={isProcessing || !isPhoneValid || !isAmountValid || ((selectedProduct.category === 'adult' || selectedProduct.category === 'youth') && !selectedSize)}
              >
                {isProcessing ? (
                  <>
                    <span className="spinner"></span>
                    Processing...
                  </>
                ) : (
                  `Pay with M-Pesa - KES ${totalAmount.toLocaleString()}`
                )}
              </button>

              <div className="payment-instructions">
                <p><strong>How to pay:</strong></p>
                <ol>
                  <li>{(selectedProduct.category === 'adult' || selectedProduct.category === 'youth') ? 'Select your preferred size and ' : ''}Confirm the quantity of shirt(s) you want to purchase</li>
                  <li>Enter your M-Pesa registered phone number</li>
                  <li>Click &quot;Pay with M-Pesa&quot;</li>
                  <li>Check your phone for STK push prompt</li>
                  <li>Enter your M-Pesa PIN to complete payment</li>
                </ol>
              </div>
            </div>
          </div>

          {/* Size Alert Toast */}
          {showSizeAlert && (
            <div className="size-alert-toast">
              <div className="toast-icon">⚠️</div>
              <div className="toast-content">
                <div className="toast-title">Size Required</div>
                <div className="toast-message">Please select a t-shirt size before purchasing</div>
              </div>
              <button 
                className="toast-close"
                onClick={() => setShowSizeAlert(false)}
              >
                &times;
              </button>
            </div>
          )}
        </div>
      )}

      <style jsx>{`
        .merchandise-section {
          background-color: #f0f4f8;
        }
        
        .merchandise-description {
          text-align: center;
          margin-bottom: 40px;
          max-width: 800px;
          margin-left: auto;
          margin-right: auto;
          color: #333;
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
          box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
          transition: transform 0.3s;
        }
        
        .product-card:hover {
          transform: translateY(-5px);
          box-shadow: 0 10px 25px rgba(0, 0, 0, 0.15);
        }
        
        .product-image {
          height: 400px;
          background-color: #ddd;
          display: flex;
          align-items: center;
          justify-content: center;
          overflow: hidden;
          position: relative;
        }
        
        .product-img {
          transition: transform 0.3s ease;
        }
        
        .product-card:hover .product-img {
          transform: scale(1.05);
        }
        
        .product-info {
          padding: 20px;
        }
        
        .product-info h3 {
          margin-bottom: 10px;
          color: #1a4b8c;
        }
        
        .price {
          font-size: 1.5rem;
          font-weight: bold;
          color: #8b0000;
          margin: 10px 0;
        }
        
        .buy-button {
          display: block;
          width: 100%;
          background-color: #1a4b8c;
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
        
        section {
          padding: 60px 0;
        }
        
        .section-title {
          text-align: center;
          margin-bottom: 40px;
          color: #1a4b8c;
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

        /* Modal Styles */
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
        }
        
        .close-modal:hover {
          color: #495057;
        }
        
        .modal-body {
          display: flex;
          flex-direction: column;
          gap: 20px;
        }
        
        .product-summary {
          display: flex;
          align-items: center;
          gap: 15px;
          padding: 15px;
          background-color: #f8f9fa;
          border-radius: 8px;
          border: 1px solid #e9ecef;
        }
        
        .product-image-small {
          width: 60px;
          height: 60px;
          border-radius: 6px;
          overflow: hidden;
          flex-shrink: 0;
          position: relative;
        }
        
        .product-details h4 {
          margin: 0 0 5px 0;
          color: #1a4b8c;
          font-size: 1.1rem;
        }
        
        .product-price {
          margin: 0;
          color: #8b0000;
          font-weight: 600;
        }
        
        .form-group {
          display: flex;
          flex-direction: column;
          gap: 8px;
        }
        
        .form-group label {
          font-weight: 600;
          color: #495057;
        }
        
        .form-control {
          padding: 12px;
          border: 1px solid #ddd;
          border-radius: 5px;
          font-size: 1rem;
          transition: border-color 0.3s;
          color: black;
        }
        
        .form-control:focus {
          outline: none;
          border-color: #1a4b8c;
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

        /* Size Hint */
        .size-hint {
          font-size: 0.85rem;
          color: #dc3545;
          font-weight: 500;
          display: flex;
          align-items: center;
          gap: 5px;
          margin-top: 5px;
        }
        
        /* Size Options Styles */
        .size-options {
          display: flex;
          gap: 10px;
          flex-wrap: wrap;
        }
        
        .size-option {
          padding: 10px 15px;
          border: 2px solid #ddd;
          background-color: white;
          border-radius: 5px;
          cursor: pointer;
          transition: all 0.3s ease;
          font-weight: 600;
          color: #495057;
        }
        
        .size-option:hover {
          border-color: #1a4b8c;
          background-color: #f8f9fa;
        }
        
        .size-option.selected {
          border-color: #1a4b8c;
          background-color: #1a4b8c;
          color: white;
        }
        
        .quantity-selector {
          display: flex;
          align-items: center;
          gap: 10px;
          max-width: 150px;
        }
        
        .quantity-btn {
          width: 40px;
          height: 40px;
          border: 1px solid #ddd;
          background-color: #f8f9fa;
          border-radius: 5px;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          font-size: 1.2rem;
          transition: all 0.3s;
          color: #333;
        }
        
        .quantity-btn:hover:not(:disabled) {
          background-color: #e9ecef;
        }
        
        .quantity-btn:disabled {
          opacity: 0.5;
          cursor: not-allowed;
        }
        
        .quantity-input {
          width: 60px;
          height: 40px;
          border: 1px solid #ddd;
          border-radius: 5px;
          text-align: center;
          font-size: 1rem;
          color:black;
        }
        
        .total-amount {
          padding: 15px;
          background-color: #e7f3ff;
          border-radius: 8px;
          text-align: center;
          border: 1px solid #b3d9ff;
          color: #1a4b8c;
        }
        
        .stk-button {
          background-color: #28a745;
          color: white;
          border: none;
          padding: 15px;
          border-radius: 5px;
          font-size: 1.1rem;
          cursor: pointer;
          transition: background-color 0.3s;
          font-weight: 600;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
        }
        
        .stk-button:hover:not(:disabled) {
          background-color: #218838;
        }
        
        .stk-button:disabled {
          background-color: #6c757d;
          cursor: not-allowed;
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
          margin-top: 10px;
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
          color: #856404;
        }

        .payment-instructions ol {
          margin: 10px 0 0 0;
          padding-left: 20px;
        }

        .payment-instructions li {
          margin-bottom: 5px;
        }

        /* Size Alert Toast Styles */
        .size-alert-toast {
          position: fixed;
          top: 20px;
          right: 20px;
          background: #fff3cd;
          border: 1px solid #ffeaa7;
          border-radius: 8px;
          padding: 16px;
          box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
          z-index: 1001;
          display: flex;
          align-items: center;
          gap: 12px;
          min-width: 300px;
          max-width: 400px;
          animation: slideInToast 0.3s ease-out;
        }

        .toast-icon {
          font-size: 20px;
          flex-shrink: 0;
        }

        .toast-content {
          flex: 1;
        }

        .toast-title {
          font-weight: 600;
          color: #856404;
          margin-bottom: 4px;
        }

        .toast-message {
          color: #856404;
          font-size: 0.9rem;
        }

        .toast-close {
          background: none;
          border: none;
          font-size: 18px;
          cursor: pointer;
          color: #856404;
          padding: 4px;
          width: 24px;
          height: 24px;
          display: flex;
          align-items: center;
          justify-content: center;
          border-radius: 4px;
          transition: background-color 0.2s;
        }

        .toast-close:hover {
          background-color: rgba(0, 0, 0, 0.1);
        }

        @keyframes slideInToast {
          from {
            transform: translateX(100%);
            opacity: 0;
          }
          to {
            transform: translateX(0);
            opacity: 1;
          }
        }

        /* Responsive Design */
        @media (max-width: 768px) {
          .modal-content {
            padding: 20px;
            margin: 10px;
          }
          
          .size-options {
            gap: 8px;
          }
          
          .size-option {
            padding: 8px 12px;
            font-size: 0.9rem;
          }

          .size-alert-toast {
            left: 15px;
            right: 15px;
            top: 15px;
            min-width: auto;
            max-width: none;
          }
        }

        @media (max-width: 480px) {
          .size-options {
            justify-content: center;
          }
          
          .size-option {
            flex: 1;
            min-width: 50px;
            text-align: center;
          }

          .size-alert-toast {
            padding: 12px;
          }
        }
      `}</style>
    </>
  );
};

export default Merchandise;