'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';

const ADMIN_PIN = '1234'; // Ise baad mein apni pasand ke PIN se badal lein

export default function AdminPage() {
  const [unlocked, setUnlocked] = useState(false);
  const [pin, setPin] = useState('');
  const [orders, setOrders] = useState([]);
  const [services, setServices] = useState([]);
  const [newSvc, setNewSvc] = useState({ name: '', price: '', category: 'General' });

  useEffect(() => {
    setOrders(JSON.parse(localStorage.getItem('bo_orders') || '[]'));
    setServices(JSON.parse(localStorage.getItem('bo_services') || '[]'));
  }, []);

  const updateOrderStatus = (id, status) => {
    const updated = orders.map((o) => (o.id === id ? { ...o, status } : o));
    setOrders(updated);
    localStorage.setItem('bo_orders', JSON.stringify(updated));
  };

  const deleteOrder = (id) => {
    const updated = orders.filter((o) => o.id !== id);
    setOrders(updated);
    localStorage.setItem('bo_orders', JSON.stringify(updated));
  };

  const addService = (e) => {
    e.preventDefault();
    if (!newSvc.name || !newSvc.price) return;
    const updated = [...services, { id: Date.now().toString(), ...newSvc }];
    setServices(updated);
    localStorage.setItem('bo_services', JSON.stringify(updated));
    setNewSvc({ name: '', price: '', category: 'General' });
  };

  const deleteService = (id) => {
    const updated = services.filter((s) => s.id !== id);
    setServices(updated);
    localStorage.setItem('bo_services', JSON.stringify(updated));
  };

  if (!unlocked) {
    return (
      <div style={{ maxWidth: '360px', margin: '80px auto', background: '#fff', padding: '24px', borderRadius: '10px', border: '1px solid #e2e8f0', textAlign: 'center' }}>
        <h2 style={{ marginTop: 0 }}>Admin Login</h2>
        <p style={{ fontSize: '13px', color: '#64748b' }}>Bharat Online Katghora (Default PIN: 1234)</p>
        <input
          type="password"
          placeholder="Enter PIN"
          value={pin}
          onChange={(e) => setPin(e.target.value)}
          style={{ width: '100%', padding: '10px', marginBottom: '12px', borderRadius: '6px', border: '1px solid #cbd5e1', boxSizing: 'border-box' }}
        />
        <button
          onClick={() => (pin === ADMIN_PIN ? setUnlocked(true) : alert('Wrong PIN!'))}
          style={{ width: '100%', padding: '10px', background: '#1e3a8a', color: '#fff', border: 'none', borderRadius: '6px', cursor: 'pointer', fontWeight: '600' }}
        >
          Unlock Dashboard
        </button>
        <div style={{ marginTop: '14px' }}>
          <Link href="/" style={{ fontSize: '13px', color: '#2563eb' }}>← Back to Website</Link>
        </div>
      </div>
    );
  }

  return (
    <div style={{ maxWidth: '1000px', margin: '24px auto', padding: '0 16px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
        <h1 style={{ margin: 0, fontSize: '22px' }}>Admin Dashboard</h1>
        <Link href="/" style={{ padding: '8px 14px', background: '#e2e8f0', color: '#0f172a', borderRadius: '6px', textDecoration: 'none', fontSize: '13px', fontWeight: '600' }}>
          ← View Site
        </Link>
      </div>

      {/* Customer Orders */}
      <section style={{ background: '#fff', padding: '20px', borderRadius: '10px', border: '1px solid #e2e8f0', marginBottom: '24px' }}>
        <h2 style={{ marginTop: 0, fontSize: '18px' }}>Customer Requests ({orders.length})</h2>
        {orders.length === 0 ? (
          <p style={{ color: '#64748b', fontSize: '14px' }}>Abhi koi request nahi aayi hai.</p>
        ) : (
          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '14px' }}>
              <thead>
                <tr style={{ textAlign: 'left', borderBottom: '2px solid #e2e8f0' }}>
                  <th style={{ padding: '8px' }}>Customer</th>
                  <th style={{ padding: '8px' }}>Service</th>
                  <th style={{ padding: '8px' }}>Status</th>
                  <th style={{ padding: '8px' }}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {orders.map((o) => (
                  <tr key={o.id} style={{ borderBottom: '1px solid #f1f5f9' }}>
                    <td style={{ padding: '8px' }}>
                      <strong>{o.name}</strong><br />
                      <span style={{ fontSize: '12px', color: '#64748b' }}>{o.phone}</span>
                    </td>
                    <td style={{ padding: '8px' }}>
                      {o.service}<br />
                      <span style={{ fontSize: '11px', color: '#64748b' }}>{o.createdAt}</span>
                    </td>
                    <td style={{ padding: '8px' }}>
                      <select
                        value={o.status}
                        onChange={(e) => updateOrderStatus(o.id, e.target.value)}
                        style={{ padding: '4px 8px', borderRadius: '4px', border: '1px solid #cbd5e1' }}
                      >
                        <option>Pending</option>
                        <option>Processing</option>
                        <option>Ready for Pickup</option>
                      </select>
                    </td>
                    <td style={{ padding: '8px', display: 'flex', gap: '8px' }}>
                      <a
                        href={`https://wa.me/91${o.phone.replace(/\D/g, '')}?text=${encodeURIComponent(`Namaste ${o.name}, aapka ${o.service} status abhi: ${o.status}. - Bharat Online Katghora`)}`}
                        target="_blank"
                        style={{ padding: '4px 8px', background: '#16a34a', color: '#fff', borderRadius: '4px', textDecoration: 'none', fontSize: '12px' }}
                      >
                        WhatsApp
                      </a>
                      <button
                        onClick={() => deleteOrder(o.id)}
                        style={{ padding: '4px 8px', background: '#ef4444', color: '#fff', border: 'none', borderRadius: '4px', cursor: 'pointer', fontSize: '12px' }}
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>

      {/* Manage Services */}
      <section style={{ background: '#fff', padding: '20px', borderRadius: '10px', border: '1px solid #e2e8f0' }}>
        <h2 style={{ marginTop: 0, fontSize: '18px' }}>Add New Service</h2>
        <form onSubmit={addService} style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', marginBottom: '16px' }}>
          <input
            type="text"
            placeholder="Service Name"
            value={newSvc.name}
            onChange={(e) => setNewSvc({ ...newSvc, name: e.target.value })}
            style={{ padding: '8px', borderRadius: '6px', border: '1px solid #cbd5e1', flex: 2 }}
          />
          <input
            type="text"
            placeholder="Price (e.g. ₹200)"
            value={newSvc.price}
            onChange={(e) => setNewSvc({ ...newSvc, price: e.target.value })}
            style={{ padding: '8px', borderRadius: '6px', border: '1px solid #cbd5e1', flex: 1 }}
          />
          <input
            type="text"
            placeholder="Category"
            value={newSvc.category}
            onChange={(e) => setNewSvc({ ...newSvc, category: e.target.value })}
            style={{ padding: '8px', borderRadius: '6px', border: '1px solid #cbd5e1', flex: 1 }}
          />
          <button type="submit" style={{ padding: '8px 16px', background: '#1e3a8a', color: '#fff', border: 'none', borderRadius: '6px', cursor: 'pointer' }}>
            + Add
          </button>
        </form>
        <div style={{ display: 'grid', gap: '8px' }}>
          {services.map((s) => (
            <div key={s.id} style={{ display: 'flex', justifyContent: 'space-between', padding: '8px 12px', background: '#f8fafc', borderRadius: '6px', border: '1px solid #e2e8f0' }}>
              <span><strong>{s.name}</strong> — {s.price} ({s.category})</span>
              <button onClick={() => deleteService(s.id)} style={{ color: '#ef4444', background: 'none', border: 'none', cursor: 'pointer', fontWeight: '600' }}>Remove</button>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
