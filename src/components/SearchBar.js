'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function SearchBar() {
  const [keyword, setKeyword] = useState('');
  const router = useRouter();

  function handleSubmit(e) {
    e.preventDefault();
    router.push(`/products?search=${encodeURIComponent(keyword.trim())}`);
  }

  return (
    <form onSubmit={handleSubmit} className="flex w-full max-w-xl gap-2">
      <input value={keyword} onChange={(e) => setKeyword(e.target.value)}
        placeholder="Search by name, creator or asset type"
        className="min-w-0 flex-1 rounded-lg border border-slate-300 bg-white px-4 py-3" />
      <button className="rounded-lg bg-indigo-600 px-5 py-3 font-medium text-white">Search</button>
    </form>
  );
}