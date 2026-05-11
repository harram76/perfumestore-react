import { Link } from 'react-router-dom';

export default function AboutPreview() {
  return (
    <div className="about-preview">
      <h2>About AromaHub</h2>
      <p>
        We bring you a premium collection of perfumes sourced from the finest fragrance makers.
        Our goal is to provide long-lasting, high-quality perfumes that reflect your personality and style.
      </p>
      <Link to="/about" className="learn-more-btn">Learn More</Link>
    </div>
  );
}
