import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import '../styles/OrderSuccess.css';

function OrderSuccess() {
  const location = useLocation();
  const orderId = location.state?.orderId;

  return (
    <div className="order-success">
      <div className="success-card">
        <div className="success-icon">✓</div>
        <h1>Order Placed Successfully!</h1>
        <p>Thank you for your order. We'll send you a confirmation email shortly.</p>
        {orderId && <p className="order-id">Order ID: <strong>{orderId}</strong></p>}
        <div className="success-actions">
          <Link to="/" className="continue-btn">Continue Shopping</Link>
        </div>
      </div>
    </div>
  );
}

export default OrderSuccess;
