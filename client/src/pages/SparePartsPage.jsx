import { useEffect, useState } from 'react';
import api from '../api/client.js';
import { useAuth } from '../context/AuthContext.jsx';

export default function SparePartsPage() {
  const [parts, setParts] = useState([]);
  const [low, setLow] = useState(false);
  const { user } = useAuth();
  const [form, setForm] = useState({
    partName: '',
    stockLevel: 0,
    unitCost: 0,
    supplierName: '',
    reorderThreshold: 5,
  });

  async function load() {
    const { data } = await api.get('/spare-parts', { params: { lowStock: low } });
    setParts(data.data.spareParts);
  }

  useEffect(() => {
    load().catch(() => {});
  }, [low]);

  async function onCreate(e) {
    e.preventDefault();
    await api.post('/spare-parts', form);
    setForm({ partName: '', stockLevel: 0, unitCost: 0, supplierName: '', reorderThreshold: 5 });
    await load();
  }

  return (
    <div>
      <h1>Spare parts</h1>
      <label>
        <input type="checkbox" checked={low} onChange={(e) => setLow(e.target.checked)} /> Low stock only
      </label>
      {user?.role === 'ADMIN' && (
        <div className="card">
          <h2>Add part (admin)</h2>
          <form onSubmit={onCreate}>
            <label>Name</label>
            <input
              value={form.partName}
              onChange={(e) => setForm({ ...form, partName: e.target.value })}
              required
            />
            <label>Stock</label>
            <input
              type="number"
              value={form.stockLevel}
              onChange={(e) => setForm({ ...form, stockLevel: e.target.value })}
            />
            <label>Unit cost</label>
            <input
              type="number"
              value={form.unitCost}
              onChange={(e) => setForm({ ...form, unitCost: e.target.value })}
              required
            />
            <label>Supplier</label>
            <input
              value={form.supplierName}
              onChange={(e) => setForm({ ...form, supplierName: e.target.value })}
              required
            />
            <label>Reorder threshold</label>
            <input
              type="number"
              value={form.reorderThreshold}
              onChange={(e) => setForm({ ...form, reorderThreshold: e.target.value })}
            />
            <button className="primary" type="submit">
              Create
            </button>
          </form>
        </div>
      )}
      <div className="card">
        <table>
          <thead>
            <tr>
              <th>Name</th>
              <th>Stock</th>
              <th>Unit cost</th>
              <th>Low?</th>
            </tr>
          </thead>
          <tbody>
            {parts.map((p) => (
              <tr key={p._id}>
                <td>{p.partName}</td>
                <td>{p.stockLevel}</td>
                <td>{p.unitCost}</td>
                <td>{p.stockLevel <= p.reorderThreshold ? 'Yes' : 'No'}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
