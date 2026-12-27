'use client';
import { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import { authClient } from '@/lib/auth-client';

export default function SellerApplicationsPage() {
  const { data: session, isPending } = authClient.useSession();
  const [list, setList] = useState(null);
  const isAdmin = session?.user?.role === 'admin';

  useEffect(() => {
    if (!isAdmin) return;
    fetch('/api/seller-applications')
      .then((res) => (res.ok ? res.json() : Promise.reject()))
      .then(setList)
      .catch(() => toast.error('Could not load applications'));
  }, [isAdmin]);

  async function review(id, status) {
    const res = await fetch(`/api/seller-applications/${id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ status }),
    });
    if (!res.ok) return toast.error('Action failed');
    setList((old) => old.map((a) => (a._id === id ? { ...a, status } : a)));
    toast.success(`Application ${status}`);
  }

  if (isPending) return <p className="p-12">Loading...</p>;
  if (!isAdmin) return <p className="p-12">You are not authorized to view this page.</p>;

  return (
    <div className="mx-auto max-w-6xl px-4 py-12">
      <h1 className="mb-6 text-2xl font-bold">Seller Applications</h1>
      {!list && <p>Loading...</p>}
      {list?.length === 0 && <p>No applications yet.</p>}
      {list?.map((a) => (
        <div key={a._id} className="mb-4 flex flex-wrap items-center justify-between gap-4 rounded-xl border border-slate-200 p-5">
          <div>
            <h2 className="font-semibold">{a.storeName}</h2>
            <p className="text-sm text-slate-500">{a.description}</p>
            <p className="text-sm capitalize">Status: {a.status}</p>
          </div>
          {a.status === 'pending' && (
            <div className="flex gap-2">
              <button onClick={() => review(a._id, 'approved')} className="rounded-lg bg-indigo-600 px-4 py-2 text-white">Approve</button>
              <button onClick={() => review(a._id, 'rejected')} className="rounded-lg border border-red-500 px-4 py-2 text-red-600">Reject</button>
            </div>
          )}
        </div>
      ))}
    </div>
  );
}