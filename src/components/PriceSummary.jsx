import { money } from '../utils/pricing.js';

export default function PriceSummary({ totals, coupon, onCoupons, onRemoveCoupon, compact = false }) {
  return <section className={`summary-card ${compact ? 'summary-compact' : ''}`} aria-label="Price details">
    <div className="summary-heading"><h2>The numbers</h2><span className="tiny-stamp">NICE & EASY</span></div>
    <div className="summary-lines"><div><span>Subtotal <small>(incl. product savings)</small></span><strong>{money(totals.subtotal)}</strong></div>
      <div><span>MRP</span><span className="muted-strike">{money(totals.mrp)}</span></div>
      <div><span>You saved</span><span className="green-text">− {money(totals.productDiscount)}</span></div>
      {coupon && <div className="coupon-summary-row"><span>Coupon · {coupon.code}<button onClick={onRemoveCoupon}>Remove</button></span><span className="green-text">− {money(totals.couponDiscount)}</span></div>}
      {!coupon && <button className="coupon-link" onClick={onCoupons}><span>＋ Add a coupon</span><span>See offers ↗</span></button>}
      <div><span>Delivery</span><span>{totals.delivery === 0 ? <span className="green-text">On us</span> : money(totals.delivery)}</span></div>
    </div>
    {totals.amountToFreeDelivery > 0 && <div className="delivery-nudge"><span className="delivery-dot">✳</span><span>Add <b>{money(totals.amountToFreeDelivery)}</b> more for free delivery</span></div>}
    {totals.amountToFreeDelivery === 0 && totals.subtotal > 0 && <div className="delivery-nudge"><span className="delivery-dot">✳</span><span>You're in the free delivery zone.</span></div>}
    <div className="total-line"><span>Amount payable</span><strong>{money(totals.total)}</strong></div>
    {totals.productDiscount + totals.couponDiscount > 0 && <div className="saving-note">A little goes a long way. You're saving <b>{money(totals.productDiscount + totals.couponDiscount)}</b>.</div>}
  </section>;
}
