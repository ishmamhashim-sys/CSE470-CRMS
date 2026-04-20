import { useEffect, useState } from 'react';
import api from '../api/client.js';

export default function AdminUsersPage() {
  const [users, setUsers] = useState([]);
  const [form, setForm] = useState({
    name: '',
    email: '',
    password: '',
    role: 'JUNIOR_TECHNICIAN',
  });

  async function load() {
    const { data } = await api.get('/admin/users');
    setUsers(data.data.users);
  }

  useEffect(() => {
    load().catch(() => {});
  }, []);

  async function onCreate(e) {
    e.preventDefault();
    await api.post('/admin/users', form);
    await load();
  }

  return (
    <div>
      <h1>Users (admin)</h1>
      <div className="card">
        <h2>Create user</h2>
        <form onSubmit={onCreate}>
          <label>Name</label>
          <input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required />
          <label>Email</label>
          <input
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            type="email"
            required
          />
          <label>Password</label>
          <input
            value={form.password}
            onChange={(e) => setForm({ ...form, password: e.target.value })}
            required
          />
          <label>Role</label>
          <select value={form.role} onChange={(e) => setForm({ ...form, role: e.target.value })}>
            <option value="ADMIN">ADMIN</option>
            <option value="CUSTOMER">CUSTOMER</option>
            <option value="LEAD_TECHNICIAN">LEAD_TECHNICIAN</option>
            <option value="JUNIOR_TECHNICIAN">JUNIOR_TECHNICIAN</option>
          </select>
          <button className="primary" type="submit">
            Create
          </button>
        </form>
      </div>
      <div className="card">
        <table>
          <thead>
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Role</th>
            </tr>
          </thead>
          <tbody>
            {users.map((u) => (
              <tr key={u._id}>
                <td>{u.name}</td>
                <td>{u.email}</td>
                <td>{u.role}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
