import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div>
          <h3>🍕 Slice of Heaven</h3>
          <p>
            Wood-fired pizzeria serving hand-tossed sourdough pizza since 1998.
            Dine in, take away or get it delivered.
          </p>
        </div>
        <div>
          <h4>Quick links</h4>
          <ul>
            <li><Link to="/">Home</Link></li>
            <li><Link to="/services">Services</Link></li>
            <li><Link to="/about">About us</Link></li>
            <li><Link to="/contact">Contact</Link></li>
            <li><Link to="/login">Login</Link></li>
          </ul>
        </div>
        <div>
          <h4>Contact</h4>
          <ul>
            <li>📍 12 Pepperoni Street, Napoli</li>
            <li>📞 +1 (555) 123-4567</li>
            <li>✉️ hello@sliceofheaven.pizza</li>
          </ul>
        </div>
        <div>
          <h4>Opening hours</h4>
          <ul>
            <li>Mon – Thu: 11:00 – 22:00</li>
            <li>Fri – Sat: 11:00 – 23:30</li>
            <li>Sun: 12:00 – 21:00</li>
          </ul>
        </div>
      </div>
      <div className="footer-bottom">
        <div className="container">
          © {new Date().getFullYear()} Slice of Heaven Pizzeria. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
