'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { motion } from 'motion/react';

export default function ProductSection({ title, sort }) {
  const [items, setItems] = useState(null);

  useEffect(() => {
    fetch(`/api/products?limit=6&sort=${sort}`)
      .then((res) => (res.ok ? res.json() : Promise.reject()))
      .then((data) => setItems(data.items))
      .catch(() => setItems([]));
  }, [sort]);

  return (
    <section className="mx-auto max-w-6xl px-4 py-12">
      <h2 className="mb-6 text-2xl font-bold">{title}</h2>
      {!items && <p className="text-slate-500">Loading...</p>}
      {items?.length === 0 && <p className="text-slate-500">No products yet.</p>}
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {items?.map((p) => (
          <motion.article key={p._id} whileHover={{ y: -4 }}
            className="flex flex-col overflow-hidden rounded-xl border border-slate-200">
            <img src={p.thumbnail} alt={p.name} className="aspect-video w-full object-cover" />
            <div className="flex flex-1 flex-col gap-2 p-4">
              <p className="text-xs text-indigo-600">{p.category}</p>
              <h3 className="font-semibold">{p.name}</h3>
              <p className="text-sm text-slate-500">{p.sellerName} · ★ {p.averageRating}</p>
              <p className="font-bold">
                ৳{p.finalPrice}
                {p.discountPrice && <span className="ml-2 text-sm font-normal text-slate-400 line-through">৳{p.price}</span>}
              </p>
              <Link href={`/products/${p._id}`} className="mt-auto rounded-lg bg-indigo-600 py-2 text-center text-white">View Details</Link>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}