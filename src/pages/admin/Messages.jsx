import { useEffect, useState } from 'react';
import { fetchMessages, deleteMessage } from '../../services/dbService.js';
import Spinner from '../../components/Spinner.jsx';

function formatDate(value) {
  if (!value) return '—';
  const date = new Date(value?.seconds ? value.seconds * 1000 : value);
  if (Number.isNaN(date.getTime())) return '—';
  return date.toLocaleString();
}

export default function Messages() {
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [notice, setNotice] = useState(null);

  const reload = async () => {
    setLoading(true);
    try {
      setMessages(await fetchMessages());
    } catch (err) {
      setNotice({ kind: 'error', text: err.message });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    reload();
  }, []);

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this message?')) return;
    try {
      await deleteMessage(id);
      setNotice({ kind: 'success', text: 'Message deleted.' });
      await reload();
    } catch (err) {
      setNotice({ kind: 'error', text: err.message });
    }
  };

  return (
    <div className="admin-panel">
      <header className="admin-head">
        <div>
          <h1>Messages</h1>
          <p>Contact form submissions from the website.</p>
        </div>
      </header>

      {notice && (
        <p
          className={`alert ${notice.kind === 'success' ? 'alert-success' : 'alert-error'}`}
          onClick={() => setNotice(null)}
        >
          {notice.text}
        </p>
      )}

      {loading ? (
        <Spinner />
      ) : messages.length === 0 ? (
        <p className="empty-note">No messages yet. They will appear here when visitors use the contact form.</p>
      ) : (
        <div className="message-list">
          {messages.map((m) => (
            <article key={m.id} className="message-card">
              <header className="message-head">
                <div>
                  <strong>{m.subject}</strong>
                  <span className="message-meta">
                    {m.name} · {m.email} · {formatDate(m.createdAt)}
                  </span>
                </div>
                <button className="btn btn-danger btn-xs" onClick={() => handleDelete(m.id)}>
                  Delete
                </button>
              </header>
              <p className="message-body">{m.message}</p>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
