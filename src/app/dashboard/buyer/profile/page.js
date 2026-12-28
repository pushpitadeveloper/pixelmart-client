'use client';
import toast from 'react-hot-toast';
import { authClient } from '@/lib/auth-client';

export default function ProfilePage() {
  const { data, isPending } = authClient.useSession();
  const user = data?.user;
  const input = 'rounded-lg border border-slate-300 px-4 py-3';

  if (isPending) return <p className="p-12">Loading...</p>;
  if (!user) return <p className="p-12">Please login to view your profile.</p>;

  async function save(e) {
    e.preventDefault();
    const { error } = await authClient.updateUser(Object.fromEntries(new FormData(e.target)));
    if (error) return toast.error(error.message || 'Update failed');
    toast.success('Profile updated');
  }

  return (
    <form onSubmit={save} className="mx-auto flex max-w-md flex-col gap-4 px-4 py-8">
      <img src={user.image} alt={user.name} className="h-24 w-24 rounded-full object-cover" />
      <p className="text-slate-500">{user.email} · {user.role}</p>
      <input name="name" defaultValue={user.name} required placeholder="Name" className={input} />
      <input name="image" defaultValue={user.image} type="url" required placeholder="Photo link" className={input} />
      <input name="phone" defaultValue={user.phone ?? ''} placeholder="Phone" className={input} />
      <textarea name="bio" defaultValue={user.bio ?? ''} placeholder="Bio" className={input} />
      <button className="rounded-lg bg-indigo-600 py-3 text-white">Save</button>
    </form>
  );
}