'use client';
import { Suspense, useEffect, useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import ProductCard from '@/components/ProductCard';

const categories = ['Website Templates', 'UI Kits', 'Source Code', 'Graphics', 'Illustrations', 'E-books', 'Presentation Templates'];
const box = 'rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm';

function Explore() {
  const params = useSearchParams();
  const router = useRouter();
  const query = params.toString();
  const [result, setResult] = useState({});

  useEffect(() => {
    fetch(`/api/products?${query}`)
      .then((res) => (res.ok ? res.json() : Promise.reject()))
      .then((data) => setResult({ query, data }))
      .catch(() => setResult({ query, error: true }));
  }, [query]);

  function apply(e) {
    e.preventDefault();
    const filled = [...new FormData(e.target)].filter(([, value]) => value);
    router.push(`/products?${new URLSearchParams(filled)}`);
  }

  function goTo(page) {
    const next = new URLSearchParams(query);
    next.set('page', page);
    router.push(`/products?${next}`);
  }

  const loading = result.query !== query;
  const data = result.data;

  return (
    <div className="mx-auto max-w-6xl px-4 py-12">
      <h1 className="mb-6 text-2xl font-bold">Explore Products</h1>
      <form key={query} onSubmit={apply} className="mb-8 flex flex-wrap gap-3">
        <input name="search" defaultValue={params.get('search') ?? ''} placeholder="Search" className={box} />
        <select name="category" defaultValue={params.get('category') ?? ''} className={box}>
          <option value="">All categories</option>
          {categories.map((c) => <option key={c}>{c}</option>)}
        </select>
        <input name="minPrice" type="number" min="0" defaultValue={params.get('minPrice') ?? ''} placeholder="Min price" className={box} />
        <input name="maxPrice" type="number" min="0" defaultValue={params.get('maxPrice') ?? ''} placeholder="Max price" className={box} />
        <select name="rating" defaultValue={params.get('rating') ?? ''} className={box}>
          <option value="">Any rating</option>
          <option value="4">4+ stars</option>
          <option value="3">3+ stars</option>
        </select>
        <select name="fileType" defaultValue={params.get('fileType') ?? ''} className={box}>
          <option value="">All file types</option>
          <option>ZIP</option>
          <option>PDF</option>
        </select>
        <select name="sort" defaultValue={params.get('sort') ?? 'newest'} className={box}>
          <option value="newest">Recently Added</option>
          <option value="popular">Best Selling</option>
          <option value="price_asc">Price: Low to High</option>
          <option value="price_desc">Price: High to Low</option>
        </select>
        <button className="rounded-lg bg-indigo-600 px-5 py-2 text-white">Apply</button>
      </form>

      {loading && <p className="text-slate-500">Loading...</p>}
      {!loading && result.error && <p className="text-red-600">Could not load products. Please try again.</p>}
      {!loading && data?.total === 0 && <p className="text-slate-500">No products match your search.</p>}
      {!loading && data && (
        <>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {data.items.map((p) => <ProductCard key={p._id} p={p} />)}
          </div>
          {data.totalPages > 1 && (
            <div className="mt-8 flex items-center justify-center gap-4">
              <button disabled={data.page <= 1} onClick={() => goTo(data.page - 1)} className={box}>Previous</button>
              <span>Page {data.page} of {data.totalPages}</span>
              <button disabled={data.page >= data.totalPages} onClick={() => goTo(data.page + 1)} className={box}>Next</button>
            </div>
          )}
        </>
      )}
    </div>
  );
}

export default function ProductsPage() {
  return (
    <Suspense fallback={<p className="p-12">Loading...</p>}>
      <Explore />
    </Suspense>
  );
}