'use client';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import toast from 'react-hot-toast';
import { authClient } from '@/lib/auth-client';

const input = 'rounded-lg border border-slate-300 px-4 py-3';

export default function BecomeSellerPage() {
  const { data: session, isPending } = authClient.useSession();
  const [application, setApplication] = useState(undefined);
  const router = useRouter();
  const user = session?.user;

  useEffect(() => {
    if (isPending) return;
    if (!user) {
      router.replace('/login');
      return;
    }
    fetch('/api/seller-applications/me')
      .then((res) => (res.ok ? res.json() : Promise.reject()))
      .then(setApplication)
      .catch(() => toast.error('Could not load your application'));
  }, [isPending, user, router]);

  async function handleSubmit(e) {
    e.preventDefault();
    const body = Object.fromEntries(new FormData(e.target));
    const res = await fetch('/api/seller-applications/apply', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
    });
    const data = await res.json();
    if (!res.ok) return toast.error(data.message);
    setApplication({ ...body, status: 'pending' });
    toast.success('Application submitted!');
  }

  if (isPending || !user || application === undefined) return <p className="p-12">Loading...</p>;

  const canApply = user.role === 'buyer' && (!application || application.status === 'rejected');

  return (
    <div className="mx-auto max-w-md px-4 py-16">
      <h1 className="mb-6 text-2xl font-bold">Become a Seller</h1>
      {application && (
        <p className="mb-4 rounded-lg bg-indigo-50 p-4 capitalize">Application status: {application.status}</p>
      )}
      {user.role !== 'buyer' && <p>Your account role is {user.role}, so you cannot apply.</p>}
      {canApply && (
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <input name="storeName" required placeholder="Store name" className={input} />
          <textarea name="description" required rows="4" placeholder="Store description" className={input} />
          <button className="rounded-lg bg-indigo-600 py-3 font-medium text-white">Submit application</button>
        </form>
      )}
    </div>
  );
}