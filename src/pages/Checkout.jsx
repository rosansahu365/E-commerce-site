import { useState, useMemo } from 'react';
import { Link, Navigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { formatINR } from '../utils/currency';
import '../styles/Checkout.css';

function generateOrderId() {
  return 'TL' + Math.random().toString(36).slice(2, 9).toUpperCase();
}

export default function Checkout() {
  const { items, totals, appliedCoupon, clearCart } = useCart();
  const { user } = useAuth();
  const [placed, setPlaced] = useState(false);
  const [orderId] = useState(generateOrderId);
  const [address, setAddress] = useState({
    fullName: user?.name || '',
    phone: '',
    line1: '',
    city: '',
    state: '',
    pincode: '',
    payment: 'card',
  });

  const orderDate = useMemo(
    () => new Date().toLocaleString('en-IN', { dateStyle: 'medium', timeStyle: 'short' }),
    []
  );

  if (items.length === 0 && !placed) {
    return <Navigate to="/cart" replace />;
  }

  const handleChange = (field) => (e) => {
    setAddress((prev) => ({ ...prev, [field]: e.target.value }));
  };

  const handlePlaceOrder = (e) => {
    e.preventDefault();
    setPlaced(true);
  };

  if (placed) {
    return (
      <div className="container checkout-page">
        <div className="order-success">
          <span className="order-success-badge">✓</span>
          <h1>Order confirmed</h1>
          <p>Thanks {address.fullName || user?.username}, here's everything about your purchase.</p>
        </div>

        <div className="receipt">
          <div className="receipt-head">
            <div>
              <span className="eyebrow">Order ID</span>
              <div className="receipt-order-id">{orderId}</div>
            </div>
            <div>
              <span className="eyebrow">Placed on</span>
              <div>{orderDate}</div>
            </div>
            <div>
              <span className="eyebrow">Payment method</span>
              <div style={{ textTransform: 'capitalize' }}>{address.payment}</div>
            </div>
          </div>

          <div className="receipt-section">
            <h4>Shipping to</h4>
            <p>
              {address.fullName || user?.username} · {address.phone || '—'}
              <br />
              {address.line1 || '—'}
              <br />
              {[address.city, address.state, address.pincode].filter(Boolean).join(', ') || '—'}
            </p>
          </div>

          <div className="receipt-section">
            <h4>Items ({totals.totalItems})</h4>
            <div className="receipt-items">
              {items.map((item) => (
                <div className="receipt-item" key={item.id}>
                  <img src={item.thumbnail} alt={item.title} />
                  <div className="receipt-item-info">
                    <span>{item.title}</span>
                    <span className="eyebrow">{item.storeCategory} · Qty {item.quantity}</span>
                  </div>
                  <div className="receipt-item-price">{formatINR(item.price * item.quantity)}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="receipt-section">
            <h4>Bill details</h4>
            <div className="summary-rows" style={{ borderBottom: 'none', marginBottom: 0 }}>
              <div className="summary-row">
                <span>Subtotal</span>
                <span>{formatINR(totals.subtotal)}</span>
              </div>
              {totals.discount > 0 && (
                <div className="summary-row summary-discount">
                  <span>Coupon ({appliedCoupon?.code})</span>
                  <span>−{formatINR(totals.discount)}</span>
                </div>
              )}
              <div className="summary-row">
                <span>Delivery charge</span>
                <span>{totals.deliveryCharge === 0 ? 'FREE' : formatINR(totals.deliveryCharge)}</span>
              </div>
              <div className="summary-row">
                <span>GST (12%)</span>
                <span>{formatINR(totals.gst)}</span>
              </div>
              <div className="summary-row summary-total">
                <span>Amount paid</span>
                <span>{formatINR(totals.total)}</span>
              </div>
            </div>
          </div>
        </div>

        <div className="checkout-final-actions">
          <Link
            to="/home"
            className="btn btn-accent"
            onClick={() => clearCart()}
          >
            Back to Home
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="container checkout-page">
      <span className="eyebrow">Step 2 of 2</span>
      <h1 className="checkout-title">Checkout</h1>

      <div className="checkout-layout">
        <form className="checkout-form" onSubmit={handlePlaceOrder}>
          <h3>Shipping details</h3>
          <div className="checkout-grid">
            <label className="field">
              <span>Full name</span>
              <input required value={address.fullName} onChange={handleChange('fullName')} />
            </label>
            <label className="field">
              <span>Phone number</span>
              <input
                required
                type="tel"
                pattern="[0-9]{10}"
                placeholder="10-digit number"
                value={address.phone}
                onChange={handleChange('phone')}
              />
            </label>
            <label className="field field-full">
              <span>Address</span>
              <input required value={address.line1} onChange={handleChange('line1')} />
            </label>
            <label className="field">
              <span>City</span>
              <input required value={address.city} onChange={handleChange('city')} />
            </label>
            <label className="field">
              <span>State</span>
              <input required value={address.state} onChange={handleChange('state')} />
            </label>
            <label className="field">
              <span>Pincode</span>
              <input
                required
                pattern="[0-9]{6}"
                placeholder="6-digit pincode"
                value={address.pincode}
                onChange={handleChange('pincode')}
              />
            </label>
          </div>

          <h3 style={{ marginTop: 28 }}>Payment method</h3>
          <div className="payment-options">
            {[
              { value: 'card', label: 'Credit / Debit Card' },
              { value: 'upi', label: 'UPI' },
              { value: 'cod', label: 'Cash on Delivery' },
            ].map((opt) => (
              <label
                key={opt.value}
                className={`payment-option ${address.payment === opt.value ? 'selected' : ''}`}
              >
                <input
                  type="radio"
                  name="payment"
                  value={opt.value}
                  checked={address.payment === opt.value}
                  onChange={handleChange('payment')}
                />
                {opt.label}
              </label>
            ))}
          </div>

          <button type="submit" className="btn btn-accent btn-block" style={{ marginTop: 28 }}>
            Place Order — {formatINR(totals.total)}
          </button>
        </form>

        <aside className="cart-summary checkout-summary">
          <h3>Order Summary</h3>
          <div className="receipt-items">
            {items.map((item) => (
              <div className="receipt-item" key={item.id}>
                <img src={item.thumbnail} alt={item.title} />
                <div className="receipt-item-info">
                  <span>{item.title}</span>
                  <span className="eyebrow">Qty {item.quantity}</span>
                </div>
                <div className="receipt-item-price">{formatINR(item.price * item.quantity)}</div>
              </div>
            ))}
          </div>
          <div className="summary-rows">
            <div className="summary-row">
              <span>Subtotal</span>
              <span>{formatINR(totals.subtotal)}</span>
            </div>
            {totals.discount > 0 && (
              <div className="summary-row summary-discount">
                <span>Coupon discount</span>
                <span>−{formatINR(totals.discount)}</span>
              </div>
            )}
            <div className="summary-row">
              <span>Delivery</span>
              <span>{totals.deliveryCharge === 0 ? 'FREE' : formatINR(totals.deliveryCharge)}</span>
            </div>
            <div className="summary-row">
              <span>GST (12%)</span>
              <span>{formatINR(totals.gst)}</span>
            </div>
            <div className="summary-row summary-total">
              <span>Total</span>
              <span>{formatINR(totals.total)}</span>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
