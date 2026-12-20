export default function Footer() {
  return <footer className="site-footer"><span className="footer-credit">Made with <span aria-label="love">❤️</span> by Kumar</span><span>GOOD THINGS TAKE THE LONG WAY.</span><a href="#top" onClick={(e) => {e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' });}}>Back to top ↑</a></footer>;
}
