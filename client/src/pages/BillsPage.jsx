import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../api/client.js';
import { useAuth } from '../context/AuthContext.jsx';

export default function BillsPage() {
  const [bills, setBills] = useState([]);
  const { user } = useAuth();

  async function load() {
    const { data } = await api.get('/bills');
    setBills(data.data.bills);
  }

  useEffect(() => {
    load().catch(() => {});
  }, []);

  async function markPaid(id) {
    await api.patch(`/bills/${id}/payment`, { paymentStatus: 'PAID' });
    await load();
  }

  return (
    <div>
      <h1>Bills</h1>
      <div className="card">
        <table>
          <thead>
            <tr>
              <th>Repair</th>
              <th>Labor</th>
              <th>Tax</th>
              <th>Parts</th>
              <th>Status</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {bills.map((b) => (
              <tr key={b._id}>
                <td>
                  <Link to={`/bills/${b._id}`}>{b.repairRequestId?._id || b.repairRequestId}</Link>
                </td>
                <td>{b.laborCharge}</td>
                <td>{b.tax}</td>
                <td>{b.partsCost}</td>
                <td>{b.paymentStatus}</td>
                <td>
                  {(user?.role === 'CUSTOMER' || user?.role === 'ADMIN') && b.paymentStatus === 'PENDING' && (
                    <button type="button" onClick={() => markPaid(b._id)}>
                      Mark paid
                    </button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
