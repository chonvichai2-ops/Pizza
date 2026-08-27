import { Link } from 'react-router-dom';

export default function About() {
  return (
    <main className="page">
      {/* Page header */}
      <section className="page-hero">
        <div className="container">
          <span className="hero-kicker">Our story</span>
          <h1>About Slice of Heaven</h1>
          <p>A family-run pizzeria obsessed with the perfect slice.</p>
        </div>
      </section>

      {/* Story */}
      <section className="section">
        <div className="container two-col">
          <div className="two-col-media">
            <span className="about-emoji">🍕</span>
          </div>
          <div>
            <h2>Since 1998</h2>
            <p>
              Slice of Heaven started as a single wood-fired oven in a tiny corner of the
              city. Our founder, Nonna Giulia, believed that great pizza starts long before
              it hits the oven — with the dough, the flour and the patience to let time do
              its work.
            </p>
            <p>
              Today we still follow her recipe: 48-hour fermented sourdough, San Marzano
              tomatoes, fresh mozzarella and toppings sourced from local farms. We bake
              every pizza at 450 °C and serve it the moment it leaves the flames.
            </p>
            <Link to="/services" className="btn btn-primary">
              See what we offer
            </Link>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="section section-tinted">
        <div className="container">
          <div className="section-head">
            <h2>What we stand for</h2>
          </div>
          <div className="feature-grid">
            <div className="feature">
              <span className="feature-icon">🌿</span>
              <h3>Fresh ingredients</h3>
              <p>Local produce, seasonal menus and zero shortcuts.</p>
            </div>
            <div className="feature">
              <span className="feature-icon">❤️</span>
              <h3>Made with love</h3>
              <p>Every pizza is hand-stretched and hand-topped by our team.</p>
            </div>
            <div className="feature">
              <span className="feature-icon">🤝</span>
              <h3>Community first</h3>
              <p>We feed our neighbours, sponsor local teams and host charity nights.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="section">
        <div className="container stat-strip">
          <div className="stat">
            <strong>25+</strong>
            <span>Years of baking</span>
          </div>
          <div className="stat">
            <strong>120k</strong>
            <span>Pizzas a year</span>
          </div>
          <div className="stat">
            <strong>12</strong>
            <span>Local suppliers</span>
          </div>
          <div className="stat">
            <strong>4.9★</strong>
            <span>Average rating</span>
          </div>
        </div>
      </section>
    </main>
  );
}
