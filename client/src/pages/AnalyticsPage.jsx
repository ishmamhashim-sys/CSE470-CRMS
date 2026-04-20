import { useEffect, useState } from 'react';
import api from '../api/client.js';

export default function AnalyticsPage() {
  const [dash, setDash] = useState(null);
  const [vol, setVol] = useState([]);
  const [daysToShow, setDaysToShow] = useState(10);

  useEffect(() => {
    Promise.all([api.get('/analytics/dashboard'), api.get('/analytics/repairs/volume')]).then(([d, v]) => {
      setDash(d.data.data.summary);
      setVol(v.data.data.repairVolumeLast30Days);
    });
  }, []);

  if (!dash) return <p>Loading…</p>;

  const statusRows = Array.isArray(dash.repairsByStatus) ? dash.repairsByStatus : [];
  const techRows = Array.isArray(dash.topTechniciansByAssignments) ? dash.topTechniciansByAssignments : [];
  const maxCount = Math.max(1, ...vol.map((x) => x.count || 0));
  const visibleVolume = vol.slice(Math.max(0, vol.length - Number(daysToShow)));

  return (
    <div>
      <h1>Analytics</h1>
      <div className="card">
        <h2>Summary</h2>
        <table>
          <tbody>
            <tr>
              <th>Total users</th>
              <td>{dash.totalUsers ?? 0}</td>
            </tr>
            <tr>
              <th>Total customers</th>
              <td>{dash.totalCustomers ?? 0}</td>
            </tr>
            <tr>
              <th>Total technicians</th>
              <td>{dash.totalTechnicians ?? 0}</td>
            </tr>
            <tr>
              <th>Low stock parts</th>
              <td>{dash.lowStockPartsCount ?? 0}</td>
            </tr>
            <tr>
              <th>Pending bills</th>
              <td>{dash.pendingBillsCount ?? 0}</td>
            </tr>
          </tbody>
        </table>
      </div>

      <div className="card">
        <h2>Repairs by status</h2>
        {statusRows.length === 0 ? (
          <p>No status data yet.</p>
        ) : (
          <table>
            <thead>
              <tr>
                <th>Status</th>
                <th>Count</th>
              </tr>
            </thead>
            <tbody>
              {statusRows.map((row) => (
                <tr key={row._id}>
                  <td>{row._id}</td>
                  <td>{row.count}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      <div className="card">
        <h2>Top technicians by assignments</h2>
        {techRows.length === 0 ? (
          <p>No assignment data yet.</p>
        ) : (
          <table>
            <thead>
              <tr>
                <th>Technician ID</th>
                <th>Assignments</th>
              </tr>
            </thead>
            <tbody>
              {techRows.map((row) => (
                <tr key={row._id}>
                  <td>{row._id}</td>
                  <td>{row.count}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      <div className="card">
        <h2>Repairs per day (last 30 days)</h2>
        <label htmlFor="daysToShow">Show recent days</label>
        <select
          id="daysToShow"
          value={daysToShow}
          onChange={(e) => setDaysToShow(Number(e.target.value))}
        >
          <option value={7}>7 days</option>
          <option value={10}>10 days</option>
          <option value={15}>15 days</option>
          <option value={30}>30 days</option>
        </select>
        {visibleVolume.length === 0 ? (
          <p>No repair volume data yet.</p>
        ) : (
          <table>
            <thead>
              <tr>
                <th>Date</th>
                <th>Count</th>
                <th>Visual</th>
              </tr>
            </thead>
            <tbody>
              {visibleVolume.map((row) => (
                <tr key={row._id}>
                  <td>{row._id}</td>
                  <td>{row.count}</td>
                  <td>
                    <div
                      style={{
                        height: 12,
                        width: `${Math.max(8, Math.round((row.count / maxCount) * 100))}%`,
                        background: '#2563eb',
                        borderRadius: 4,
                      }}
                    />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}
