import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="p-12 text-center">
      <h1 className="mb-4 text-2xl font-bold">404 - Page not found</h1>
      <Link href="/" className="text-indigo-600">Back to Home</Link>
    </div>
  );
}