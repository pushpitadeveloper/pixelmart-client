import Link from 'next/link';

export default function SellerPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-12">
      <h1 className="mb-6 text-2xl font-bold">Seller Dashboard</h1>
      <Link href="/dashboard/seller/products/add" className="rounded-lg bg-indigo-600 px-5 py-3 text-white">Add Product</Link>
    </div>
  );
}