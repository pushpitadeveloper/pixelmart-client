'use client';

export default function Error({ reset }) {
  return (
    <div className="p-12 text-center">
      <h1 className="mb-4 text-2xl font-bold">Something went wrong</h1>
      <button onClick={() => reset()} className="rounded-lg bg-indigo-600 px-5 py-3 text-white">Try again</button>
    </div>
  );
}