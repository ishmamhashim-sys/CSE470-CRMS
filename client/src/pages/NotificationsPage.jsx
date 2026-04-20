import { useEffect, useState } from 'react';
import api from '../api/client.js';

export default function NotificationsPage() {
  const [items, setItems] = useState([]);

  useEffect(() => {
    api.get('/notifications').then((r) => setItems(r.data.data.notifications));
  }, []);

  return (
    <div>
      <h1>Notifications</h1>
      <div className="card">
        <ul>
          {items.map((n) => (
            <li key={n._id}>
              <strong>{n.timeStamp}</strong> — {n.messageContent} ({n.target})
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
