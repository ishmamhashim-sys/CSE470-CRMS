import { Outlet, Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';

export default function Layout() {
  const { user, logout } = useAuth();
  const nav = useNavigate();

  return (
    <div className="layout">
      <header>
        <strong>CRMS</strong>
        <nav>
          <Link to="/">Home</Link>
          <Link to="/devices">Devices</Link>
          <Link to="/repairs">Repairs</Link>
          {(user?.role === 'LEAD_TECHNICIAN' || user?.role === 'JUNIOR_TECHNICIAN') && (
            <Link to="/assignments">My assignments</Link>
          )}
          <Link to="/bills">Bills</Link>
          <Link to="/notifications">Notifications</Link>
          {(user?.role === 'ADMIN' ||
            user?.role === 'LEAD_TECHNICIAN' ||
            user?.role === 'JUNIOR_TECHNICIAN') && <Link to="/spare-parts">Spare parts</Link>}
          {user?.role === 'ADMIN' && (
            <>
              <Link to="/admin/users">Users</Link>
              <Link to="/admin/analytics">Analytics</Link>
            </>
          )}
        </nav>
        <span>
          {user?.name} ({user?.role}){' '}
          <button
            type="button"
            onClick={() => {
              logout();
              nav('/login');
            }}
          >
            Logout
          </button>
        </span>
      </header>
      <main>
        <Outlet />
      </main>
    </div>
  );
}
