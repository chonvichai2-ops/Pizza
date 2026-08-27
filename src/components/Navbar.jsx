import { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';
import { logout } from '../services/authService.js';

export default function Navbar() {
  const { user, isAdmin } = useAuth();
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);

  const handleLogout = async () => {
    try {
      await logout();
      navigate('/');
    } catch (error) {
      alert(error.message);
    }
  };

  const linkClass = ({ isActive }) => (isActive ? 'nav-link active' : 'nav-link');
  const close = () => setOpen(false);

  return (
    <header className="navbar">
      <div className="container navbar-inner">
        <Link to="/" className="brand" onClick={close}>
          <span className="brand-icon">🍕</span>
          <span className="brand-name">Slice of Heaven</span>
        </Link>

        <button
          className="nav-toggle"
          aria-label="Toggle navigation"
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? '✕' : '☰'}
        </button>

        <nav className={open ? 'nav-menu open' : 'nav-menu'}>
          <NavLink to="/" className={linkClass} onClick={close} end>
            Home
          </NavLink>
          <NavLink to="/services" className={linkClass} onClick={close}>
            Services
          </NavLink>
          <NavLink to="/about" className={linkClass} onClick={close}>
            About
          </NavLink>
          <NavLink to="/contact" className={linkClass} onClick={close}>
            Contact
          </NavLink>
          {isAdmin && (
            <NavLink to="/admin" className={linkClass} onClick={close}>
              Dashboard
            </NavLink>
          )}

          <div className="nav-auth">
            {user ? (
              <>
                <span className="nav-user">
                  👋 {String(user.name || user.email).split(' ')[0]}
                </span>
                <button className="btn btn-outline btn-sm" onClick={handleLogout}>
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link to="/login" className="btn btn-outline btn-sm" onClick={close}>
                  Login
                </Link>
                <Link to="/register" className="btn btn-primary btn-sm" onClick={close}>
                  Register
                </Link>
              </>
            )}
          </div>
        </nav>
      </div>
    </header>
  );
}
