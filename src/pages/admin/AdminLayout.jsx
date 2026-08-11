import { Link, NavLink, Outlet } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

export default function AdminLayout() {
  const { logout, user } = useAuth();

  return (
    <div className="admin-shell">
      <aside className="admin-sidebar">
        <Link to="/admin" className="admin-brand">
          <img src="/logo.jpg" alt="" />
          <span>ApnaBuy Admin</span>
        </Link>
        <nav>
          <NavLink to="/admin" end>
            Dashboard
          </NavLink>
          <NavLink to="/admin/products">Products</NavLink>
          <NavLink to="/admin/orders">Orders</NavLink>
          <NavLink to="/admin/content">Homepage Content</NavLink>
          <NavLink to="/admin/settings">UPI Settings</NavLink>
          <button type="button" className="admin-nav-logout" onClick={logout}>
            Logout
          </button>
        </nav>
        <div className="admin-user">
          <p>{user?.name}</p>
          <button type="button" className="link-btn" onClick={logout}>
            Logout
          </button>
          <Link to="/">View store</Link>
        </div>
      </aside>
      <div className="admin-main">
        <Outlet />
      </div>
    </div>
  );
}
