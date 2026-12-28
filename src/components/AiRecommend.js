'use client';
import { useState } from 'react';
import Link from 'next/link';

export default function AiRecommend() {
  const [query, setQuery] = useState('');
  const [state, setState] = useState({});

  async function handleSubmit(e) {
    e.preventDefault();
    setState({ loading: true });
    try {
      const res = await fetch('/api/ai/recommend', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ query }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message);
      setState({ items: data.items });
    } catch (error) {
      setState({ error: error.message || 'Something went wrong' });
    }
  }

  return (
    <section className="mx-auto max-w-6xl px-4 py-12">
      <h2 className="mb-2 text-2xl font-bold">AI Product Finder</h2>
      <p className="mb-4 text-slate-500">Describe what you need and get suggestions.</p>
      <form onSubmit={handleSubmit} className="flex max-w-xl gap-2">
        <input required value={query} onChange={(e) => setQuery(e.target.value)}
          placeholder="e.g. a template for my portfolio"
          className="min-w-0 flex-1 rounded-lg border border-slate-300 px-4 py-3" />
        <button disabled={state.loading} className="rounded-lg bg-indigo-600 px-5 py-3 font-medium text-white">Ask AI</button>
      </form>
      {state.loading && <p className="mt-4 text-slate-500">Thinking...</p>}
      {state.error && <p className="mt-4 text-red-600">{state.error}</p>}
      {state.items?.length === 0 && <p className="mt-4 text-slate-500">No matching products found.</p>}
      <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {state.items?.map((p) => (
          <Link key={p._id} href={`/products/${p._id}`} className="overflow-hidden rounded-xl border border-slate-200">
            <img src={p.thumbnail} alt={p.name} className="aspect-video w-full object-cover" />
            <div className="p-4">
              <h3 className="font-semibold">{p.name} · ৳{p.finalPrice}</h3>
              <p className="text-sm text-slate-500">{p.reason}</p>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}