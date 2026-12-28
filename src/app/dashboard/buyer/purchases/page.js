'use client';
import { useEffect, useState } from 'react';
import toast from 'react-hot-toast';

export default function PurchasesPage() {
  const [orders, setOrders] = useState(null);

  useEffect(() => {
    fetch('/api/payments/my-orders')
      .then((res) => (res.ok ? res.json() : Promise.reject()))
      .then(setOrders)
      .catch(() => { setOrders([]); toast.error('Could not load purchases'); });
  }, []);

  async function download(id) {
    const res = await fetch(`/api/payments/download/${id}`);
    const data = await res.json();
    if (!res.ok) return toast.error(data.message);
    window.location.href = data.url;
  }

  if (!orders) return <p>Loading...</p>;
  if (!orders.length) return <p>No purchases yet.</p>;

  return (
    <div className="overflow-x-auto">
      <table className="w-full text-left text-sm">
        <thead>
          <tr className="border-b border-slate-300">
            {['Order ID', 'Date', 'Product', 'Amount', 'Status', 'File'].map((h) => <th key={h} className="p-3">{h}</th>)}
          </tr>
        </thead>
        <tbody>
          {orders.map((o) => (
            <tr key={o._id} className="border-b border-slate-200">
              <td className="p-3">{o._id}</td>
              <td className="p-3">{new Date(o.createdAt).toLocaleDateString()}</td>
              <td className="p-3">{o.items[0].name}</td>
              <td className="p-3">৳{o.total}</td>
              <td className="p-3 capitalize">{o.status}</td>
              <td className="p-3">
                {o.status === 'paid' && <button onClick={() => download(o._id)} className="rounded-lg bg-indigo-600 px-4 py-2 text-white">Download</button>}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}