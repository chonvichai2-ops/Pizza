import { useEffect, useState } from 'react';
import { fetchProducts, fetchServices } from '../services/dbService.js';
import ItemCard from '../components/ItemCard.jsx';
import Spinner from '../components/Spinner.jsx';

export default function Services() {
  const [products, setProducts] = useState([]);
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('All');

  useEffect(() => {
    let mounted = true;
    Promise.all([fetchServices(), fetchProducts()])
      .then(([serviceData, productData]) => {
        if (!mounted) return;
        setServices(serviceData);
        setProducts(productData);
      })
      .catch(() => {})
      .finally(() => mounted && setLoading(false));
    return () => {
      mounted = false;
    };
  }, []);

  const categories = ['All', ...new Set(products.map((p) => p.category).filter(Boolean))];
  const visibleProducts =
    filter === 'All' ? products : products.filter((p) => p.category === filter);

  return (
    <main className="page">
      {/* Page header */}
      <section className="page-hero">
        <div className="container">
          <span className="hero-kicker">What we do</span>
          <h1>Services & Menu</h1>
          <p>From dine-in to catering — everything you need for the perfect pizza night.</p>
        </div>
      </section>

      {/* Services */}
      <section className="section">
        <div className="container">
          <div className="section-head">
            <h2>Our services</h2>
          </div>
          {loading ? (
            <Spinner />
          ) : services.length === 0 ? (
            <p className="empty-note">No services yet. Check back soon!</p>
          ) : (
            <div className="card-grid">
              {services.map((service) => (
                <ItemCard key={service.id} item={service} type="service" />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Products / menu */}
      <section className="section section-tinted">
        <div className="container">
          <div className="section-head">
            <h2>Menu</h2>
          </div>

          <div className="filter-bar">
            {categories.map((category) => (
              <button
                key={category}
                className={category === filter ? 'chip active' : 'chip'}
                onClick={() => setFilter(category)}
              >
                {category}
              </button>
            ))}
          </div>

          {loading ? (
            <Spinner />
          ) : visibleProducts.length === 0 ? (
            <p className="empty-note">No items in this category.</p>
          ) : (
            <div className="card-grid">
              {visibleProducts.map((product) => (
                <ItemCard key={product.id} item={product} type="product" />
              ))}
            </div>
          )}
        </div>
      </section>
    </main>
  );
}
