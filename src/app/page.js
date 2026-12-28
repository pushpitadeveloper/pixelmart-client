'use client';
import Creators from '@/components/Creators';
import Reviews from '@/components/Reviews';
import Link from 'next/link';
import { motion } from 'motion/react';
import SearchBar from '@/components/SearchBar';
import ProductSection from '@/components/ProductSection';
import AiRecommend from '@/components/AiRecommend';

const types = ['Website Templates', 'UI Kits', 'Source Code', 'Illustrations', 'E-books', 'Presentations'];
const reasons = ['Secure purchases', 'Instant downloads', 'Creator-friendly tools', 'Transparent product info'];

export default function Home() {
  return (
    <>
      <section className="bg-indigo-50">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
          className="mx-auto flex max-w-6xl flex-col items-center gap-6 px-4 py-20 text-center">
          <h1 className="text-4xl font-bold md:text-5xl">Discover digital resources made by creators</h1>
          <SearchBar />
          <Link href="/products" className="font-semibold text-indigo-600">Explore all products →</Link>
          <div className="flex flex-wrap justify-center gap-3">
            {types.map((t) => <span key={t} className="rounded-lg bg-white px-4 py-3 text-sm shadow">{t}</span>)}
          </div>
        </motion.div>
      </section>
      <AiRecommend />
      <ProductSection title="Featured Products" sort="newest" />
      <ProductSection title="Trending Products" sort="popular" />

      <motion.section initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
        className="mx-auto max-w-6xl px-4 py-12">
        <h2 className="mb-6 text-2xl font-bold">Why Choose PixelMart</h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {reasons.map((r) => <div key={r} className="rounded-xl bg-slate-100 p-6 font-medium">{r}</div>)}
        </div>
      </motion.section>
            <Creators />
            <Reviews />
      <section className="mx-auto max-w-6xl px-4 py-12">
        <h2 className="mb-6 text-2xl font-bold">How It Works</h2>
        <div className="grid gap-4 sm:grid-cols-3">
          {['1. Create an account', '2. Choose a product', '3. Pay and download'].map((s) => <div key={s} className="rounded-xl bg-slate-100 p-6 font-medium">{s}</div>)}
        </div>
      </section>
      <section className="bg-indigo-50 px-4 py-12 text-center">
        <h2 className="mb-4 text-2xl font-bold">Become a Seller</h2>
        <Link href="/become-seller" className="rounded-lg bg-indigo-600 px-5 py-3 text-white">Start selling</Link>
      </section>
    </>
  );
}
