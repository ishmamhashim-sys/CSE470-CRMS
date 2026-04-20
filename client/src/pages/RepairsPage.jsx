import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../api/client.js';
import { useAuth } from '../context/AuthContext.jsx';

export default function RepairsPage() {
  const [repairs, setRepairs] = useState([]);
  const [devices, setDevices] = useState([]);
  const [deviceId, setDeviceId] = useState('');
  const [issueDescription, setIssue] = useState('');
  const [priority, setPriority] = useState('MEDIUM');
  const { user } = useAuth();
  const canCreateRequest = user?.role === 'CUSTOMER';

  async function load() {
    const requests = [api.get('/repairs')];
    if (canCreateRequest) requests.push(api.get('/devices'));
    const [r, d] = await Promise.all(requests);
    setRepairs(r.data.data.repairs);
    if (canCreateRequest) {
      const nextDevices = d.data.data.devices;
      setDevices(nextDevices);
      if (nextDevices.length === 0) {
        setDeviceId('');
      } else if (!nextDevices.some((x) => x._id === deviceId)) {
        setDeviceId(nextDevices[0]._id);
      }
    }
  }

  useEffect(() => {
    load().catch(() => {});
  }, [canCreateRequest]);

  async function onCreate(e) {
    e.preventDefault();
    if (!deviceId) {
      window.alert('Please add a device first from the Devices page.');
      return;
    }
    await api.post('/repairs', { deviceId, issueDescription, priority });
    setIssue('');
    await load();
  }

  return (
    <div>
      <h1>Repair requests</h1>
      {canCreateRequest && (
        <div className="card">
          <h2>New request</h2>
          {devices.length === 0 && (
            <p className="error">
              No devices found for your account yet. Please add a device from the Devices page first.
            </p>
          )}
          <form onSubmit={onCreate}>
            <label>Device</label>
            <select value={deviceId} onChange={(e) => setDeviceId(e.target.value)} disabled={devices.length === 0}>
              {devices.map((d) => (
                <option key={d._id} value={d._id}>
                  {d.manufacturer} {d.model} ({d.serialNo})
                </option>
              ))}
            </select>
            <label>Issue</label>
            <textarea
              value={issueDescription}
              onChange={(e) => setIssue(e.target.value)}
              required
              rows={3}
              disabled={devices.length === 0}
            />
            <label>Priority</label>
            <select value={priority} onChange={(e) => setPriority(e.target.value)} disabled={devices.length === 0}>
              {['LOW', 'MEDIUM', 'HIGH', 'URGENT'].map((p) => (
                <option key={p} value={p}>
                  {p}
                </option>
              ))}
            </select>
            <button className="primary" type="submit" disabled={devices.length === 0}>
              Submit
            </button>
          </form>
        </div>
      )}
      <div className="card">
        <table>
          <thead>
            <tr>
              <th>ID</th>
              <th>Status</th>
              <th>Priority</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {repairs.map((x) => (
              <tr key={x._id}>
                <td>{x._id}</td>
                <td>{x.currentStatus}</td>
                <td>{x.priority}</td>
                <td>
                  <Link to={`/repairs/${x._id}`}>Open</Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
