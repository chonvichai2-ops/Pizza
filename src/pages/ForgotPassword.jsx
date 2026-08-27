import { useState } from 'react';
import { Link } from 'react-router-dom';
import { resetPassword, isDemo } from '../services/authService.js';

export default function ForgotPassword() {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState(null); // { kind, text }
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus(null);
    setSubmitting(true);
    try {
      await resetPassword(email);
      setStatus({
        kind: 'success',
        text: isDemo()
          ? 'In demo mode a reset link would be sent. Just head back and sign in with your demo password.'
          : 'If that email exists, a password reset link is on its way.',
      });
    } catch (err) {
      setStatus({ kind: 'error', text: err.message || 'Something went wrong. Try again.' });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <main className="page auth-page">
      <div className="container auth-card">
        <h1>Forgot your password? 🔑</h1>
        <p className="auth-sub">
          Enter your account email and we’ll send you a link to reset your password.
        </p>

        <form className="form" onSubmit={handleSubmit}>
          <label className="form-field">
            <span>Email</span>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              required
            />
          </label>

          {status && (
            <p className={`alert ${status.kind === 'success' ? 'alert-success' : 'alert-error'}`}>
              {status.text}
            </p>
          )}

          <button type="submit" className="btn btn-primary btn-block" disabled={submitting}>
            {submitting ? 'Sending link…' : 'Send reset link'}
          </button>
        </form>

        <div className="auth-links">
          <Link to="/login">← Back to sign in</Link>
        </div>
      </div>
    </main>
  );
}
