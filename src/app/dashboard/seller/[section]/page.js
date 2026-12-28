'use client';
import { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';
import toast from 'react-hot-toast';

const columns = {
  products: ['name', 'category', 'finalPrice', 'totalSales', 'averageRating', 'status', 'rejectionReason', 'createdAt'],
  sales: ['_id', 'product', 'date', 'quantity', 'gross', 'commission', 'net'],
  earnings: ['date', 'product', 'gross', 'commission', 'net'],
  reviews: ['reviewerName', 'productName', 'rating', 'comment', 'updatedAt'],
};

export default function SellerSectionPage() {
  const section = usePathname().split('/').pop();
  const [data, setData] = useState(null);
  const [page, setPage] = useState(1);
  const [rating, setRating] = useState('');
  const [version, setVersion] = useState(0);
  const button = 'rounded border border-slate-300 px-3 py-1';

  useEffect(() => {
    fetch(`/api/seller-panel/${section}?page=${page}&rating=${rating}`)
      .then((res) => (res.ok ? res.json() : Promise.reject()))
      .then(setData)
      .catch(() => toast.error('Could not load data'));
  }, [section, page, rating, version]);

  async function update(id, body) {
    const res = await fetch(`/api/seller-panel/products/${id}`, {
      method: 'PATCH', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body),
    });
    const result = await res.json();
    if (!res.ok) return toast.error(result.message);
    toast.success(result.message);
    setVersion((v) => v + 1);
  }

  function edit(p) {
    const name = window.prompt('Product name', p.name);
    const price = name && window.prompt('Price', p.price);
    if (price) update(p._id, { name, price });
  }

  if (!columns[section]) return <p>Page not found.</p>;
  if (!data) return <p>Loading...</p>;

  return (
    <>
      <h2 className="mb-3 text-xl font-semibold capitalize">{section}</h2>
      {section === 'reviews' && (
        <select value={rating} onChange={(e) => { setRating(e.target.value); setPage(1); }} className={`${button} mb-3`}>
          <option value="">All ratings</option>
          {[5, 4, 3, 2, 1].map((n) => <option key={n} value={n}>{n} stars</option>)}
        </select>
      )}
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead>
            <tr className="border-b border-slate-300">
              {columns[section].map((c) => <th key={c} className="p-2 capitalize">{c}</th>)}
              {section === 'products' && <th className="p-2">Action</th>}
            </tr>
          </thead>
          <tbody>
            {data.items.map((row) => (
              <tr key={row._id} className="border-b border-slate-200">
                {columns[section].map((c) => (
                  <td key={c} className="p-2">
                    {['date', 'createdAt', 'updatedAt'].includes(c) ? new Date(row[c]).toLocaleDateString() : row[c] ?? '-'}
                  </td>
                ))}
                {section === 'products' && (
                  <td className="flex gap-2 p-2">
                    <a href={`/products/${row._id}`} className={button}>View</a>
                    <button onClick={() => edit(row)} className={button}>Edit</button>
                    <button onClick={() => update(row._id, { archive: true })} className={button}>Archive</button>
                  </td>
                )}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {!data.total && <p className="mt-3 text-slate-500">No records found.</p>}
      <div className="mt-4 flex items-center gap-3">
        <button disabled={page <= 1} onClick={() => setPage(page - 1)} className={button}>Previous</button>
        <span>Page {data.page} of {data.totalPages || 1} ({data.total} total)</span>
        <button disabled={page >= data.totalPages} onClick={() => setPage(page + 1)} className={button}>Next</button>
      </div>
    </>
  );
}