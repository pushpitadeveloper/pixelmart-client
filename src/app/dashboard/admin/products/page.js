'use client';
import { useEffect, useState } from 'react';
import toast from 'react-hot-toast';

export default function AdminProductsPage() {
  const [list, setList] = useState(null);

  useEffect(() => {
    fetch('/api/admin/products')
      .then((res) => (res.ok ? res.json() : Promise.reject()))
      .then(setList)
      .catch(() => toast.error('Admin login required'));
  }, []);

  async function review(id, status) {
    const reason = status === 'rejected' ? 'Does not meet marketplace guidelines' : '';
    const res = await fetch(`/api/admin/products/${id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ status, reason }),
    });
    if (!res.ok) return toast.error('Action failed');
    setList((old) => old.map((p) => (p._id === id ? { ...p, status } : p)));
    toast.success(`Product ${status}`);
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-12">
      <h1 className="mb-6 text-2xl font-bold">Product Management</h1>
      {!list && <p>Loading...</p>}
      {list?.length === 0 && <p>No products yet.</p>}
      {list?.map((p) => (
        <div key={p._id} className="mb-4 flex flex-wrap items-center justify-between gap-4 rounded-xl border border-slate-200 p-5">
          <div>
            <h2 className="font-semibold">{p.name}</h2>
            <p className="text-sm text-slate-500">{p.sellerName} · {p.category} · ৳{p.finalPrice} · {p.status}</p>
          </div>
          <div className="flex gap-2">
            <button onClick={() => review(p._id, 'approved')} className="rounded-lg bg-indigo-600 px-4 py-2 text-white">Approve</button>
            <button onClick={() => review(p._id, 'rejected')} className="rounded-lg border border-red-500 px-4 py-2 text-red-600">Reject</button>
          </div>
        </div>
      ))}
    </div>
  );
}