'use client';
import Link from 'next/link';
import { createAuthClient } from 'better-auth/react';

const authClient = createAuthClient();

export default function Navbar() {
  const { data } = authClient.useSession();
  const user = data?.user;

  return (
    <header className="border-b border-slate-200 bg-white">
      <nav className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-4 py-4">
        <Link href="/" className="text-xl font-bold text-indigo-600">▦ PixelMart</Link>
        <div className="flex flex-wrap items-center gap-5 text-sm font-medium">
          <Link href="/">Home</Link>
          <Link href="/products">Explore Products</Link>
          <Link href="/become-seller">Become a Seller</Link>
          {user ? (
            <>
              <Link href={`/dashboard/${user.role}`}>Dashboard</Link>
              <button onClick={() => authClient.signOut()}>Logout</button>
            </>
          ) : (
            <>
              <Link href="/login">Login</Link>
              <Link href="/register" className="rounded-lg bg-indigo-600 px-4 py-2 text-white">Register</Link>
            </>
          )}
        </div>
      </nav>
    </header>
  );
}