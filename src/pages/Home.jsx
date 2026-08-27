import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { fetchProducts, fetchServices } from '../services/dbService.js';
import ItemCard from '../components/ItemCard.jsx';
import Spinner from '../components/Spinner.jsx';

export default function Home() {
  const [products, setProducts] = useState([]);
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let mounted = true;
    Promise.all([fetchProducts(), fetchServices()])
      .then(([productData, serviceData]) => {
        if (!mounted) return;
        setProducts(productData);
        setServices(serviceData);
      })
      .catch(() => {})
      .finally(() => mounted && setLoading(false));
    return () => {
      mounted = false;
    };
  }, []);

  return (
    <main>
      {/* Hero */}
      <section className="hero">
        <div className="container hero-inner">
          <span className="hero-kicker">Wood-fired · Since 1998</span>
          <h1>Hand-tossed pizza made with love, straight from our brick oven.</h1>
          <p>
            Fresh ingredients, 48-hour sourdough dough and a menu that changes with the
            seasons. Dine in, take away, or get it delivered to your door.
          </p>
          <div className="hero-actions">
            <Link to="/services" className="btn btn-primary btn-lg">
              Explore services
            </Link>
            <Link to="/contact" className="btn btn-outline btn-lg">
              Get in touch
            </Link>
          </div>
        </div>
      </section>

      {/* Feature highlights */}
      <section className="section features">
        <div className="container">
          <div className="feature-grid">
            <div className="feature">
              <span className="feature-icon">🔥</span>
              <h3>Wood-fired oven</h3>
              <p>Baked at 450 °C for the perfect leopard-spotted, charred crust.</p>
            </div>
            <div className="feature">
              <span className="feature-icon">🌾</span>
              <h3>Sourdough dough</h3>
              <p>Fermented for 48 hours for deep, slow-developed flavour.</p>
            </div>
            <div className="feature">
              <span className="feature-icon">🚚</span>
              <h3>Fast delivery</h3>
              <p>Hot and fresh in 30 minutes or less, city-wide.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Menu preview */}
      <section className="section section-tinted">
        <div className="container">
          <div className="section-head">
            <h2>Fresh from the menu</h2>
            <Link to="/services" className="link-more">
              View all →
            </Link>
          </div>
          {loading ? (
            <Spinner />
          ) : (
            <div className="card-grid">
              {products.slice(0, 3).map((product) => (
                <ItemCard key={product.id} item={product} type="product" />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Services preview */}
      <section className="section">
        <div className="container">
          <div className="section-head">
            <h2>Our services</h2>
            <Link to="/services" className="link-more">
              View all →
            </Link>
          </div>
          {loading ? (
            <Spinner />
          ) : (
            <div className="card-grid">
              {services.slice(0, 3).map((service) => (
                <ItemCard key={service.id} item={service} type="service" />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* CTA */}
      <section className="cta">
        <div className="container cta-inner">
          <h2>Hungry already?</h2>
          <p>Call us, order online or book a table — we can’t wait to feed you.</p>
          <Link to="/contact" className="btn btn-light btn-lg">
            Get in touch
          </Link>
        </div>
      </section>
    </main>
  );
}
