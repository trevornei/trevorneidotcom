import Link from "next/link";

export default function NotesCard() {
  return (
    <Link
      href="/notes"
      className="group flex w-full max-w-xl items-center justify-between gap-6 rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-md transition-colors hover:bg-white/10"
    >
      <div>
        <p className="font-mono text-xs uppercase tracking-widest text-white/30">Blog</p>
        <h2 className="mt-1 font-mono text-2xl font-bold text-white">Notes</h2>
        <p className="mt-1 font-mono text-sm text-white/50">Things I'm learning, building, and musing.</p>
      </div>
      <span
        aria-hidden="true"
        className="font-mono text-xl text-white/30 transition-all group-hover:translate-x-1 group-hover:text-white"
      >
        →
      </span>
    </Link>
  );
}
