import Link from 'next/link';

export default function AdminPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-12">
      <h1 className="mb-6 text-2xl font-bold">Admin Dashboard</h1>
      <div className="flex flex-wrap gap-3">
        <Link href="/dashboard/admin/sellers" className="rounded-lg bg-indigo-600 px-5 py-3 text-white">Seller Applications</Link>
        <Link href="/dashboard/admin/products" className="rounded-lg bg-indigo-600 px-5 py-3 text-white">Products</Link>
      </div>
    </div>
  );
}