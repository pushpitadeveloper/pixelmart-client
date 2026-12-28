'use client';
import { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import { authClient } from '@/lib/auth-client';

export default function Reviews({ productId }) {
  const { data } = authClient.useSession();
  const user = data?.user;
  const [list, setList] = useState([]);
  const [version, setVersion] = useState(0);
  const box = 'rounded-lg border border-slate-300 px-4 py-2';

  useEffect(() => {
    fetch(productId ? `/api/reviews?productId=${productId}` : '/api/reviews')
      .then((res) => (res.ok ? res.json() : []))
      .then(setList)
      .catch(() => setList([]));
  }, [productId, version]);

  async function send(url, options) {
    const res = await fetch(url, options);
    const result = await res.json();
    if (!res.ok) return toast.error(result.message);
    toast.success(result.message);
    setVersion((v) => v + 1);
  }

  function handleSubmit(e) {
    e.preventDefault();
    const body = { ...Object.fromEntries(new FormData(e.target)), productId };
    send('/api/reviews', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) });
  }

  return (
    <section className="mx-auto max-w-6xl px-4 py-12">
      <h2 className="mb-4 text-2xl font-bold">Customer Reviews</h2>
      {productId && user?.role === 'buyer' && (
        <form onSubmit={handleSubmit} className="mb-6 flex max-w-xl flex-col gap-3">
          <select name="rating" className={box}>
            {[5, 4, 3, 2, 1].map((n) => <option key={n} value={n}>{n} stars</option>)}
          </select>
          <textarea name="comment" required placeholder="Write or update your review" className={box} />
          <button className="rounded-lg bg-indigo-600 py-2 text-white">Save review</button>
        </form>
      )}
      {list.length === 0 && <p className="text-slate-500">No reviews yet.</p>}
      <div className="grid gap-4 sm:grid-cols-2">
        {list.map((r) => (
          <div key={r._id} className="rounded-xl border border-slate-200 p-4">
            <p className="font-semibold">{r.reviewerName} · {'★'.repeat(r.rating)}</p>
            <p className="text-sm text-indigo-600">{r.productName}</p>
            <p>{r.comment}</p>
            {user?.id === r.buyerId && (
              <button onClick={() => send(`/api/reviews/${r._id}`, { method: 'DELETE' })} className="text-sm text-red-600">Delete</button>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}