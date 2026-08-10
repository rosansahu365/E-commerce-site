// Dummy coupon codes for the store
export const COUPONS = {
  WELCOME10: {
    code: 'WELCOME10',
    description: '10% off your first order',
    type: 'percent',
    value: 10,
    minOrder: 0,
  },
  FLAT200: {
    code: 'FLAT200',
    description: 'Flat ₹200 off on orders above ₹1500',
    type: 'flat',
    value: 200,
    minOrder: 1500,
  },
  FASHION50: {
    code: 'FASHION50',
    description: 'Flat ₹50 off on any order',
    type: 'flat',
    value: 50,
    minOrder: 0,
  },
  SUPERSAVE20: {
    code: 'SUPERSAVE20',
    description: '20% off on orders above ₹3000',
    type: 'percent',
    value: 20,
    minOrder: 3000,
  },
};

// Also register the tier coupons under COUPONS so they still work if a
// user types the code manually into the coupon box.
export const TIER_COUPONS_BY_CODE = {
  TIER10: { code: 'TIER10', description: '10% off — unlocked on orders above ₹5,000', type: 'percent', value: 10, minOrder: 5000 },
  TIER20: { code: 'TIER20', description: '20% off — unlocked on orders above ₹7,000', type: 'percent', value: 20, minOrder: 7000 },
  TIER30: { code: 'TIER30', description: '30% off — unlocked on orders above ₹10,000', type: 'percent', value: 30, minOrder: 10000 },
};
Object.assign(COUPONS, TIER_COUPONS_BY_CODE);

export function validateCoupon(code, subtotal) {
  const coupon = COUPONS[code?.trim().toUpperCase()];
  if (!coupon) {
    return { valid: false, message: 'Invalid coupon code.' };
  }
  if (subtotal < coupon.minOrder) {
    return {
      valid: false,
      message: `This coupon needs a minimum order of ₹${coupon.minOrder}.`,
    };
  }
  return { valid: true, coupon };
}

// Automatic spend-based coupon tiers — no code needed, these unlock the
// moment the cart subtotal crosses the threshold.
export const COUPON_TIERS = [
  {
    code: 'TIER10',
    description: '10% off — unlocked on orders above ₹5,000',
    type: 'percent',
    value: 10,
    minOrder: 5000,
  },
  {
    code: 'TIER20',
    description: '20% off — unlocked on orders above ₹7,000',
    type: 'percent',
    value: 20,
    minOrder: 7000,
  },
  {
    code: 'TIER30',
    description: '30% off — unlocked on orders above ₹10,000',
    type: 'percent',
    value: 30,
    minOrder: 10000,
  },
];

// Highest tier the given subtotal currently qualifies for (or null).
export function getEligibleTierCoupon(subtotal) {
  return (
    COUPON_TIERS.slice()
      .reverse()
      .find((tier) => subtotal >= tier.minOrder) || null
  );
}
