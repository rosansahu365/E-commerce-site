// DummyJSON returns prices in USD. This storefront displays INR, so we
// convert with a fixed illustrative rate — this is a demo, not live FX.
export const USD_TO_INR = 83;

export function toINR(usdPrice) {
  return Math.round(usdPrice * USD_TO_INR);
}

export function formatINR(amount) {
  return `₹${Math.round(amount).toLocaleString('en-IN')}`;
}
