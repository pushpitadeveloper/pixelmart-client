'use client';
import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import toast from 'react-hot-toast';

const columns = {
  users: ['name', 'email', 'role', 'status', 'createdAt'],
  orders: ['_id', 'buyerEmail', 'items', 'total', 'status', 'createdAt'],
  payments: ['transactionId', 'orderId', 'buyerId', 'gateway', 'amount', 'status', 'validatedAt'],
  reviews: ['reviewerName', 'productName', 'rating', 'comment', 'updatedAt', 'moderationReason'],
};

function show(key, value) {
  if (key === 'items') return value?.map((i) => i.name).join(', ');
  if (key.endsWith('At') && value) return new Date(value).toLocaleDateString();
  return String(value ?? '-');
}

export default function AdminSectionPage() {
  const { section } = useParams();
  const [result, setResult] = useState({});
  const [search, setSearch] = useState('');
  const [version, setVersion] = useState(0);
  const button = 'rounded border border-slate-300 px-2 py-1';

  useEffect(() => {
    fetch(`/api/admin/${section}`)
      .then((res) => (res.ok ? res.json() : Promise.reject()))
      .then((rows) => setResult({ section, rows }))
      .catch(() => setResult({ section, rows: [] }));
  }, [section, version]);

  async function send(url, method, body) {
    const res = await fetch(url, { method, headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) });
    const data = await res.json();
    if (!res.ok) return toast.error(data.message);
    toast.success(data.message);
    setVersion((v) => v + 1);
  }

  if (!columns[section]) return <p>Page not found.</p>;
  if (result.section !== section) return <p>Loading...</p>;
  const rows = result.rows.filter((r) => JSON.stringify(r).toLowerCase().includes(search.toLowerCase()));

  return (
    <>
      <h2 className="mb-3 text-xl font-semibold capitalize">{section}</h2>
      <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search by ID, email or status"
        className="mb-4 w-full max-w-sm rounded-lg border border-slate-300 px-4 py-2" />
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead>
            <tr className="border-b border-slate-300">
              {columns[section].map((c) => <th key={c} className="p-2 capitalize">{c}</th>)}
              <th className="p-2">Action</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r._id} className="border-b border-slate-200">
                {columns[section].map((c) => <td key={c} className="p-2">{show(c, r[c])}</td>)}
                <td className="flex gap-2 p-2">
                  {section === 'users' && (
                    <>
                      <select value={r.role} onChange={(e) => send(`/api/admin/users/${r._id}`, 'PATCH', { role: e.target.value })} className={button}>
                        {['buyer', 'seller', 'admin'].map((x) => <option key={x}>{x}</option>)}
                      </select>
                      <button className={button} onClick={() => send(`/api/admin/users/${r._id}`, 'PATCH', { status: r.status === 'blocked' ? 'active' : 'blocked' })}>
                        {r.status === 'blocked' ? 'Unblock' : 'Block'}
                      </button>
                    </>
                  )}
                  {section === 'reviews' && !r.removed && (
                    <button className={button} onClick={() => {
                      const reason = window.prompt('Reason for removing this review');
                      if (reason) send(`/api/reviews/${r._id}`, 'DELETE', { reason });
                    }}>Remove</button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {!rows.length && <p className="mt-4 text-slate-500">No records found.</p>}
    </>
  );
}