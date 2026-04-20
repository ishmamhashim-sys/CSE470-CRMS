import { useAuth } from '../context/AuthContext.jsx';
import { Link } from 'react-router-dom';

export default function Home() {
  const { user } = useAuth();
  return (
    <div>
      <h1>Dashboard</h1>
      <div className="card">
        <p>
          Welcome, <strong>{user?.name}</strong>. Role: <code>{user?.role}</code>
        </p>
        <p>Use the navigation to manage devices, repairs, bills, and notifications.</p>
        <p>
          <strong>Seed demo (after running npm run seed in server):</strong> admin@crms.test / admin123 ·
          customer@crms.test / customer123 · lead@crms.test / lead123 · junior@crms.test / junior123
        </p>
      </div>
      <div className="card">
        <h2>Quick links</h2>
        <ul>
          <li>
            <Link to="/devices">Devices</Link>
          </li>
          <li>
            <Link to="/repairs">Repair requests</Link>
          </li>
          <li>
            <Link to="/bills">Bills</Link>
          </li>
        </ul>
      </div>
    </div>
  );
}
