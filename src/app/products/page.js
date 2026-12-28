'use client';
import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import toast from 'react-hot-toast';
import { authClient } from '@/lib/auth-client';
import Reviews from '@/components/Reviews';

export default function ProductDetailsPage() {
  const { id } = useParams();
  const router = useRouter();
  const { data: session } = authClient.useSession();
  const [p, setProduct] = useState(undefined);

  useEffect(() => {
    fetch(`/api/products/${id}`)
      .then((res) => (res.ok ? res.json() : Promise.reject()))
      .then(setProduct)
      .catch(() => setProduct(null));
  }, [id]);

  async function buy() {
    if (!session) return router.push(`/login?redirect=/products/${id}`);
    const res = await fetch('/api/payments/init', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ productId: id }),
    });
    const data = await res.json();
    if (!res.ok) return toast.error(res.status === 403 ? 'Only buyer accounts can buy' : data.message);
    window.location.href = data.url;
  }

  if (p === undefined) return <p className="p-12">Loading...</p>;
  if (p === null) return <p className="p-12">Product not found.</p>;

  return (
    <>
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-12 md:grid-cols-2">
        <div>
          <img src={p.thumbnail} alt={p.name} className="aspect-video w-full rounded-xl object-cover" />
          <div className="mt-3 grid grid-cols-4 gap-3">
            {p.previews?.map((src) => <img key={src} src={src} alt="Preview" className="aspect-video rounded-lg object-cover" />)}
          </div>
        </div>
        <div className="flex flex-col gap-3">
          <p className="text-sm text-indigo-600">{p.category}</p>
          <h1 className="text-2xl font-bold">{p.name}</h1>
          <p className="text-slate-500">By {p.sellerName} · ★ {p.averageRating}</p>
          <p>{p.shortDescription}</p>
          <p className="text-2xl font-bold">
            ৳{p.finalPrice}
            {p.discountPrice && <span className="ml-2 text-base font-normal text-slate-400 line-through">৳{p.price}</span>}
          </p>
          <button onClick={buy} className="rounded-lg bg-indigo-600 py-3 font-medium text-white">Buy Now</button>
          <p className="text-sm text-slate-500">
            {p.fileType} · {(p.fileSize / 1024).toFixed(1)} KB · Updated {new Date(p.updatedAt).toLocaleDateString()}
          </p>
          <p className="text-sm text-slate-500">{p.tags?.join(', ')}</p>
          <h2 className="mt-4 text-lg font-semibold">Description</h2>
          <p>{p.description}</p>
        </div>
      </div>
      <Reviews productId={id} />
    </>
  );
}