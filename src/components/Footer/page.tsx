import { NavLink } from 'react-router-dom';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer">

      {/* ── Main footer grid ── */}
      <div className="footer-grid">

        {/* Brand column */}
        <div className="footer-col">
          <h3 className="footer-brand">AromaHub</h3>
          <p className="footer-about-text">
            Premium fragrances crafted for every personality. Discover Arabic, Western,
            and Floral collections that leave a lasting impression.
          </p>
          <div className="footer-socials">
            <a href="#" aria-label="Facebook"  className="footer-social-icon">
              <svg viewBox="0 0 24 24" fill="currentColor" width="18" height="18">
                <path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z"/>
              </svg>
            </a>
            <a href="#" aria-label="Instagram" className="footer-social-icon">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="18" height="18">
                <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
                <circle cx="12" cy="12" r="4"/>
                <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/>
              </svg>
            </a>
            <a href="#" aria-label="Twitter / X" className="footer-social-icon">
              <svg viewBox="0 0 24 24" fill="currentColor" width="18" height="18">
                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
              </svg>
            </a>
            <a href="#" aria-label="WhatsApp"  className="footer-social-icon">
              <svg viewBox="0 0 24 24" fill="currentColor" width="18" height="18">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/>
                <path d="M12 0C5.373 0 0 5.373 0 12c0 2.127.558 4.126 1.533 5.858L.057 23.25l5.565-1.457A11.945 11.945 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 21.818a9.818 9.818 0 01-5.006-1.371l-.36-.214-3.3.865.88-3.213-.234-.37A9.818 9.818 0 1112 21.818z"/>
              </svg>
            </a>
          </div>
        </div>

        {/* Quick links */}
        <div className="footer-col">
          <h4 className="footer-heading">Quick Links</h4>
          <ul className="footer-links">
            <li><NavLink to="/">Home</NavLink></li>
            <li><NavLink to="/products">Products</NavLink></li>
            <li><NavLink to="/about">About Us</NavLink></li>
            <li><NavLink to="/contact">Contact</NavLink></li>
            <li><NavLink to="/dashboard">Dashboard</NavLink></li>
          </ul>
        </div>

        {/* Categories */}
        <div className="footer-col">
          <h4 className="footer-heading">Categories</h4>
          <ul className="footer-links">
            <li><NavLink to="/products">Arabic Perfumes</NavLink></li>
            <li><NavLink to="/products">Western Fragrances</NavLink></li>
            <li><NavLink to="/products">Floral Collection</NavLink></li>
            <li><NavLink to="/products">Gift Sets</NavLink></li>
            <li><NavLink to="/products">New Arrivals</NavLink></li>
          </ul>
        </div>

        {/* Contact info */}
        <div className="footer-col">
          <h4 className="footer-heading">Contact Us</h4>
          <ul className="footer-contact-list">
            <li>
              <span className="footer-contact-icon">📍</span>
              AromaHub, Lahore, Pakistan
            </li>
            <li>
              <span className="footer-contact-icon">📞</span>
              +92 300 1234567
            </li>
            <li>
              <span className="footer-contact-icon">📧</span>
              support@aromahub.com
            </li>
            <li>
              <span className="footer-contact-icon">🕐</span>
              Mon – Sat: 9am – 6pm
            </li>
          </ul>
        </div>

      </div>

      {/* ── Newsletter strip ── */}
      <div className="footer-newsletter">
        <p className="footer-newsletter-text">
          🌸 Subscribe for exclusive deals &amp; new arrivals
        </p>
        <form
          className="footer-newsletter-form"
          onSubmit={(e) => e.preventDefault()}
        >
          <input type="email" placeholder="Enter your email address" />
          <button type="submit">Subscribe</button>
        </form>
      </div>

      {/* ── Bottom bar ── */}
      <div className="footer-bottom">
        <p>© {year} AromaHub. All rights reserved.</p>
        <div className="footer-bottom-links">
          <a href="#">Privacy Policy</a>
          <a href="#">Terms of Service</a>
          <a href="#">Refund Policy</a>
        </div>
      </div>

    </footer>
  );
}
