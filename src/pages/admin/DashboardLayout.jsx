import { NavLink, Outlet, Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext.jsx';
import { logout } from '../../services/authService.js';
import ProtectedRoute from '../../components/ProtectedRoute.jsx';

export default function DashboardLayout() {
  const { user } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    try {
      await logout();
      navigate('/');
    } catch (err) {
      alert(err.message);
    }
  };

  const linkClass = ({ isActive }) => (isActive ? 'admin-link active' : 'admin-link');

  return (
    <ProtectedRoute>
      <div className="admin">
        <aside className="admin-sidebar">
          <div className="admin-brand">
            🍕 <span>Admin Panel</span>
          </div>

          <div className="admin-user">
            <span>Signed in as</span>
            <strong>{user?.email}</strong>
          </div>

          <nav className="admin-nav">
            <NavLink to="/admin" end className={linkClass}>
              📊 Dashboard
            </NavLink>
            <NavLink to="/admin/services" className={linkClass}>
              🛎️ Services
            </NavLink>
            <NavLink to="/admin/products" className={linkClass}>
              📦 Products
            </NavLink>
            <NavLink to="/admin/messages" className={linkClass}>
              ✉️ Messages
            </NavLink>
          </nav>

          <div className="admin-side-actions">
            <Link to="/" className="btn btn-ghost btn-sm">
              ← View site
            </Link>
            <button className="btn btn-outline btn-sm" onClick={handleLogout}>
              Logout
            </button>
          </div>
        </aside>

        <main className="admin-main">
          <Outlet />
        </main>
      </div>
    </ProtectedRoute>
  );
}
