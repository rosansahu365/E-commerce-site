import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { formatINR } from '../utils/currency';
import { COUPONS } from '../data/coupons';
import '../styles/Cart.css';

export default function Cart() {
  const {
    items,
    increaseQty,
    decreaseQty,
    removeFromCart,
    couponInput,
    setCouponInput,
    appliedCoupon,
    couponMessage,
    applyCoupon,
    removeCoupon,
    totals,
    COUPON_TIERS,
    eligibleTierCoupon,
    applyTierCoupon,
  } = useCart();
  const navigate = useNavigate();

  if (items.length === 0) {
    return (
      <div className="container cart-page">
        <div className="empty-state">
          <h3>Your cart is empty</h3>
          <p>Add something from Men, Women or Kids to see it here.</p>
          <Link to="/home" className="btn btn-accent" style={{ marginTop: 18 }}>
            Continue Shopping
          </Link>
        </div>
      </div>
    );
  }

  const progressPct = Math.min((totals.afterDiscount / 2000) * 100, 100);

  return (
    <div className="container cart-page">
      <span className="eyebrow">Your bag</span>
      <h1 className="cart-title">Cart ({totals.totalItems} items)</h1>

      <div className="cart-layout">
        <div className="cart-items">
          {!totals.freeDeliveryEligible && (
            <div className="delivery-progress">
              <p>
                Add <strong>{formatINR(totals.amountToFreeDelivery)}</strong> more to unlock{' '}
                <strong>free delivery</strong>.
              </p>
              <div className="progress-track">
                <div className="progress-fill" style={{ width: `${progressPct}%` }} />
              </div>
            </div>
          )}
          {totals.freeDeliveryEligible && (
            <div className="delivery-progress delivery-progress-success">
              <p>🎉 You've unlocked <strong>free delivery</strong> on this order.</p>
            </div>
          )}

          {items.map((item) => (
            <div className="cart-item" key={item.id}>
              <img src={item.thumbnail} alt={item.title} />
              <div className="cart-item-info">
                <span className="eyebrow">{item.storeCategory}</span>
                <h4>{item.title}</h4>
                <span className="cart-item-price">{formatINR(item.price)}</span>
              </div>
              <div className="cart-item-actions">
                <div className="qty-stepper">
                  <button onClick={() => decreaseQty(item.id)} aria-label="Decrease quantity">
                    −
                  </button>
                  <span>{item.quantity}</span>
                  <button onClick={() => increaseQty(item.id)} aria-label="Increase quantity">
                    +
                  </button>
                </div>
                <button className="cart-item-remove" onClick={() => removeFromCart(item.id)}>
                  Remove
                </button>
              </div>
              <div className="cart-item-total">{formatINR(item.price * item.quantity)}</div>
            </div>
          ))}
        </div>

        <aside className="cart-summary">
          <h3>Order Summary</h3>

          <div className="tier-coupons">
            <h4>Spend more, save more</h4>
            <div className="tier-coupon-grid">
              {COUPON_TIERS.map((tier) => {
                const isApplied = appliedCoupon?.code === tier.code;
                const isUnlocked = totals.subtotal >= tier.minOrder;
                return (
                  <div
                    key={tier.code}
                    className={`tier-coupon-card ${isApplied ? 'applied' : ''} ${
                      isUnlocked ? 'unlocked' : 'locked'
                    }`}
                  >
                    <span className="tier-coupon-percent">{tier.value}% OFF</span>
                    <span className="tier-coupon-label">
                      On orders above {formatINR(tier.minOrder)}
                    </span>
                    {isApplied ? (
                      <span className="tier-coupon-status">Applied ✓</span>
                    ) : isUnlocked ? (
                      <button className="tier-coupon-apply" onClick={() => applyTierCoupon(tier)}>
                        Apply
                      </button>
                    ) : (
                      <span className="tier-coupon-status locked-msg">
                        Add {formatINR(tier.minOrder - totals.subtotal)} more
                      </span>
                    )}
                  </div>
                );
              })}
            </div>
            {eligibleTierCoupon && appliedCoupon?.code !== eligibleTierCoupon.code && (
              <p className="tier-coupon-hint">
                You qualify for <strong>{eligibleTierCoupon.value}% off</strong> — apply it above.
              </p>
            )}
          </div>

          <div className="coupon-box">
            <div className="coupon-input-row">
              <input
                type="text"
                placeholder="Enter coupon code"
                value={couponInput}
                onChange={(e) => setCouponInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && applyCoupon(totals.subtotal)}
              />
              {appliedCoupon ? (
                <button className="btn btn-outline" onClick={removeCoupon}>
                  Remove
                </button>
              ) : (
                <button className="btn" onClick={() => applyCoupon(totals.subtotal)}>
                  Apply
                </button>
              )}
            </div>
            {couponMessage && (
              <p className={`coupon-message ${appliedCoupon ? 'success' : 'error'}`}>
                {couponMessage}
              </p>
            )}
            <div className="coupon-suggestions">
              {Object.values(COUPONS)
                .filter((c) => !c.code.startsWith('TIER'))
                .map((c) => (
                <button
                  key={c.code}
                  className="coupon-chip"
                  onClick={() => setCouponInput(c.code)}
                  title={c.description}
                >
                  {c.code}
                </button>
              ))}
            </div>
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

          <button className="btn btn-accent btn-block" onClick={() => navigate('/checkout')}>
            Proceed to Checkout →
          </button>
          <Link to="/home" className="cart-continue-link">
            ← Continue shopping
          </Link>
        </aside>
      </div>
    </div>
  );
}
