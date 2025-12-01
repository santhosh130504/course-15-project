import React, { useState } from 'react';
import MockPaymentModal from './MockPaymentModal';
import './SubscriptionModal.css';
//Premium upgrade interface with payment integration. Shows plan features, pricing, 
// and handles subscription workflow.
const SubscriptionModal = ({ isOpen, onClose, onSubscribe }) => {
  const [loading, setLoading] = useState(false);
  const [showPaymentModal, setShowPaymentModal] = useState(false);

  const handlePayment = () => {
    setShowPaymentModal(true);
  };

  const handlePaymentSuccess = async () => {
    setLoading(true);
    try {
      await onSubscribe();
      alert('🎉 Payment successful! Your premium subscription is now active for 30 days.');
      setShowPaymentModal(false);
      onClose();
    } catch (error) {
      console.error('Subscription activation error:', error);
      alert('Payment received but failed to activate subscription. Please contact support.');
    } finally {
      setLoading(false);
    }
  };

  if (!isOpen) return null;

  return (
    <>
      {/* Hide subscription modal when payment modal is open */}
      {!showPaymentModal && (
        <>
          <div className="modal-overlay" onClick={onClose}></div>
          <div className="subscription-modal">
            <button className="modal-close-btn" onClick={onClose}>×</button>

            <div className="modal-header">
              <h2>Upgrade to Premium</h2>
              <p className="modal-subtitle">Unlock unlimited tasks and premium features</p>
            </div>

            <div className="modal-content">
              <div className="plan-card">
                <div className="plan-header">
                  <h3>Premium Plan</h3>
                  <div className="plan-price">
                    <span className="currency">₹</span>
                    <span className="amount">500</span>
                    <span className="period">/month</span>
                  </div>
                  <p className="subscription-duration">30 Days Subscription</p>
                </div>

                <div className="plan-features">
                  <div className="feature-item">
                    <span className="feature-icon">✓</span>
                    <span>Unlimited tasks</span>
                  </div>
                  <div className="feature-item">
                    <span className="feature-icon">✓</span>
                    <span>Unlimited categories</span>
                  </div>
                  <div className="feature-item">
                    <span className="feature-icon">✓</span>
                    <span>Priority support</span>
                  </div>
                  <div className="feature-item">
                    <span className="feature-icon">✓</span>
                    <span>Advanced analytics</span>
                  </div>
                  <div className="feature-item">
                    <span className="feature-icon">✓</span>
                    <span>Email notifications</span>
                  </div>
                </div>

                <div className="current-limit-info">
                  <p>You've reached the free plan limit of 5 tasks.</p>
                  <p className="upgrade-prompt">Upgrade now to continue adding tasks!</p>
                </div>

                <div className="subscription-notice">
                  <p className="notice-icon">⚠️</p>
                  <p className="notice-text">After 30 days, subscription will expire and you'll be reverted to the free plan (5 tasks limit). Renew to continue unlimited access.</p>
                </div>

                <button
                  className="subscribe-btn"
                  onClick={handlePayment}
                  disabled={loading}
                >
                  {loading ? 'Processing...' : '💳 Pay ₹500 Now'}
                </button>

                <p className="payment-note">🔒 Secure payment with multiple options</p>
              </div>
            </div>
          </div>
        </>
      )}

      <MockPaymentModal
        isOpen={showPaymentModal}
        onClose={() => setShowPaymentModal(false)}
        onSuccess={handlePaymentSuccess}
        amount={500}
      />
    </>
  );
};

export default SubscriptionModal;