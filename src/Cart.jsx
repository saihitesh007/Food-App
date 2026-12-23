import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { Link } from 'react-router-dom';
import './App.css';
import { ToastContainer, toast } from 'react-toastify';
import { removeFromCart, IncreaseQuantity, decreaseQuantity, clearCart } from './CartSlice';
import { QRCode } from 'react-qr-code';
function Cart() {
  const cartItems = useSelector((state) => state.cart);

  const totalPrice = cartItems.reduce(
    (total, item) => total + (item.price * item.quantity),
    0
  );
  let dispatch = useDispatch();

  return (
    <section className="cart-page">
      <ToastContainer position="top-right" autoClose={3000} />

      <div className="cart-header">
        <div className="cart-header-copy">
          <span className="section-kicker">SAFFRON &amp; EMBER KITCHEN</span>
          <h1>🍽️ Your Table Order</h1>
          <p>Review your selected dishes before sending them to the kitchen.</p>
        </div>

        <button className="clear-cart-btn" onClick={() => dispatch(clearCart())}>
          Clear Cart
        </button>
      </div>

      {cartItems.length === 0 ? (
        <div className="cart-empty-card">
          <div className="empty-plate-icon" aria-hidden="true">🍲</div>
          <h2>Your Cart is Empty!</h2>
          <p>
            Looks like your plate is waiting. Explore our wood-fired vegetarian dishes or
            charcoal grill specials to start your order.
          </p>
          <div className="empty-actions">
            <Link to="/veg" className="hero-primary">
              Browse Veg Menu <span>↗</span>
            </Link>
            <Link to="/nonveg" className="hero-secondary">
              Browse Non-Veg Menu <span>→</span>
            </Link>
          </div>
        </div>
      ) : (
        <div className="cart-layout">
          <div className="cart-items-list">
            {cartItems.map((item, index) => (
              <div className="cart-item-card" key={index}>
                <img src={item.image} alt={item.name} />

                <div className="cart-item-details">
                  <h3>{item.name}</h3>
                  <p className="cart-item-price">₹{item.price}</p>
                </div>

                <div className="qty-stepper">
                  <button
                    className="qty-btn"
                    onClick={() => {
                      dispatch(decreaseQuantity(item));
                    }}
                  >
                    -
                  </button>
                  <p className="qty-value">Quantity: {item.quantity}</p>
                  <button
                    className="qty-btn"
                    onClick={() => {
                      dispatch(IncreaseQuantity(item));
                    }}
                  >
                    +
                  </button>
                </div>

                <button
                  className="remove-item-btn"
                  onClick={() => {
                    dispatch(removeFromCart(item));
                    toast.error(`Product ${item.name} removed from cart.`);
                  }}
                >
                  Remove
                </button>
              </div>
            ))}
          </div>

          <aside className="cart-summary-card">
            <h2>Order Summary</h2>
            <p className="summary-subtitle">Prepared fresh at Saffron &amp; Ember Kitchen</p>

            <div className="summary-row">
              <span>Dishes in Order</span>
              <span>{cartItems.length}</span>
            </div>
            <div className="summary-row">
              <span>Kitchen Packaging</span>
              <span>Complimentary</span>
            </div>

            <div className="summary-total-row">
              <span>Total Amount</span>
              <strong>₹{totalPrice}</strong>
            </div>

            <button className="place-order-btn" >
              Place Order
            </button>
            <p className="summary-note">Estimated preparation time: 20–30 minutes</p>

            <div className="upi-qr-section">
              <div className="upi-qr-header">
                <span className="upi-qr-label">Scan to Pay via UPI</span>
                <span className="upi-qr-badge">Instant</span>
              </div>
              <div className="upi-qr-frame">
                <QRCode
                  size={140}
                  value={`upi://pay?pa=7993779331@fam&pn=EmberStore&am=${totalPrice}&cu=INR`}
                />
              </div>
              <p className="upi-qr-caption">
                Pay <strong>₹{totalPrice}</strong> directly to EmberStore using any UPI app
              </p>
            </div>
          </aside>
        </div>
      )}
    </section>
  );
}

export default Cart;
