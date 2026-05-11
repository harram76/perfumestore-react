import { Link } from 'react-router-dom';

export default function Hero() {
  return (
    <div className="hero">
      <div className="hero-content">
        <h1>Welcome to AromaHub</h1>
        <p>Discover premium fragrances crafted for every personality</p>
        <div className="hero-buttons">
          <Link to="/products" className="btn-primary">Shop Now</Link>
          <Link to="/about" className="btn-secondary">Learn More</Link>
        </div>
      </div>
    </div>
  );
}
