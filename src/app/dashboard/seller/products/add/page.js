'use client';
import { useState } from 'react';
import toast from 'react-hot-toast';

const input = 'rounded-lg border border-slate-300 px-4 py-3';
const categories = ['Website Templates', 'UI Kits', 'Source Code', 'Graphics', 'Illustrations', 'E-books', 'Presentation Templates'];

export default function AddProductPage() {
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    const form = e.target;
    setLoading(true);
    try {
      const res = await fetch('/api/seller/products', { method: 'POST', body: new FormData(form) });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message);
      toast.success('Submitted for approval!');
      form.reset();
    } catch (error) {
      toast.error(error.message || 'Upload failed');
    }
    setLoading(false);
  }

  return (
    <div className="mx-auto max-w-xl px-4 py-12">
      <h1 className="mb-6 text-2xl font-bold">Add Product</h1>
      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <input name="name" required placeholder="Product name" className={input} />
        <select name="category" required className={input}>
          {categories.map((c) => <option key={c}>{c}</option>)}
        </select>
        <input name="shortDescription" required placeholder="Short description" className={input} />
        <textarea name="description" required rows="4" placeholder="Full description" className={input} />
        <input name="tags" placeholder="Tags (comma separated)" className={input} />
        <input name="price" type="number" min="1" required placeholder="Regular price" className={input} />
        <input name="discountPrice" type="number" min="1" placeholder="Discount price (optional)" className={input} />
        <label>Thumbnail image<input name="thumbnail" type="file" accept="image/png,image/jpeg,image/webp" required className={`${input} w-full`} /></label>
        <label>Preview images (max 4)<input name="previews" type="file" accept="image/png,image/jpeg,image/webp" multiple required className={`${input} w-full`} /></label>
        <label>Product file (ZIP or PDF, max 10 MB)<input name="productFile" type="file" accept=".zip,.pdf" required className={`${input} w-full`} /></label>
        <button disabled={loading} className="rounded-lg bg-indigo-600 py-3 font-medium text-white">
          {loading ? 'Uploading...' : 'Submit product'}
        </button>
      </form>
    </div>
  );
}