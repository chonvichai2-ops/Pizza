import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { login, isDemo } from '../services/authService.js';

export default function Login() {
  const navigate = useNavigate();
  const location = useLocation();
  const from = location.state?.from || '/';

  const [form, setForm] = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSubmitting(true);
    try {
      await login(form.email, form.password);
      navigate(from, { replace: true });
    } catch (err) {
      setError(err.message || 'Could not sign in. Please try again.');
      setSubmitting(false);
    }
  };

  return (
    <main className="page auth-page">
      <div className="container auth-card">
        <h1>Welcome back 👋</h1>
        <p className="auth-sub">Sign in to your account to continue.</p>

        <form className="form" onSubmit={handleSubmit}>
          <label className="form-field">
            <span>Email</span>
            <input
              name="email"
              type="email"
              value={form.email}
              onChange={handleChange}
              placeholder="you@example.com"
              required
            />
          </label>
          <label className="form-field">
            <span>Password</span>
            <input
              name="password"
              type="password"
              value={form.password}
              onChange={handleChange}
              placeholder="••••••••"
              required
            />
          </label>

          {error && <p className="alert alert-error">{error}</p>}

          <button type="submit" className="btn btn-primary btn-block" disabled={submitting}>
            {submitting ? 'Signing in…' : 'Sign in'}
          </button>
        </form>

        <div className="auth-links">
          <Link to="/forgot-password">Forgot your password?</Link>
          <span>
            No account? <Link to="/register">Create one</Link>
          </span>
        </div>

        {isDemo() && (
          <div className="demo-hint">
            <strong>Demo mode</strong>
            <p>
              Admin: <code>admin@demo.com</code> / <code>admin123</code>
              <br />
              User: <code>demo@demo.com</code> / <code>demo123</code>
            </p>
          </div>
        )}
      </div>
    </main>
  );
}
