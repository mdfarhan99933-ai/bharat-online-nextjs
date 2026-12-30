'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';

const DEFAULT_SERVICES = [
  { id: '1', name: 'PAN Card (New / Correction)', price: '₹200', category: 'Identity' },
  { id: '2', name: 'Aadhaar Update / PVC Card', price: '₹100', category: 'Identity' },
  { id: '3', name: 'Udyam / MSME Registration', price: '₹300', category: 'Business' },
  { id: '4', name: 'Income / Caste / Domicile Certificate', price: '₹150', category: 'Certificates' },
  { id: '5', name: 'FSSAI Food Licence', price: '₹500', category: 'Business' },
  { id: '6', name: 'GST / ITR Filing Assistance', price: '₹500+', category: 'Tax' },
  { id: '7', name: 'Ayushman / Ration / Voter Card', price: '₹100', category: 'Identity' },
  { id: '8', name: 'PF Claim & Passport Application', price: '₹300+', category: 'Other' },
];

export default function HomePage() {
  const [services, setServices] = useState(DEFAULT_SERVICES);
  const [form, setForm] = useState({ name: '', phone: '', service: DEFAULT_SERVICES[0].name, note: '' });
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem('bo_services');
    if (saved) setServices(JSON.parse(saved));
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name || !form.phone) return;
    const existing = JSON.parse(localStorage.getItem('bo_orders') || '[]');
    const newOrder = {
      id: Date.now().toString(),
      ...form,
      status: 'Pending',
      createdAt: new Date().toLocaleString('en-IN'),
    };
    localStorage.setItem('bo_orders', JSON.stringify([newOrder, ...existing]));
    setSubmitted(true);
    setForm({ name: '', phone: '', service: services[0]?.name || '', note: '' });
    setTimeout(() => setSubmitted(false), 4000);
  };

  return (
    <div>
      {/* Header */}
      <header style={{ background: '#1e3a8a', color: '#fff', padding: '16px 24px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '12px' }}>
        <div>
          <h1 style={{ margin: 0, fontSize: '20px' }}>Bharat Online Katghora</h1>
          <p style={{ margin: '2px 0 0', fontSize: '12px', opacity: 0.9 }}>Stadium Complex, Shop No. 04, Katghora | 6261317222 / 9303937154</p>
        </div>
        <Link href="/admin" style={{ background: '#fff', color: '#1e3a8a', padding: '8px 14px', borderRadius: '6px', textDecoration: 'none', fontWeight: '600', fontSize: '13px' }}>
          Admin Panel
        </Link>
      </header>

      <main style={{ maxWidth: '1000px', margin: '24px auto', padding: '0 16px' }}>
        {/* Services Grid */}
        <h2 style={{ fontSize: '18px', marginBottom: '12px' }}>Our Services</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))', gap: '12px', marginBottom: '32px' }}>
          {services.map((s) => (
            <div key={s.id} style={{ background: '#fff', padding: '16px', borderRadius: '10px', border: '1px solid #e2e8f0', boxShadow: '0 1px 2px rgba(0,0,0,0.04)' }}>
              <span style={{ fontSize: '11px', color: '#2563eb', fontWeight: '600', textTransform: 'uppercase' }}>{s.category}</span>
              <h3 style={{ margin: '6px 0', fontSize: '15px' }}>{s.name}</h3>
              <p style={{ margin: '4px 0 12px', fontWeight: '700', color: '#0f172a' }}>{s.price}</p>
              <button
                onClick={() => setForm({ ...form, service: s.name })}
                style={{ width: '100%', padding: '8px', background: '#eff6ff', color: '#1d4ed8', border: '1px solid #bfdbfe', borderRadius: '6px', cursor: 'pointer', fontWeight: '600', fontSize: '13px' }}
              >
                Select Service
              </button>
            </div>
          ))}
        </div>

        {/* Request Form */}
        <section style={{ background: '#fff', padding: '24px', borderRadius: '12px', border: '1px solid #e2e8f0' }}>
          <h2 style={{ marginTop: 0, fontSize: '18px' }}>Apply / Request a Service</h2>
          {submitted && (
            <div style={{ padding: '10px 14px', background: '#dcfce7', color: '#166534', borderRadius: '6px', marginBottom: '14px', fontSize: '14px' }}>
              Request submitted! Hamari team aapse jald sampark karegi.
            </div>
          )}
          <form onSubmit={handleSubmit} style={{ display: 'grid', gap: '12px', maxWidth: '500px' }}>
            <input
              type="text"
              placeholder="Aapka Poora Naam"
              required
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              style={{ padding: '10px', borderRadius: '6px', border: '1px solid #cbd5e1' }}
            />
            <input
              type="tel"
              placeholder="WhatsApp / Mobile Number"
              required
              value={form.phone}
              onChange={(e) => setForm({ ...form, phone: e.target.value })}
              style={{ padding: '10px', borderRadius: '6px', border: '1px solid #cbd5e1' }}
            />
            <select
              value={form.service}
              onChange={(e) => setForm({ ...form, service: e.target.value })}
              style={{ padding: '10px', borderRadius: '6px', border: '1px solid #cbd5e1' }}
            >
              {services.map((s) => (
                <option key={s.id} value={s.name}>{s.name} ({s.price})</option>
              ))}
            </select>
            <textarea
              placeholder="Koi khaas jaankari (Optional)"
              rows={2}
              value={form.note}
              onChange={(e) => setForm({ ...form, note: e.target.value })}
              style={{ padding: '10px', borderRadius: '6px', border: '1px solid #cbd5e1' }}
            />
            <button
              type="submit"
              style={{ padding: '12px', background: '#1e3a8a', color: '#fff', border: 'none', borderRadius: '6px', cursor: 'pointer', fontWeight: '600', fontSize: '15px' }}
            >
              Submit Request
            </button>
          </form>
        </section>
      </main>
    </div>
  );
}
