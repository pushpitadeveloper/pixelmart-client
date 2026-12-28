'use client';
import { useEffect } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { authClient } from '@/lib/auth-client';

const menus = {
  admin: [['Overview', ''], ['Seller Applications', '/sellers'], ['Products', '/products'], ['Users', '/users'], ['Orders', '/orders'], ['Payments', '/payments'], ['Reviews', '/reviews'], ['Profile', '/profile']],
  seller: [['Overview', ''], ['Add Product', '/products/add'], ['My Products', '/products'], ['Sales', '/sales'], ['Earnings', '/earnings'], ['Reviews', '/reviews'], ['Profile', '/profile']],
  buyer: [['Overview', ''], ['My Purchases', '/purchases'], ['Profile', '/profile']],
};

export default function DashboardLayout({ children }) {
  const { data, isPending } = authClient.useSession();
  const path = usePathname();
  const router = useRouter();
  const user = data?.user;

  useEffect(() => {
    if (!isPending && !user) router.replace('/login');
  }, [isPending, user, router]);

  if (isPending || !user) return <p className="p-12">Loading...</p>;
  if (path.split('/')[2] !== user.role) return <p className="p-12">Unauthorized</p>;

  return (
    <div className="flex flex-col md:flex-row">
      <aside className="flex flex-wrap content-start gap-2 bg-slate-100 p-4 md:w-60 md:flex-col md:flex-nowrap">
        <div className="mb-2 w-full">
          <p className="font-semibold">{user.name}</p>
          <p className="text-sm capitalize text-slate-500">{user.role}</p>
        </div>
        {menus[user.role].map(([label, sub]) => {
          const href = `/dashboard/${user.role}${sub}`;
          return (
            <Link key={href} href={href}
              className={`rounded-lg px-4 py-2 ${path === href ? 'bg-indigo-600 text-white' : ''}`}>
              {label}
            </Link>
          );
        })}
      </aside>
      <div className="min-w-0 flex-1 p-4">
        <h1 className="mb-6 text-2xl font-bold capitalize">{user.role} Dashboard</h1>
        {children}
      </div>
    </div>
  );
}