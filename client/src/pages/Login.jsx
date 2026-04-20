import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import api from '../api/client.js';
import { useAuth } from '../context/AuthContext.jsx';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [err, setErr] = useState('');
  const { login } = useAuth();
  const nav = useNavigate();

  async function onSubmit(e) {
    e.preventDefault();
    setErr('');
    try {
      const { data: body } = await api.post('/auth/login', { email, password });
      login(body.data.token, body.data.user);
      nav('/');
    } catch (ex) {
      setErr(ex.response?.data?.message || ex.message);
    }
  }

  return (
    <div className="card" style={{ maxWidth: 480, margin: '2rem auto' }}>
      <h1>Login</h1>
      <form onSubmit={onSubmit}>
        <label>Email</label>
        <input value={email} onChange={(e) => setEmail(e.target.value)} type="email" required />
        <label>Password</label>
        <input value={password} onChange={(e) => setPassword(e.target.value)} type="password" required />
        {err && <p className="error">{err}</p>}
        <button className="primary" type="submit">
          Sign in
        </button>
      </form>
      <p>
        <Link to="/register">Create customer account</Link>
      </p>
    </div>
  );
}
