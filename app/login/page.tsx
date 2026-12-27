"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const [isSignUp, setIsSignUp] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const router = useRouter();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    localStorage.setItem("use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const [isSignUp, setIsSignUp] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const router = useRouter();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    try {
      localStorage.setItem(
        "catprep_user",
        JSON.stringify({
          name: name.trim() || email.split("@")[0] || "Student",
          email: email.trim(),
        })
      );
    } catch {
      // Ignore storage errors
    }
    router.push("/");
  };

  const handleDemoLogin = () => {
    try {
      localStorage.setItem(
        "catprep_user",
        JSON.stringify({ name: "Demo User", email: "demo@catprep.pro" })
      );
    } catch {
      // Ignore storage errors
    }
    router.push("/");
  };

  return (
    <div className="min-h-screen bg-[#0b0d14] text-gray-100 flex flex-col items-center justify-center px-4 py-12">
      <Link href="/" className="mb-8 flex items-center gap-2 text-xl font-bold tracking-tight">
        <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-teal-500/20 text-teal-400">
          +
        </span>
        <span>CATPrep Pro</span>
      </Link>

      <div className="w-full max-w-md rounded-2xl border border-gray-800 bg-[#111522] p-8 shadow-xl">
        <h1 className="text-2xl font-bold text-white">
          {isSignUp ? "Create your account" : "Welcome back"}
        </h1>
        <p className="mt-1 text-sm text-gray-400">
          {isSignUp
            ? "Start your structured CAT 2026 preparation."
            : "Sign in to access your mocks, study plan, and analytics."}
        </p>

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          {isSignUp && (
            <div>
              <label className="block text-xs font-medium text-gray-300 mb-1.5">
                Full Name
              </label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Your name"
                className="w-full rounded-lg border border-gray-700 bg-[#0b0d14] px-3.5 py-2.5 text-sm text-white placeholder-gray-500 focus:border-teal-500 focus:outline-none"
              />
            </div>
          )}

          <div>
            <label className="block text-xs font-medium text-gray-300 mb-1.5">
              Email Address
            </label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              className="w-full rounded-lg border border-gray-700 bg-[#0b0d14] px-3.5 py-2.5 text-sm text-white placeholder-gray-500 focus:border-teal-500 focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-gray-300 mb-1.5">
              Password
            </label>
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="w-full rounded-lg border border-gray-700 bg-[#0b0d14] px-3.5 py-2.5 text-sm text-white placeholder-gray-500 focus:border-teal-500 focus:outline-none"
            />
          </div>

          <button
            type="submit"
            className="w-full rounded-lg bg-teal-500 py-2.5 text-sm font-semibold text-gray-950 hover:bg-teal-400 transition"
          >
            {isSignUp ? "Create Account" : "Sign In"}
          </button>
        </form>

        <div className="my-5 flex items-center gap-3">
          <div className="h-px flex-1 bg-gray-800" />
          <span className="text-xs text-gray-500">or</span>
          <div className="h-px flex-1 bg-gray-800" />
        </div>

        <button
          type="button"
          onClick={handleDemoLogin}
          className="w-full rounded-lg border border-gray-700 bg-[#0b0d14] py-2.5 text-sm font-medium text-gray-200 hover:border-teal-500/50 hover:text-teal-400 transition"
        >
          Continue as Demo User
        </button>

        <div className="mt-6 flex flex-col items-center gap-2 text-xs text-gray-400">
          <button
            type="button"
            onClick={() => setIsSignUp(!isSignUp)}
            className="hover:text-teal-400 transition"
          >
            {isSignUp ? "Already have an account? Sign In" : "New here? Quick Sign Up"}
          </button>
          <Link href="/register" className="text-teal-400 hover:underline">
            Full registration form →
          </Link>
        </div>
      </div>
    </div>
  );
}

      "catprep_user",
      JSON.stringify({ name: name || email.split("@")[0], email })
    );
    router.push("/");
  };

  return (
    <div className="min-h-screen bg-[#0b0d14] text-gray-100 flex flex-col items-center justify-center px-4">
      <Link href="/" className="mb-8 flex items-center gap-2 text-xl font-bold tracking-tight">
        <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-teal-500/20 text-teal-400">
          +
        </span>
        <span>CATPrep Pro</span>
      </Link>

      <div className="w-full max-w-md rounded-2xl border border-gray-800 bg-[#111522] p-8 shadow-2xl">
        <h1 className="text-2xl font-bold text-white">
          {isSignUp ? "Create your account" : "Welcome back"}
        </h1>
        <p className="mt-1 text-sm text-gray-400">
          {isSignUp
            ? "Start your 99+ percentile CAT journey today."
            : "Sign in to continue your mock tests and analytics."}
        </p>

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          {isSignUp && (
            <div>
              <label className="block text-xs font-medium text-gray-300 mb-1.5">
                Full Name
              </label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Akka"
                className="w-full rounded-lg border border-gray-700 bg-[#0b0d14] px-3.5 py-2.5 text-sm text-white placeholder-gray-500 focus:border-teal-400 focus:outline-none"
              />
            </div>
          )}

          <div>
            <label className="block text-xs font-medium text-gray-300 mb-1.5">
              Email Address
            </label>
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
            <label className="block text-xs font-medium text-gray-300 mb-1.5">
              Password
            </label>
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="w-full rounded-lg border border-gray-700 bg-[#0b0d14] px-3.5 py-2.5 text-sm text-white placeholder-gray-500 focus:border-teal-400 focus:outline-none"
            />
          </div>

          <button
            type="submit"
            className="w-full rounded-lg bg-teal-400 py-2.5 text-sm font-semibold text-[#0b0d14] transition hover:bg-teal-300"
          >
            {isSignUp ? "Start Free Trial →" : "Sign In →"}
          </button>
        </form>

        <div className="my-5 flex items-center gap-3 text-xs text-gray-500">
          <div className="h-px flex-1 bg-gray-800" />
          OR
          <div className="h-px flex-1 bg-gray-800" />
        </div>

        <button
          type="button"
          onClick={() => router.push("/")}
          className="w-full rounded-lg border border-gray-700 bg-[#0b0d14] py-2.5 text-sm font-medium text-gray-200 transition hover:bg-gray-800/60"
        >
          Continue with Google
        </button>

        <p className="mt-6 text-center text-sm text-gray-400">
          {isSignUp ? "Already have an account?" : "Don't have an account?"}{" "}
          <button
            type="button"
            onClick={() => setIsSignUp(!isSignUp)}
            className="font-medium text-teal-400 hover:underline"
          >
            {isSignUp ? "Sign In" : "Sign Up"}
          </button>
        </p>
      </div>
    </div>
  );
}
