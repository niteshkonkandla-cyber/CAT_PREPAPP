"use client";

import { useState } from "react";
import Link from "next/link";

type ModuleItem = {
  id: string;
  section: "QA" | "DILR" | "VARC";
  title: string;
  difficulty: "Easy" | "Medium" | "Hard";
  questions: number;
};

const MODULES: ModuleItem[] = [
  { id: "m1", section: "QA", title: "Percentages, Profit & Loss", difficulty: "Easy", questions: 45 },
  { id: "m2", section: "QA", title: "Time, Speed & Distance", difficulty: "Medium", questions: 38 },
  { id: "m3", section: "QA", title: "Logarithms & Exponents", difficulty: "Medium", questions: 30 },
  { id: "m4", section: "QA", title: "Number Systems & Remainders", difficulty: "Hard", questions: 42 },
  { id: "m5", section: "DILR", title: "Linear & Circular Arrangements", difficulty: "Easy", questions: 25 },
  { id: "m6", section: "DILR", title: "Games & Tournaments", difficulty: "Hard", questions: 22 },
  { id: "m7", section: "DILR", title: "Data Interpretation Caselets", difficulty: "Medium", questions: 30 },
  { id: "m8", section: "VARC", title: "Inference & Tone Passages", difficulty: "Medium", questions: 35 },
  { id: "m9", section: "VARC", title: "Para-Jumbles (TITA)", difficulty: "Hard", questions: 28 },
  { id: "m10", section: "VARC", title: "Para-Summary Practice", difficulty: "Easy", questions: 32 },
];

export default function ModulesPage() {
  const [query, setQuery] = useState("");
  const [section, setSection] = useState<"ALL" | "QA" | "DILR" | "VARC">("ALL");

  const filtered = MODULES.filter((m) => {
    const matchSec = section === "ALL" || m.section === section;
    const matchQuery = m.title.toLowerCase().includes(query.toLowerCase());
    return matchSec && matchQuery;
  });

  return (
    <div className="min-h-screen bg-[#0b0d14] text-gray-100">
      <header className="sticky top-0 z-20 border-b border-gray-800 bg-[#0b0d14]/95 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
          <Link href="/" className="flex items-center gap-2 text-lg font-bold tracking-tight">
            <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-teal-500/20 text-teal-400">+</span>
            <span>CATPrep Pro</span>
            <span className="hidden rounded bg-gray-800 px-2 py-0.5 text-xs font-medium text-teal-400 sm:inline">Modules</span>
          </Link>
          <div className="flex items-center gap-3">
            <Link href="/courses" className="text-xs font-medium text-gray-300 hover:text-white">Courses</Link>
            <Link href="/mocks" className="rounded-lg bg-teal-400 px-3 py-1.5 text-xs font-semibold text-[#0b0d14] hover:bg-teal-300">Take Mock</Link>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 py-8">
        <h1 className="text-3xl font-bold text-white">Practice Modules</h1>
        <p className="mt-1 text-sm text-gray-400">Filter by section or search topics to jump straight into drills.</p>

        <div className="mt-6 flex flex-wrap items-center gap-3">
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search topics (e.g. Geometry, RC)..."
            className="w-full max-w-sm rounded-lg border border-gray-700 bg-[#111522] px-3.5 py-2 text-sm text-white placeholder-gray-500 focus:border-teal-400 focus:outline-none"
          />
          <div className="flex gap-2">
            {(["ALL", "QA", "DILR", "VARC"] as const).map((sec) => (
              <button
                key={sec}
                type="button"
                onClick={() => setSection(sec)}
                className={`rounded-lg border px-3 py-2 text-xs font-semibold transition ${
                  section === sec
                    ? "border-teal-400 bg-teal-500/20 text-teal-300"
                    : "border-gray-700 bg-[#111522] text-gray-400 hover:text-white"
                }`}
              >
                {sec}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2">
          {filtered.map((item) => (
            <div key={item.id} className="flex items-center justify-between gap-4 rounded-2xl border border-gray-800 bg-[#111522] p-5">
              <div>
                <div className="flex items-center gap-2 text-xs">
                  <span className="rounded bg-teal-500/15 px-2 py-0.5 font-semibold text-teal-400">{item.section}</span>
                  <span
                    className={`rounded px-2 py-0.5 font-medium ${
                      item.difficulty === "Easy"
                        ? "bg-emerald-500/15 text-emerald-400"
                        : item.difficulty === "Medium"
                        ? "bg-amber-500/15 text-amber-400"
                        : "bg-rose-500/15 text-rose-400"
                    }`}
                  >
                    {item.difficulty}
                  </span>
                </div>
                <h2 className="mt-2 text-base font-semibold text-white">{item.title}</h2>
                <p className="mt-1 text-xs text-gray-400">{item.questions} curated questions</p>
              </div>
              <Link href="/mocks" className="shrink-0 rounded-lg border border-gray-700 bg-[#0b0d14] px-3.5 py-2 text-xs font-semibold text-teal-300 hover:border-teal-400">
                Practice →
              </Link>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}
