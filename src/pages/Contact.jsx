import { useState } from 'react';
import { addMessage } from '../services/dbService.js';

const emptyForm = { name: '', email: '', subject: '', message: '' };

export default function Contact() {
  const [form, setForm] = useState({ ...emptyForm });
  const [status, setStatus] = useState(null); // { kind: 'success' | 'error', text }
  const [sending, setSending] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      return setStatus({ kind: 'error', text: 'Please fill in your name, email and message.' });
    }
    setSending(true);
    setStatus(null);
    try {
      await addMessage({
        name: form.name.trim(),
        email: form.email.trim(),
        subject: form.subject.trim() || 'General enquiry',
        message: form.message.trim(),
      });
      setForm({ ...emptyForm });
      setStatus({
        kind: 'success',
        text: 'Thanks for your message! We will get back to you within 24 hours.',
      });
    } catch (err) {
      setStatus({ kind: 'error', text: err.message || 'Could not send your message. Try again.' });
    } finally {
      setSending(false);
    }
  };

  return (
    <main className="page">
      <section className="page-hero">
        <div className="container">
          <span className="hero-kicker">Say hello</span>
          <h1>Contact us</h1>
          <p>Questions, bookings, catering enquiries — we’d love to hear from you.</p>
        </div>
      </section>

      <section className="section">
        <div className="container two-col">
          <div>
            <h2>Send a message</h2>
            <form className="form" onSubmit={handleSubmit}>
              <div className="form-row">
                <label className="form-field">
                  <span>Name *</span>
                  <input name="name" value={form.name} onChange={handleChange} placeholder="Your name" />
                </label>
                <label className="form-field">
                  <span>Email *</span>
                  <input name="email" type="email" value={form.email} onChange={handleChange} placeholder="you@example.com" />
                </label>
              </div>
              <label className="form-field">
                <span>Subject</span>
                <input name="subject" value={form.subject} onChange={handleChange} placeholder="Booking / Order / Feedback…" />
              </label>
              <label className="form-field">
                <span>Message *</span>
                <textarea name="message" rows="5" value={form.message} onChange={handleChange} placeholder="Tell us everything…" />
              </label>
              {status && (
                <p className={`alert ${status.kind === 'success' ? 'alert-success' : 'alert-error'}`}>
                  {status.text}
                </p>
              )}
              <button type="submit" className="btn btn-primary" disabled={sending}>
                {sending ? 'Sending…' : 'Send message'}
              </button>
            </form>
          </div>

          <aside className="contact-side">
            <h2>Visit us</h2>
            <ul className="contact-list">
              <li>📍 12 Pepperoni Street, Napoli</li>
              <li>📞 +1 (555) 123-4567</li>
              <li>✉️ hello@sliceofheaven.pizza</li>
            </ul>
            <h2>Opening hours</h2>
            <ul className="contact-list">
              <li>Mon – Thu: 11:00 – 22:00</li>
              <li>Fri – Sat: 11:00 – 23:30</li>
              <li>Sun: 12:00 – 21:00</li>
            </ul>
            <div className="contact-card">
              <strong>🍕 Fun fact</strong>
              <p>
                Messages sent through this form appear in the admin dashboard, so you can
                manage them from one place.
              </p>
            </div>
          </aside>
        </div>
      </section>
    </main>
  );
}
