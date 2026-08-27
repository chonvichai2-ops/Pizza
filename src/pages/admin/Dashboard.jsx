import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { getStats, fetchServices, fetchProducts } from '../../services/dbService.js';
import Spinner from '../../components/Spinner.jsx';

export default function Dashboard() {
  const [stats, setStats] = useState(null);
  const [recentServices, setRecentServices] = useState([]);
  const [recentProducts, setRecentProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let mounted = true;
    Promise.all([getStats(), fetchServices(), fetchProducts()])
      .then(([statData, services, products]) => {
        if (!mounted) return;
        setStats(statData);
        setRecentServices(services.slice(0, 4));
        setRecentProducts(products.slice(0, 4));
      })
      .catch(() => {})
      .finally(() => mounted && setLoading(false));
    return () => {
      mounted = false;
    };
  }, []);

  if (loading) {
    return (
      <div className="admin-panel">
        <Spinner />
      </div>
    );
  }

  const statCards = [
    { label: 'Services', value: stats.services, emoji: '🛎️', to: '/admin/services' },
    { label: 'Products', value: stats.products, emoji: '📦', to: '/admin/products' },
    { label: 'In stock', value: stats.inStock, emoji: '✅', to: '/admin/products' },
    { label: 'Messages', value: stats.messages, emoji: '✉️', to: '/admin/messages' },
  ];

  return (
    <div className="admin-panel">
      <header className="admin-head">
        <div>
          <h1>Dashboard</h1>
          <p>Overview of your pizzeria’s content.</p>
        </div>
      </header>

      <div className="stat-cards">
        {statCards.map((card) => (
          <Link key={card.label} to={card.to} className="stat-card">
            <span className="stat-card-emoji">{card.emoji}</span>
            <strong>{card.value}</strong>
            <span>{card.label}</span>
          </Link>
        ))}
      </div>

      <div className="admin-columns">
        <div className="admin-card">
          <h2>Latest services</h2>
          <ul className="mini-list">
            {recentServices.length === 0 ? (
              <li className="empty-note">No services yet.</li>
            ) : (
              recentServices.map((s) => (
                <li key={s.id}>
                  <span className="mini-name">{s.name}</span>
                  <span className="mini-meta">{s.category}</span>
                </li>
              ))
            )}
          </ul>
          <Link to="/admin/services" className="link-more">
            Manage services →
          </Link>
        </div>

        <div className="admin-card">
          <h2>Latest products</h2>
          <ul className="mini-list">
            {recentProducts.length === 0 ? (
              <li className="empty-note">No products yet.</li>
            ) : (
              recentProducts.map((p) => (
                <li key={p.id}>
                  <span className="mini-name">{p.name}</span>
                  <span className="mini-meta">
                    ${Number(p.price).toFixed(2)} · {p.inStock ? 'in stock' : 'out of stock'}
                  </span>
                </li>
              ))
            )}
          </ul>
          <Link to="/admin/products" className="link-more">
            Manage products →
          </Link>
        </div>
      </div>
    </div>
  );
}
