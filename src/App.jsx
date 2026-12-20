import { useEffect, useMemo, useState } from 'react';
import Header from './components/Header.jsx';
import Footer from './components/Footer.jsx';
import ListingScreen from './screens/ListingScreen.jsx';
import BagScreen from './screens/BagScreen.jsx';
import CouponsScreen from './screens/CouponsScreen.jsx';
import CheckoutScreen from './screens/CheckoutScreen.jsx';
import SuccessScreen from './screens/SuccessScreen.jsx';
import { products } from './data/products.js';
import { coupons } from './data/coupons.js';
import { getTotals } from './utils/pricing.js';

function readStorage(key, fallback) {
  try { const value = localStorage.getItem(key); return value ? JSON.parse(value) : fallback; }
  catch { return fallback; }
}

export default function App() {
  const [screen, setScreen] = useState('listing');
  const [bag, setBag] = useState(() => readStorage('goodweather-bag', []));
  const [couponCode, setCouponCode] = useState(() => readStorage('goodweather-coupon', null));
  const [loadingProducts, setLoadingProducts] = useState(true);
  const [wishlist, setWishlist] = useState(() => readStorage('goodweather-wishlist', []));
  const [order, setOrder] = useState(null);
  const [toast, setToast] = useState('');
  const totals = useMemo(() => getTotals(bag, couponCode), [bag, couponCode]);
  const coupon = coupons.find((item) => item.code === couponCode) ?? null;
  const itemCount = bag.reduce((sum, item) => sum + item.quantity, 0);

  useEffect(() => localStorage.setItem('goodweather-bag', JSON.stringify(bag)), [bag]);
  useEffect(() => localStorage.setItem('goodweather-coupon', JSON.stringify(couponCode)), [couponCode]);
  useEffect(() => localStorage.setItem('goodweather-wishlist', JSON.stringify(wishlist)), [wishlist]);
  useEffect(() => { const timer = window.setTimeout(() => setLoadingProducts(false), 500); return () => window.clearTimeout(timer); }, []);
  useEffect(() => { if (couponCode && !totals.couponDiscount) { setCouponCode(null); setToast('Your bag changed, so that offer was removed.'); } }, [couponCode, totals.couponDiscount]);
  useEffect(() => { window.scrollTo({ top: 0, behavior: 'smooth' }); }, [screen]);
  useEffect(() => { if (!toast) return undefined; const timer = window.setTimeout(() => setToast(''), 2600); return () => window.clearTimeout(timer); }, [toast]);

  function addItem(product, variant) {
    const key = `${product.id}::${variant}`;
    setBag((current) => {
      const found = current.find((item) => item.key === key);
      return found ? current.map((item) => item.key === key ? { ...item, quantity: item.quantity + 1 } : item) : [...current, { key, product, variant, quantity: 1 }];
    });
    setToast(`${product.name} is in the bag.`);
  }
  function updateQuantity(key, quantity) {
    setBag((current) => current.map((item) => item.key === key ? { ...item, quantity: Math.max(1, quantity) } : item));
  }
  function removeItem(key) {
    setBag((current) => current.filter((item) => item.key !== key));
  }
  function restoreItem(item) {
    setBag((current) => current.some((row) => row.key === item.key) ? current.map((row) => row.key === item.key ? item : row) : [...current, item]);
  }
  function updateVariant(key, variant) {
    setBag((current) => {
      const row = current.find((item) => item.key === key);
      if (!row) return current;
      const newKey = `${row.product.id}::${variant}`;
      const existing = current.find((item) => item.key === newKey);
      if (existing && newKey !== key) return current.filter((item) => item.key !== key).map((item) => item.key === newKey ? { ...item, quantity: item.quantity + row.quantity } : item);
      return current.map((item) => item.key === key ? { ...item, key: newKey, variant } : item);
    });
  }
  function toggleWishlist(id) {
    setWishlist((current) => current.includes(id) ? current.filter((item) => item !== id) : [...current, id]);
  }
  function goHome() { setScreen('listing'); }
  function goBag() { setScreen('bag'); }
  function applyCoupon(code) { setCouponCode(code); setScreen('bag'); setToast(`${code} is on your order.`); }
  function removeCoupon() { setCouponCode(null); setToast('Coupon removed. Your totals are up to date.'); }
  function completeOrder(payment) {
    setOrder({ ...payment, id: `GW-${Math.random().toString(36).slice(2, 8).toUpperCase()}`, totals, items: bag, date: new Date() });
    setScreen('success');
  }
  function continueShopping() { setBag([]); setCouponCode(null); setOrder(null); setScreen('listing'); }

  return <div className="app-shell" id="top">
    {screen !== 'success' && <Header count={itemCount} goHome={goHome} goBag={goBag} screen={screen}/>}
    {screen === 'listing' && <ListingScreen products={products} addItem={addItem} wishlist={wishlist} toggleWishlist={toggleWishlist} bagCount={itemCount} loading={loadingProducts}/>}
    {screen === 'bag' && <BagScreen items={bag} updateQuantity={updateQuantity} removeItem={removeItem} restoreItem={restoreItem} updateVariant={updateVariant} totals={totals} coupon={coupon} onCoupons={()=>setScreen('coupons')} onRemoveCoupon={removeCoupon} onCheckout={()=>setScreen('checkout')} onContinue={goHome}/>}
    {screen === 'coupons' && <CouponsScreen items={bag} currentCode={couponCode} onApply={applyCoupon} onBack={goBag}/>}
    {screen === 'checkout' && <CheckoutScreen items={bag} totals={totals} coupon={coupon} onBack={goBag} onPaid={completeOrder}/>}
    {screen === 'success' && order && <SuccessScreen order={order} onContinue={continueShopping}/>}
    <Footer/>
    {toast&&<div className="app-toast" role="status"><span>✳</span>{toast}<button aria-label="Dismiss notification" onClick={()=>setToast('')}>×</button></div>}
  </div>;
}
