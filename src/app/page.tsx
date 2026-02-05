import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function Home() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-white">
      <main className="text-center space-y-8 max-w-2xl px-4">
        <h1 className="text-6xl font-extrabold text-slate-900 tracking-tighter">
          The ERP for the <span className="text-indigo-600">Modern Team.</span>
        </h1>
        <p className="text-xl text-slate-500">
          Manage tasks, track progress, and handle payments in one beautiful workspace.
          Built for speed, designed for productivity.
        </p>
        <div className="flex items-center justify-center space-x-4">
          <Link
            href="/dashboard"
            className="flex items-center space-x-2 bg-indigo-600 hover:bg-indigo-700 text-white px-8 py-4 rounded-full transition-all hover:scale-105 font-semibold text-lg"
          >
            <span>Get Started</span>
            <ArrowRight size={20} />
          </Link>
          <Link
            href="/login"
            className="px-8 py-4 text-slate-600 font-semibold hover:text-slate-900 transition-colors"
          >
            Sign In
          </Link>
        </div>
      </main>

      <footer className="absolute bottom-8 text-slate-400 text-sm">
        © 2026 ERP Engine. All rights reserved.
      </footer>
    </div>
  );
}
