'use client';
import Link from 'next/link';
import { motion } from 'motion/react';

export default function ProductCard({ p }) {
  return (
    <motion.article whileHover={{ y: -4 }} className="flex flex-col overflow-hidden rounded-xl border border-slate-200">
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
  );
}