import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import api from '../api/client.js';
import { useAuth } from '../context/AuthContext.jsx';

export default function RepairDetailPage() {
  const { id } = useParams();
  const { user } = useAuth();
  const [repair, setRepair] = useState(null);
  const [assignments, setAssignments] = useState([]);
  const [techId, setTechId] = useState('');
  const [users, setUsers] = useState([]);
  const [status, setStatus] = useState('IN_PROGRESS');
  const [laborCharge, setLabor] = useState(0);
  const [tax, setTax] = useState(0);
  const [partId, setPartId] = useState('');
  const [qty, setQty] = useState(1);
  const [parts, setParts] = useState([]);
  const [partUsages, setPartUsages] = useState([]);
  const [statusSaving, setStatusSaving] = useState(false);
  const [assigning, setAssigning] = useState(false);
  const [partSaving, setPartSaving] = useState(false);
  const [notice, setNotice] = useState('');
  const isCompleted = repair?.currentStatus === 'COMPLETED';

  async function load() {
    const { data } = await api.get(`/repairs/${id}`);
    setRepair(data.data.repair);
    setPartUsages(data.data.partUsages || []);
    setStatus(data.data.repair.currentStatus);
    const a = await api.get(`/repairs/${id}/assignments`);
    setAssignments(a.data.data.assignments);
  }

  useEffect(() => {
    load().catch(() => {});
    if (user?.role === 'ADMIN') {
      api.get('/admin/users').then((r) => {
        const techs = r.data.data.users.filter((u) =>
          ['LEAD_TECHNICIAN', 'JUNIOR_TECHNICIAN'].includes(u.role)
        );
        setUsers(techs);
        if (techs[0]) setTechId(techs[0]._id);
      });
    }
    api.get('/spare-parts').then((r) => {
      setParts(r.data.data.spareParts);
      if (r.data.data.spareParts[0]) setPartId(r.data.data.spareParts[0]._id);
    });
  }, [id, user?.role]);

  async function updateStatus(e) {
    e.preventDefault();
    if (isCompleted) {
      window.alert('This repair is already completed. Status updates are locked.');
      return;
    }
    if (statusSaving) {
      window.alert('Status update is already in progress. Please wait.');
      return;
    }
    if (status === repair.currentStatus) {
      window.alert('No status change detected. Nothing was updated.');
      return;
    }
    try {
      setStatusSaving(true);
      await api.patch(`/repairs/${id}/status`, {
        currentStatus: status,
        laborCharge: Number(laborCharge),
        tax: Number(tax),
      });
      await load();
      setNotice(`Status updated to ${status}.`);
      window.alert(`Success: status updated to ${status}.`);
    } catch (ex) {
      const msg = ex.response?.data?.message || ex.message;
      window.alert(`Failed to update status: ${msg}`);
    } finally {
      setStatusSaving(false);
    }
  }

  async function assign(e) {
    e.preventDefault();
    if (assigning) {
      window.alert('Assignment is already in progress. Please wait.');
      return;
    }
    try {
      setAssigning(true);
      const selectedTech = users.find((u) => u._id === techId);
      const roleInRepair =
        selectedTech?.role === 'JUNIOR_TECHNICIAN'
          ? 'JUNIOR'
          : selectedTech?.role === 'LEAD_TECHNICIAN'
          ? 'LEAD'
          : 'SUPPORT';
      await api.post(`/repairs/${id}/assign`, { technicianId: techId, roleInRepair });
      await load();
      setNotice('Technician assigned successfully.');
      window.alert('Success: technician assigned.');
    } catch (ex) {
      const msg = ex.response?.data?.message || ex.message;
      window.alert(`Failed to assign technician: ${msg}`);
    } finally {
      setAssigning(false);
    }
  }

  async function attachPart(e) {
    e.preventDefault();
    if (isCompleted) {
      window.alert('This repair is already completed. Spare part usage is locked.');
      return;
    }
    if (partSaving) {
      window.alert('Part usage is already being saved. Please wait.');
      return;
    }
    if (!partId) {
      window.alert('Please select a spare part first.');
      return;
    }
    if (Number(qty) < 1) {
      window.alert('Quantity must be at least 1.');
      return;
    }
    try {
      setPartSaving(true);
      await api.post(`/repairs/${id}/parts`, { sparePartId: partId, quantityUsed: Number(qty) });
      await load();
      setNotice('Spare part usage saved. Re-submitting updates the existing usage entry.');
      window.alert('Success: spare part usage saved.');
    } catch (ex) {
      const msg = ex.response?.data?.message || ex.message;
      window.alert(`Failed to save part usage: ${msg}`);
    } finally {
      setPartSaving(false);
    }
  }

  if (!repair) return <p>Loading…</p>;

  return (
    <div>
      <h1>Repair {repair._id}</h1>
      <div className="card">
        <p>
          <strong>Status:</strong> {repair.currentStatus}
        </p>
        <p>{repair.issueDescription}</p>
        <p>
          <strong>Device:</strong> {repair.deviceId?.manufacturer} {repair.deviceId?.model}
        </p>
        {notice && <p className="success">{notice}</p>}
      </div>

      {(user?.role === 'ADMIN' ||
        user?.role === 'LEAD_TECHNICIAN' ||
        user?.role === 'JUNIOR_TECHNICIAN') && (
        <div className="card">
          <h2>Update status</h2>
          {isCompleted && (
            <p className="success">
              This request is completed and bill is prepared. Status update is disabled.
            </p>
          )}
          <form onSubmit={updateStatus}>
            <select
              value={status}
              onChange={(e) => setStatus(e.target.value)}
              disabled={isCompleted}
            >
              {['PENDING', 'IN_PROGRESS', 'COMPLETED', 'CANCELLED'].map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </select>
            <label>Labor (when completing)</label>
            <input
              type="number"
              value={laborCharge}
              onChange={(e) => setLabor(e.target.value)}
              disabled={isCompleted}
            />
            <label>Tax</label>
            <input
              type="number"
              value={tax}
              onChange={(e) => setTax(e.target.value)}
              disabled={isCompleted}
            />
            <button className="primary" type="submit" disabled={statusSaving || isCompleted}>
              {statusSaving ? 'Saving...' : 'Save status'}
            </button>
          </form>
        </div>
      )}

      <div className="card">
        <h2>Spare part usages</h2>
        {partUsages.length === 0 ? (
          <p>No spare parts attached yet.</p>
        ) : (
          <table>
            <thead>
              <tr>
                <th>Part</th>
                <th>Qty</th>
                <th>Unit cost</th>
                <th>Total</th>
                <th>Used on</th>
              </tr>
            </thead>
            <tbody>
              {partUsages.map((u) => (
                <tr key={u._id}>
                  <td>{u.sparePartId?.partName || u.sparePartId || 'Unknown part'}</td>
                  <td>{u.quantityUsed}</td>
                  <td>{u.sparePartId?.unitCost ?? '-'}</td>
                  <td>{u.totalCostUsed}</td>
                  <td>{new Date(u.dateOfUsage).toLocaleString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      {user?.role === 'CUSTOMER' && (
        <div className="card">
          <h2>Cancel request</h2>
          <form
            onSubmit={async (e) => {
              e.preventDefault();
              await api.patch(`/repairs/${id}/status`, { currentStatus: 'CANCELLED' });
              await load();
              setNotice('Repair request cancelled.');
              window.alert('Success: repair cancelled.');
            }}
          >
            <button type="submit">Cancel repair</button>
          </form>
        </div>
      )}

      {user?.role === 'ADMIN' && (
        <div className="card">
          <h2>Assign technician</h2>
          <form onSubmit={assign}>
            <select value={techId} onChange={(e) => setTechId(e.target.value)}>
              {users.map((u) => (
                <option key={u._id} value={u._id}>
                  {u.name} ({u.role})
                </option>
              ))}
            </select>
            <button className="primary" type="submit" disabled={assigning}>
              {assigning ? 'Assigning...' : 'Assign'}
            </button>
          </form>
        </div>
      )}

      <div className="card">
        <h2>Assignments</h2>
        <ul>
          {assignments.map((a) => (
            <li key={a._id}>
              {a.technicianId?.name} — {a.roleInRepair}
            </li>
          ))}
        </ul>
      </div>

      {(user?.role === 'ADMIN' ||
        user?.role === 'LEAD_TECHNICIAN' ||
        user?.role === 'JUNIOR_TECHNICIAN') && (
        <div className="card">
          <h2>Attach spare part usage</h2>
          {isCompleted && (
            <p className="success">
              This request is completed and bill is prepared. Spare part usage is disabled.
            </p>
          )}
          <form onSubmit={attachPart}>
            <select value={partId} onChange={(e) => setPartId(e.target.value)} disabled={isCompleted}>
              {parts.map((p) => (
                <option key={p._id} value={p._id}>
                  {p.partName} (stock {p.stockLevel})
                </option>
              ))}
            </select>
            <input
              type="number"
              min={1}
              value={qty}
              onChange={(e) => setQty(e.target.value)}
              disabled={isCompleted}
            />
            <button className="primary" type="submit" disabled={partSaving || isCompleted}>
              {partSaving ? 'Saving...' : 'Add usage'}
            </button>
          </form>
        </div>
      )}
    </div>
  );
}
