import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-300">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-10 text-sm md:grid-cols-3">
        <div>
          <h3 className="text-lg font-bold text-white">▦ PixelMart</h3>
          <p className="mt-2">Digital products from independent creators.</p>
        </div>
        <div className="flex flex-col gap-2">
          <Link href="/products">Explore Products</Link>
          <Link href="/about">About</Link>
          <Link href="/contact">Contact</Link>
          <Link href="/privacy">Privacy Policy</Link>
          <Link href="/terms">Terms & Conditions</Link>
        </div>
        <div className="flex flex-col gap-2">
          <p>support@pixelmart.com</p>
          <a href="https://x.com">𝕏</a>
          <a href="https://github.com">GitHub</a>
        </div>
      </div>
      <p className="border-t border-slate-700 py-4 text-center text-xs">© 2026 PixelMart. All rights reserved.</p>
    </footer>
  );
}