import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import '../styles/Cart.css';

function Cart({ cart, updateQuantity, removeFromCart }) {
  const navigate = useNavigate();

  const calculateTotal = () => {
    return cart.reduce((total, item) => total + (item.price * item.quantity), 0).toFixed(2);
  };

  if (cart.length === 0) {
    return (
      <div className="empty-cart">
        <h2>Your Cart is Empty</h2>
        <p>Add some stylish sneakers to your cart!</p>
        <Link to="/" className="continue-shopping">Continue Shopping</Link>
      </div>
    );
  }

  return (
    <div className="cart">
      <h1>Shopping Cart</h1>
      
      <div className="cart-container">
        <div className="cart-items">
          {cart.map((item) => (
            <div key={`${item._id}-${item.selectedSize}-${item.selectedColor}`} className="cart-item">
              <img src={item.image} alt={item.name} />
              <div className="item-details">
                <h3>{item.name}</h3>
                <p className="brand">{item.brand}</p>
                <p className="item-specs">
                  Size: <strong>{item.selectedSize}</strong> | 
                  Color: <strong>{item.selectedColor}</strong>
                </p>
                <p className="item-price">${item.price}</p>
              </div>
              <div className="item-actions">
                <div className="quantity-controls">
                  <button onClick={() => updateQuantity(item._id, item.selectedSize, item.selectedColor, item.quantity - 1)}>
                    -
                  </button>
                  <span>{item.quantity}</span>
                  <button onClick={() => updateQuantity(item._id, item.selectedSize, item.selectedColor, item.quantity + 1)}>
                    +
                  </button>
                </div>
                <button 
                  className="remove-btn" 
                  onClick={() => removeFromCart(item._id, item.selectedSize, item.selectedColor)}
                >
                  Remove
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="cart-summary">
          <h2>Order Summary</h2>
          <div className="summary-row">
            <span>Subtotal:</span>
            <span>${calculateTotal()}</span>
          </div>
          <div className="summary-row">
            <span>Shipping:</span>
            <span>Free</span>
          </div>
          <div className="summary-row total">
            <span>Total:</span>
            <span>${calculateTotal()}</span>
          </div>
          <button className="checkout-btn" onClick={() => navigate('/checkout')}>
            Proceed to Checkout
          </button>
          <Link to="/" className="continue-shopping">Continue Shopping</Link>
        </div>
      </div>
    </div>
  );
}

export default Cart;
