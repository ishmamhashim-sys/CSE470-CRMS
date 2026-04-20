import { useEffect, useState } from 'react';
import api from '../api/client.js';

const deviceTypes = ['LAPTOP', 'MOBILE', 'PC'];

export default function DevicesPage() {
  const [devices, setDevices] = useState([]);
  const [form, setForm] = useState({
    dType: 'LAPTOP',
    manufacturer: '',
    model: '',
    serialNo: '',
  });
  const [err, setErr] = useState('');

  async function load() {
    const { data } = await api.get('/devices');
    setDevices(data.data.devices);
  }

  useEffect(() => {
    load().catch(() => {});
  }, []);

  async function onCreate(e) {
    e.preventDefault();
    setErr('');
    try {
      await api.post('/devices', form);
      setForm({ ...form, manufacturer: '', model: '', serialNo: '' });
      await load();
    } catch (ex) {
      setErr(ex.response?.data?.message || ex.message);
    }
  }

  return (
    <div>
      <h1>Devices</h1>
      <div className="card">
        <h2>Add device</h2>
        <form onSubmit={onCreate}>
          <label>Type</label>
          <select value={form.dType} onChange={(e) => setForm({ ...form, dType: e.target.value })}>
            {deviceTypes.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>
          <label>Manufacturer</label>
          <input
            value={form.manufacturer}
            onChange={(e) => setForm({ ...form, manufacturer: e.target.value })}
            required
          />
          <label>Model</label>
          <input value={form.model} onChange={(e) => setForm({ ...form, model: e.target.value })} required />
          <label>Serial</label>
          <input
            value={form.serialNo}
            onChange={(e) => setForm({ ...form, serialNo: e.target.value })}
            required
          />
          {err && <p className="error">{err}</p>}
          <button className="primary" type="submit">
            Save
          </button>
        </form>
      </div>
      <div className="card">
        <h2>Your devices</h2>
        <table>
          <thead>
            <tr>
              <th>Type</th>
              <th>Manufacturer</th>
              <th>Model</th>
              <th>Serial</th>
            </tr>
          </thead>
          <tbody>
            {devices.map((d) => (
              <tr key={d._id}>
                <td>{d.dType}</td>
                <td>{d.manufacturer}</td>
                <td>{d.model}</td>
                <td>{d.serialNo}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
