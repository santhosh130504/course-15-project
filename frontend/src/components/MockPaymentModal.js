import React, { useState, useEffect } from 'react';
import './MockPaymentModal.css';
//Subscription payment interface with multiple payment methods, validation, 
// and success flow simulation.
const MockPaymentModal = ({ isOpen, onClose, onSuccess, amount = 500 }) => {
  const [step, setStep] = useState('payment'); // payment, processing, success
  const [cardNumber, setCardNumber] = useState('');
  const [expiry, setExpiry] = useState('');
  const [cvv, setCvv] = useState('');
  const [name, setName] = useState('');
  const [paymentMethod, setPaymentMethod] = useState('card');

  useEffect(() => {
    if (!isOpen) {
      // Reset state when modal closes
      setStep('payment');
      setCardNumber('');
      setExpiry('');
      setCvv('');
      setName('');
      setPaymentMethod('card');
    }
  }, [isOpen]);

  const formatCardNumber = (value) => {
    const cleaned = value.replace(/\s/g, '');
    const formatted = cleaned.match(/.{1,4}/g)?.join(' ') || cleaned;
    return formatted;
  };

  const handleCardNumberChange = (e) => {
    const value = e.target.value.replace(/\s/g, '');
    if (value.length <= 16 && /^\d*$/.test(value)) {
      setCardNumber(formatCardNumber(value));
    }
  };

  const handleExpiryChange = (e) => {
    let value = e.target.value.replace(/\D/g, '');

    // Validate month in real-time
    if (value.length >= 1) {
      const firstDigit = parseInt(value[0], 10);

      // First digit can only be 0 or 1
      if (firstDigit > 1) {
        return; // Block input if first digit > 1 (months can only be 01-12)
      }

      // If we have 2 digits, validate the complete month
      if (value.length >= 2) {
        const month = parseInt(value.substring(0, 2), 10);

        // Month must be between 01 and 12
        if (month < 1 || month > 12) {
          return; // Block input if month is invalid
        }

        // Add slash after valid month
        value = value.slice(0, 2) + '/' + value.slice(2, 4);
      }
    }

    // Limit to MM/YY format (5 characters max)
    if (value.length <= 5) {
      setExpiry(value);
    }
  };

  const handleCvvChange = (e) => {
    const value = e.target.value;
    if (value.length <= 3 && /^\d*$/.test(value)) {
      setCvv(value);
    }
  };

  const handleNameChange = (e) => {
    const value = e.target.value;
    // Only allow letters and spaces
    if (/^[a-zA-Z\s]*$/.test(value)) {
      setName(value);
    }
  };

  const validateExpiryDate = (expiryStr) => {
    if (!expiryStr || expiryStr.length !== 5) {
      return { valid: false, message: 'Please enter expiry date in MM/YY format' };
    }

    const [month, year] = expiryStr.split('/');
    const monthNum = parseInt(month, 10);
    const yearNum = parseInt(year, 10);

    // Validate month (01-12)
    if (monthNum < 1 || monthNum > 12) {
      return { valid: false, message: 'Invalid month. Please enter a month between 01 and 12' };
    }

    // Check if card is expired
    const currentDate = new Date();
    const currentYear = currentDate.getFullYear() % 100; // Get last 2 digits of year
    const currentMonth = currentDate.getMonth() + 1; // 0-indexed, so add 1

    if (yearNum < currentYear || (yearNum === currentYear && monthNum < currentMonth)) {
      return { valid: false, message: 'Card has expired. Please use a valid card' };
    }

    return { valid: true };
  };

  const handlePayment = async () => {
    // Validate inputs
    if (paymentMethod === 'card') {
      // Check all fields filled
      if (!cardNumber || !expiry || !cvv || !name) {
        alert('Please fill all card details');
        return;
      }

      // Validate card number (must be 16 digits)
      if (cardNumber.replace(/\s/g, '').length !== 16) {
        alert('Card number must be exactly 16 digits');
        return;
      }

      // Validate expiry date
      const expiryValidation = validateExpiryDate(expiry);
      if (!expiryValidation.valid) {
        alert(expiryValidation.message);
        return;
      }

      // Validate CVV (must be exactly 3 digits)
      if (cvv.length !== 3) {
        alert('CVV must be exactly 3 digits');
        return;
      }

      // Validate cardholder name (only letters and spaces, min 3 chars)
      if (name.trim().length < 3) {
        alert('Please enter a valid cardholder name (minimum 3 characters)');
        return;
      }

      if (!/^[a-zA-Z\s]+$/.test(name)) {
        alert('Cardholder name can only contain letters and spaces');
        return;
      }
    }

    // Simulate payment processing
    setStep('processing');

    // Simulate API call delay (2 seconds)
    setTimeout(() => {
      setStep('success');

      // Auto-close and trigger success after showing success message
      setTimeout(() => {
        onSuccess();
        onClose();
      }, 2000);
    }, 2000);
  };

  const handleUPIPayment = () => {
    setStep('processing');
    setTimeout(() => {
      setStep('success');
      setTimeout(() => {
        onSuccess();
        onClose();
      }, 2000);
    }, 2000);
  };

  const handleNetBankingPayment = () => {
    setStep('processing');
    setTimeout(() => {
      setStep('success');
      setTimeout(() => {
        onSuccess();
        onClose();
      }, 2000);
    }, 2000);
  };

  if (!isOpen) return null;

  return (
    <>
      <div className="mock-payment-overlay" onClick={onClose}></div>
      <div className="mock-payment-modal">
        {step === 'payment' && (
          <>
            <div className="payment-header">
              <h2>Secure Payment</h2>
              <button className="close-btn" onClick={onClose}>×</button>
            </div>

            <div className="payment-amount">
              <span className="amount-label">Amount to Pay:</span>
              <span className="amount-value">₹{amount}</span>
            </div>

            <div className="payment-methods">
              <button
                className={`method-btn ${paymentMethod === 'card' ? 'active' : ''}`}
                onClick={() => setPaymentMethod('card')}
              >
                💳 Card
              </button>
              <button
                className={`method-btn ${paymentMethod === 'upi' ? 'active' : ''}`}
                onClick={() => setPaymentMethod('upi')}
              >
                📱 UPI
              </button>
              <button
                className={`method-btn ${paymentMethod === 'netbanking' ? 'active' : ''}`}
                onClick={() => setPaymentMethod('netbanking')}
              >
                🏦 Net Banking
              </button>
            </div>

            {paymentMethod === 'card' && (
              <div className="payment-form">
                <div className="form-group">
                  <label>Card Number</label>
                  <input
                    type="text"
                    placeholder="1234 5678 9012 3456"
                    value={cardNumber}
                    onChange={handleCardNumberChange}
                    className="card-input"
                  />
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label>Expiry Date</label>
                    <input
                      type="text"
                      placeholder="MM/YY"
                      value={expiry}
                      onChange={handleExpiryChange}
                      className="card-input"
                    />
                  </div>
                  <div className="form-group">
                    <label>CVV</label>
                    <input
                      type="text"
                      placeholder="123"
                      value={cvv}
                      onChange={handleCvvChange}
                      className="card-input"
                    />
                  </div>
                </div>

                <div className="form-group">
                  <label>Cardholder Name</label>
                  <input
                    type="text"
                    placeholder="John Doe"
                    value={name}
                    onChange={handleNameChange}
                    className="card-input"
                  />
                </div>

                <button className="pay-btn" onClick={handlePayment}>
                  Pay ₹{amount}
                </button>

                <div className="test-info">
                  <p>🧪 Test Mode - Use any 16-digit number</p>
                </div>
              </div>
            )}

            {paymentMethod === 'upi' && (
              <div className="payment-form">
                <div className="form-group">
                  <label>UPI ID</label>
                  <input
                    type="text"
                    placeholder="yourname@upi"
                    className="card-input"
                  />
                </div>
                <button className="pay-btn" onClick={handleUPIPayment}>
                  Pay ₹{amount} via UPI
                </button>
                <div className="test-info">
                  <p>🧪 Test Mode - Click to simulate payment</p>
                </div>
              </div>
            )}

            {paymentMethod === 'netbanking' && (
              <div className="payment-form">
                <div className="form-group">
                  <label>Select Bank</label>
                  <select className="card-input">
                    <option>State Bank of India</option>
                    <option>HDFC Bank</option>
                    <option>ICICI Bank</option>
                    <option>Axis Bank</option>
                    <option>Kotak Mahindra Bank</option>
                  </select>
                </div>
                <button className="pay-btn" onClick={handleNetBankingPayment}>
                  Pay ₹{amount} via Net Banking
                </button>
                <div className="test-info">
                  <p>🧪 Test Mode - Click to simulate payment</p>
                </div>
              </div>
            )}

            <div className="secure-badge">
              <span>🔒 Secured by 256-bit SSL Encryption</span>
            </div>
          </>
        )}

        {step === 'processing' && (
          <div className="processing-screen">
            <div className="spinner"></div>
            <h3>Processing Payment...</h3>
            <p>Please wait while we process your payment securely</p>
            <div className="processing-steps">
              <div className="step active">✓ Validating payment details</div>
              <div className="step active">✓ Contacting payment gateway</div>
              <div className="step active">⏳ Authorizing transaction...</div>
            </div>
          </div>
        )}

        {step === 'success' && (
          <div className="success-screen">
            <div className="success-icon">✓</div>
            <h3>Payment Successful!</h3>
            <p>Your premium subscription has been activated</p>
            <div className="transaction-details">
              <div className="detail-row">
                <span>Amount Paid:</span>
                <span className="detail-value">₹{amount}</span>
              </div>
              <div className="detail-row">
                <span>Transaction ID:</span>
                <span className="detail-value">TXN{Date.now()}</span>
              </div>
              <div className="detail-row">
                <span>Subscription:</span>
                <span className="detail-value">Premium (30 Days)</span>
              </div>
            </div>
          </div>
        )}
      </div>
    </>
  );
};

export default MockPaymentModal;
