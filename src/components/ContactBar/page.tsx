import { Link } from 'react-router-dom';

export default function ContactBar() {
  return (
    <div className="contact-bar">
      <h2>Get in Touch</h2>
      <p>Have questions? We'd love to hear from you.</p>
      <Link to="/contact" className="btn-primary">Contact Us</Link>
    </div>
  );
}
