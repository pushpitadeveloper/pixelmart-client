'use client';
import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import toast from 'react-hot-toast';
import { authClient } from '@/lib/auth-client';

export default function AuthForm({ isRegister }) {
  const [loading, setLoading] = useState(false);
  const router = useRouter();
  const input = 'rounded-lg border border-slate-300 px-4 py-3';

  async function handleSubmit(e) {
    e.preventDefault();
    const { name, image, email, password } = Object.fromEntries(new FormData(e.target));
    if (isRegister && !/^(?=.*[a-z])(?=.*[A-Z]).{6,}$/.test(password)) {
      return toast.error('Use 6+ characters with uppercase and lowercase letters');
    }
    setLoading(true);
    const { error } = isRegister
      ? await authClient.signUp.email({ name, image, email, password })
      : await authClient.signIn.email({ email, password });
    setLoading(false);
    if (error) return toast.error(error.message || 'Something went wrong');
    toast.success(isRegister ? 'Registration successful!' : 'Welcome back!');
    const back = new URLSearchParams(window.location.search).get('redirect');
    router.push(back?.startsWith('/products/') ? back : '/');
  }

  return (
    <div className="mx-auto max-w-md px-4 py-16">
      <h1 className="mb-6 text-2xl font-bold">{isRegister ? 'Create your account' : 'Login'}</h1>
      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        {isRegister && <input name="name" required placeholder="Name" className={input} />}
        {isRegister && <input name="image" type="url" required placeholder="Profile photo link" className={input} />}
        <input name="email" type="email" required placeholder="Email" className={input} />
        <input name="password" type="password" required placeholder="Password" className={input} />
        <button disabled={loading} className="rounded-lg bg-indigo-600 py-3 font-medium text-white">
          {loading ? 'Please wait...' : isRegister ? 'Register' : 'Login'}
        </button>
      </form>
      <Link href={isRegister ? '/login' : '/register'} className="mt-4 block text-center text-indigo-600">
        {isRegister ? 'Already have an account? Login' : 'New here? Register'}
      </Link>
    </div>
  );
}