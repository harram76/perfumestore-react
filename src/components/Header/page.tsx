import { NavLink, useNavigate } from 'react-router-dom';
import { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useCart } from '../../context/CartContext';

export default function Header() {
  const { user, logout } = useAuth();
  const { totalCount }   = useCart();
  const navigate         = useNavigate();
  const [search, setSearch] = useState('');

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (search.trim()) {
      navigate(`/products`);
      setSearch('');
    }
  };

  return (
    <header className="site-header">

      {/* ── Top bar: logo + search + user actions ── */}
      <div className="header-top">
        <div className="header-brand">
          <NavLink to="/" className="header-logo">AromaHub</NavLink>
          <span className="header-tagline">Premium Fragrances</span>
        </div>

        <form className="header-search" onSubmit={handleSearch}>
          <input
            type="text"
            placeholder="Search perfumes..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <button type="submit" aria-label="Search">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none"
              stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="11" cy="11" r="8" />
              <line x1="21" y1="21" x2="16.65" y2="16.65" />
            </svg>
          </button>
        </form>

        <div className="header-actions">
          {user ? (
            <>
              <span className="header-user">👤 {user.name}</span>
              <button className="header-btn header-btn-outline" onClick={logout}>Logout</button>
            </>
          ) : (
            <>
              <NavLink to="/login"  className="header-btn header-btn-outline">Login</NavLink>
              <NavLink to="/signup" className="header-btn header-btn-solid">Sign Up</NavLink>
            </>
          )}
          <NavLink to="/products" className="header-cart-btn" aria-label="Cart">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none"
              stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13l-1.4 7h12.8M10 21a1 1 0 100-2 1 1 0 000 2zm7 0a1 1 0 100-2 1 1 0 000 2z" />
            </svg>
            {totalCount > 0 && <span className="header-cart-badge">{totalCount}</span>}
          </NavLink>
        </div>
      </div>

      {/* ── Navigation bar ── */}
      <nav className="navbar">
        <ul className="nav-links">
          <li><NavLink to="/"          className={({ isActive }) => isActive ? 'active' : ''}>Home</NavLink></li>
          <li><NavLink to="/products"  className={({ isActive }) => isActive ? 'active' : ''}>Products</NavLink></li>
          <li><NavLink to="/dashboard" className={({ isActive }) => isActive ? 'active' : ''}>Dashboard</NavLink></li>
          <li><NavLink to="/about"     className={({ isActive }) => isActive ? 'active' : ''}>About</NavLink></li>
          <li><NavLink to="/contact"   className={({ isActive }) => isActive ? 'active' : ''}>Contact</NavLink></li>
          <li><NavLink to="/login"     className={({ isActive }) => isActive ? 'active' : ''}>Login</NavLink></li>
          <li><NavLink to="/signup"    className={({ isActive }) => isActive ? 'active' : ''}>Signup</NavLink></li>
        </ul>
      </nav>

    </header>
  );
}
