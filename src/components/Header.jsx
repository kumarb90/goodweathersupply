import Icon from './Icon.jsx';

export default function Header({ count, goHome, goBag, screen }) {
  return <header className="site-header">
    <button className="wordmark" onClick={goHome} aria-label="Goodweather Supply home"><span className="brand-mark">g<span>•</span></span><span>goodweather<span className="wordmark-sub">SUPPLY CO.</span></span></button>
    <nav className="header-links" aria-label="Main navigation"><button onClick={goHome} className={screen === 'listing' ? 'active' : ''}>The goods</button><span>·</span><a href="#our-way" onClick={(e) => e.preventDefault()}>Our way out</a></nav>
    <div className="header-actions"><span className="header-note">MADE FOR OUT THERE <b>↗</b></span><button className={`bag-button ${screen === 'bag' ? 'bag-button-active' : ''}`} onClick={goBag} aria-label={`Shopping bag, ${count} items`}><Icon name="bag" size={20} /><span className="bag-label">Bag</span><span className="bag-count">{count}</span></button></div>
  </header>;
}
