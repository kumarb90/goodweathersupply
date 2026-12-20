import { coupons } from '../data/coupons.js';

export const money = (value) => `₹${Math.max(0, Math.round(value)).toLocaleString('en-IN')}`;

export function getTotals(items, couponCode = null) {
  const subtotal = items.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  const mrp = items.reduce((sum, item) => sum + item.product.mrp * item.quantity, 0);
  const coupon = coupons.find((entry) => entry.code === couponCode) ?? null;
  const couponDiscount = coupon && subtotal >= coupon.min
    ? Math.min(coupon.type === 'percent' ? subtotal * coupon.value / 100 : coupon.value, coupon.max ?? Infinity, subtotal)
    : 0;
  const delivery = subtotal === 0 || subtotal >= 999 ? 0 : 49;
  return { subtotal, mrp, productDiscount: mrp - subtotal, couponDiscount, delivery, total: subtotal - couponDiscount + delivery, amountToFreeDelivery: Math.max(0, 999 - subtotal) };
}

export function couponAvailability(items, coupon) {
  const subtotal = items.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  if (subtotal >= coupon.min) return { available: true, reason: '' };
  return { available: false, reason: `Add ${money(coupon.min - subtotal)} more to unlock` };
}
