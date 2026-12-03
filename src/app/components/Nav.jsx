"use client";
import Link from "next/link";

export default function Nav() {
  return (
    <nav className="sticky top-0 z-50 flex items-center justify-end px-6 py-4 backdrop-blur-md">
      <div className="flex items-center gap-8">
        <Link href="/" className="font-mono text-sm text-white/60 transition-colors hover:text-white">
          Home
        </Link>
        <Link href="/notes" className="font-mono text-sm text-white/60 transition-colors hover:text-white">
          Notes
        </Link>
      </div>
    </nav>
  );
}
