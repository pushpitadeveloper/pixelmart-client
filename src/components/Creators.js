'use client';
import { useEffect, useState } from 'react';

export default function Creators() {
  const [list, setList] = useState([]);

  useEffect(() => {
    fetch('/api/creators').then((res) => (res.ok ? res.json() : [])).then(setList).catch(() => setList([]));
  }, []);

  return (
    <section className="mx-auto max-w-6xl px-4 py-12">
      <h2 className="mb-6 text-2xl font-bold">Featured Creators</h2>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {list.map((c) => (
          <div key={c._id} className="rounded-xl border border-slate-200 p-4 text-center">
            <img src={c.image} alt={c.name} className="mx-auto h-20 w-20 rounded-full object-cover" />
            <p className="mt-2 font-semibold">{c.name}</p>
            <p className="text-sm text-slate-500">{c.products} published products</p>
          </div>
        ))}
      </div>
    </section>
  );
}