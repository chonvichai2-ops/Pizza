import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { register, getAdminEmails, isDemo } from '../services/authService.js';

export default function Register() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: '', email: '', password: '', confirm: '' });
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    if (form.password.length < 6) {
      return setError('Password must be at least 6 characters.');
    }
    if (form.password !== form.confirm) {
      return setError('Passwords do not match.');
    }
    setSubmitting(true);
    try {
      await register(form.name, form.email, form.password);
      navigate('/');
    } catch (err) {
      setError(err.message || 'Could not create your account.');
      setSubmitting(false);
    }
  };

  return (
    <main className="page auth-page">
      <div className="container auth-card">
        <h1>Create an account 🍕</h1>
        <p className="auth-sub">Join us — it only takes a minute.</p>

        <form className="form" onSubmit={handleSubmit}>
          <label className="form-field">
            <span>Full name</span>
            <input
              name="name"
              value={form.name}
              onChange={handleChange}
              placeholder="Jane Doe"
              required
            />
          </label>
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
              placeholder="At least 6 characters"
              required
            />
          </label>
          <label className="form-field">
            <span>Confirm password</span>
            <input
              name="confirm"
              type="password"
              value={form.confirm}
              onChange={handleChange}
              placeholder="Repeat your password"
              required
            />
          </label>

          {error && <p className="alert alert-error">{error}</p>}

          <button type="submit" className="btn btn-primary btn-block" disabled={submitting}>
            {submitting ? 'Creating account…' : 'Register'}
          </button>
        </form>

        <div className="auth-links">
          <span>
            Already have an account? <Link to="/login">Sign in</Link>
          </span>
        </div>

        {isDemo() && (
          <div className="demo-hint">
            <strong>Heads up</strong>
            <p>
              Registering with an admin email ({getAdminEmails().join(', ')}) gives you
              access to the admin dashboard. In a real setup you control this with your
              Firebase configuration.
            </p>
          </div>
        )}
      </div>
    </main>
  );
}
