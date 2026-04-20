import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import api from '../api/client.js';
import { useAuth } from '../context/AuthContext.jsx';

export default function BillDetailPage() {
  const { id } = useParams();
  const { user } = useAuth();
  const [bill, setBill] = useState(null);
  const [saving, setSaving] = useState(false);
  const [notice, setNotice] = useState('');

  async function load() {
    const { data } = await api.get(`/bills/${id}`);
    setBill(data.data.bill);
  }

  useEffect(() => {
    load().catch(() => {});
  }, [id]);

  async function updatePaymentStatus(paymentStatus) {
    try {
      setSaving(true);
      await api.patch(`/bills/${id}/payment`, { paymentStatus });
      await load();
      setNotice(`Payment status updated to ${paymentStatus}.`);
    } catch (ex) {
      setNotice(ex.response?.data?.message || ex.message);
    } finally {
      setSaving(false);
    }
  }

  if (!bill) return <p>Loading…</p>;

  return (
    <div>
      <h1>Bill {bill._id}</h1>
      <div className="card">
        <p>
          <strong>Repair:</strong> {bill.repairRequestId?._id || bill.repairRequestId}
        </p>
        <p>
          <strong>Labor charge:</strong> {bill.laborCharge}
        </p>
        <p>
          <strong>Tax:</strong> {bill.tax}
        </p>
        <p>
          <strong>Parts cost:</strong> {bill.partsCost}
        </p>
        <p>
          <strong>Total amount:</strong> {bill.totalAmount}
        </p>
        <p>
          <strong>Payment status:</strong> {bill.paymentStatus}
        </p>
        {notice && (
          <p className={notice.startsWith('Payment status updated') ? 'success' : 'error'}>{notice}</p>
        )}
      </div>

      <div className="card">
        <h2>Update payment</h2>
        {(user?.role === 'CUSTOMER' || user?.role === 'ADMIN') && (
          <div>
            {bill.paymentStatus === 'PENDING' && (
              <>
                <button type="button" disabled={saving} onClick={() => updatePaymentStatus('PAID')}>
                  Mark paid
                </button>{' '}
                <button type="button" disabled={saving} onClick={() => updatePaymentStatus('FAILED')}>
                  Mark failed
                </button>
              </>
            )}
            {bill.paymentStatus === 'FAILED' && (
              <button type="button" disabled={saving} onClick={() => updatePaymentStatus('PAID')}>
                Retry and mark paid
              </button>
            )}
            {bill.paymentStatus === 'PAID' && user?.role === 'ADMIN' && (
              <button type="button" disabled={saving} onClick={() => updatePaymentStatus('REFUNDED')}>
                Mark refunded
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
