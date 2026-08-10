import { createContext, useContext, useState, useMemo, useEffect } from 'react';
import { validateCoupon, COUPON_TIERS, getEligibleTierCoupon } from '../data/coupons';

const CartContext = createContext(null);

const FREE_DELIVERY_THRESHOLD = 2000;
const DELIVERY_CHARGE = 99;
const GST_RATE = 0.12; // 12% GST on every purchase

export function CartProvider({ children }) {
  const [items, setItems] = useState(() => {
    const stored = localStorage.getItem('threadline_cart');
    return stored ? JSON.parse(stored) : [];
  });
  const [couponInput, setCouponInput] = useState('');
  const [appliedCoupon, setAppliedCoupon] = useState(null);
  const [couponMessage, setCouponMessage] = useState('');

  useEffect(() => {
    localStorage.setItem('threadline_cart', JSON.stringify(items));
  }, [items]);

  const addToCart = (product) => {
    setItems((prev) => {
      const existing = prev.find((item) => item.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prev, { ...product, quantity: 1 }];
    });
  };

  const increaseQty = (id) => {
    setItems((prev) =>
      prev.map((item) => (item.id === id ? { ...item, quantity: item.quantity + 1 } : item))
    );
  };

  const decreaseQty = (id) => {
    setItems((prev) =>
      prev
        .map((item) => (item.id === id ? { ...item, quantity: item.quantity - 1 } : item))
        .filter((item) => item.quantity > 0)
    );
  };

  const removeFromCart = (id) => {
    setItems((prev) => prev.filter((item) => item.id !== id));
  };

  const clearCart = () => {
    setItems([]);
    setAppliedCoupon(null);
    setCouponInput('');
    setCouponMessage('');
  };

  const applyCoupon = (subtotal) => {
    const result = validateCoupon(couponInput, subtotal);
    if (result.valid) {
      setAppliedCoupon(result.coupon);
      setCouponMessage(`"${result.coupon.code}" applied — ${result.coupon.description}`);
    } else {
      setAppliedCoupon(null);
      setCouponMessage(result.message);
    }
  };

  const removeCoupon = () => {
    setAppliedCoupon(null);
    setCouponInput('');
    setCouponMessage('');
  };

  // Cart subtotal on its own, so tier-eligibility can be computed
  // independently of whatever coupon happens to be applied right now.
  const subtotal = useMemo(
    () => items.reduce((sum, item) => sum + item.price * item.quantity, 0),
    [items]
  );

  // Highest automatic spend-based tier the current subtotal qualifies for.
  const eligibleTierCoupon = useMemo(() => getEligibleTierCoupon(subtotal), [subtotal]);

  // Applies a specific tier coupon directly — no code typing required.
  const applyTierCoupon = (tier) => {
    setAppliedCoupon(tier);
    setCouponInput(tier.code);
    setCouponMessage(`"${tier.code}" applied — ${tier.description}`);
  };

  // Applies the best (highest %) tier the cart currently qualifies for.
  const applyBestTierCoupon = () => {
    if (eligibleTierCoupon) {
      applyTierCoupon(eligibleTierCoupon);
      return true;
    }
    return false;
  };

  const totals = useMemo(() => {
    const totalItems = items.reduce((sum, item) => sum + item.quantity, 0);

    let discount = 0;
    if (appliedCoupon) {
      discount =
        appliedCoupon.type === 'percent'
          ? (subtotal * appliedCoupon.value) / 100
          : appliedCoupon.value;
      discount = Math.min(discount, subtotal);
    }

    const afterDiscount = subtotal - discount;
    const deliveryCharge = afterDiscount >= FREE_DELIVERY_THRESHOLD || afterDiscount === 0
      ? 0
      : DELIVERY_CHARGE;
    const gst = afterDiscount > 0 ? Math.round(afterDiscount * GST_RATE) : 0;
    const total = afterDiscount + deliveryCharge + gst;

    return {
      subtotal,
      totalItems,
      discount,
      afterDiscount,
      deliveryCharge,
      gst,
      total,
      freeDeliveryEligible: afterDiscount >= FREE_DELIVERY_THRESHOLD,
      amountToFreeDelivery: Math.max(FREE_DELIVERY_THRESHOLD - afterDiscount, 0),
    };
  }, [items, subtotal, appliedCoupon]);

  return (
    <CartContext.Provider
      value={{
        items,
        addToCart,
        increaseQty,
        decreaseQty,
        removeFromCart,
        clearCart,
        couponInput,
        setCouponInput,
        appliedCoupon,
        couponMessage,
        applyCoupon,
        removeCoupon,
        totals,
        FREE_DELIVERY_THRESHOLD,
        GST_RATE,
        COUPON_TIERS,
        eligibleTierCoupon,
        applyTierCoupon,
        applyBestTierCoupon,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used within CartProvider');
  return ctx;
}
