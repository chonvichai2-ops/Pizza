import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <main className="page">
      <div className="container not-found">
        <span className="not-found-emoji">🍕</span>
        <h1>404</h1>
        <p>Oops — that slice doesn’t exist. Let’s get you back to the menu.</p>
        <Link to="/" className="btn btn-primary">
          Back to home
        </Link>
      </div>
    </main>
  );
}
