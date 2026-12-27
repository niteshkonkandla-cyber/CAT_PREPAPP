"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function RegisterPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [target, setTarget] = useState("99+ Percentile");
  const [password, setPassword] = useState("");
  const router = useRouter();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    try {
      localStorage.setItem(
        "catprep_user",
        JSON.stringify({ name: name || email.split("@")[0], email, target })
      );
    } catch {
      // Ignore storage errors
    }
    router.push("/mocks");
  };

  return (
    <div className="min-h-screen bg-[#0b0d14] text-gray-100 flex flex-col items-center justify-center px-4 py-10">
      <Link href="/" className="mb-8 flex items-center gap-2 text-xl font-bold tracking-tight">
        <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-teal-500/20 text-teal-400">+</span>
        <span>CATPrep Pro</span>
      </Link>

      <div className="w-full max-w-md rounded-2xl border border-gray-800 bg-[#111522] p-8 shadow-2xl">
        <h1 className="text-2xl font-bold text-white">Create your account</h1>
        <p className="mt-1 text-sm text-gray-400">Start your CAT trial and track mock analytics locally.</p>

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <div>
            <label className="mb-1.5 block text-xs font-medium text-gray-300">Full Name</label>
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Your name"
              className="w-full rounded-lg border border-gray-700 bg-[#0b0d14] px-3.5 py-2.5 text-sm text-white placeholder-gray-500 focus:border-teal-400 focus:outline-none"
            />
          </div>
          <div>
            <label className="mb-1.5 block text-xs font-medium text-gray-300">Email Address</label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              className="w-full rounded-lg border border-gray-700 bg-[#0b0d14] px-3.5 py-2.5 text-sm text-white placeholder-gray-500 focus:border-teal-400 focus:outline-none"
            />
          </div>
          <div>
            <label className="mb-1.5 block text-xs font-medium text-gray-300">Target Score</label>
            <select
              value={target}
              onChange={(e) => setTarget(e.target.value)}
              className="w-full rounded-lg border border-gray-700 bg-[#0b0d14] px-3.5 py-2.5 text-sm text-white focus:border-teal-400 focus:outline-none"
            >
              <option value="99+ Percentile">99+ Percentile (IIM A/B/C)</option>
              <option value="97+ Percentile">97+ Percentile (IIM L/K/I)</option>
              <option value="95+ Percentile">95+ Percentile (New IIMs)</option>
            </select>
          </div>
          <div>
            <label className="mb-1.5 block text-xs font-medium text-gray-300">Password</label>
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Create a password"
              className="w-full rounded-lg border border-gray-700 bg-[#0b0d14] px-3.5 py-2.5 text-sm text-white placeholder-gray-500 focus:border-teal-400 focus:outline-none"
            />
          </div>
          <button
            type="submit"
            className="w-full rounded-lg bg-teal-400 py-2.5 text-sm font-semibold text-[#0b0d14] transition hover:bg-teal-300"
          >
            Start Free Trial →
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-gray-400">
          Already have an account?{" "}
          <Link href="/login" className="font-medium text-teal-400 hover:underline">
            Sign In
          </Link>
        </p>
      </div>
    </div>
  );
}
