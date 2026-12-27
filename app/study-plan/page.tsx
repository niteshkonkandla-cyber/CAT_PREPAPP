"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

type Task = {
  id: string;
  phase: string;
  title: string;
  focus: string;
  duration: string;
};

const TASKS: Task[] = [
  { id: "w1", phase: "Weeks 1-4: Foundations", title: "Arithmetic core concepts & ratios", focus: "QA", duration: "4 hrs" },
  { id: "w2", phase: "Weeks 1-4: Foundations", title: "Daily 2 RC passages (untimed accuracy)", focus: "VARC", duration: "3 hrs" },
  { id: "w3", phase: "Weeks 1-4: Foundations", title: "Basic seating arrangements & Venn diagrams", focus: "DILR", duration: "3 hrs" },
  { id: "w4", phase: "Weeks 5-8: Practice", title: "Algebra, logs & quadratic problem sets", focus: "QA", duration: "5 hrs" },
  { id: "w5", phase: "Weeks 5-8: Practice", title: "Timed DILR sets (2 sets per 40 min)", focus: "DILR", duration: "4 hrs" },
  { id: "w6", phase: "Weeks 5-8: Practice", title: "Para-jumbles & summary drills", focus: "VARC", duration: "3 hrs" },
  { id: "w7", phase: "Weeks 9-12: Mock Sprint", title: "Full-length CBT Mock + error log review", focus: "ALL", duration: "5 hrs" },
  { id: "w8", phase: "Weeks 9-12: Mock Sprint", title: "Sectional weakness revision from Analytics", focus: "ALL", duration: "4 hrs" },
  { id: "w9", phase: "Weeks 9-12: Mock Sprint", title: "Previous year CAT slot paper analysis", focus: "ALL", duration: "5 hrs" },
];

export default function StudyPlanPage() {
  const [done, setDone] = useState<Record<string, boolean>>({});

  useEffect(() => {
    try {
      const saved = localStorage.getItem("catprep_study_plan");
      if (saved) setDone(JSON.parse(saved));
    } catch {
      // Ignore storage errors
    }
  }, []);

  const toggleTask = (id: string) => {
    setDone((prev) => {
      const next = { ...prev, [id]: !prev[id] };
      try {
        localStorage.setItem("catprep_study_plan", JSON.stringify(next));
      } catch {
        // Ignore storage errors
      }
      return next;
    });
  };

  const completed = TASKS.filter((t) => done[t.id]).length;
  const pct = Math.round((completed / TASKS.length) * 100);
  const phases = Array.from(new Set(TASKS.map((t) => t.phase)));

  return (
    <div className="min-h-screen bg-[#0b0d14] text-gray-100">
      <header className="sticky top-0 z-20 border-b border-gray-800 bg-[#0b0d14]/95 backdrop-blur">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-3">
          <Link href="/" className="flex items-center gap-2 text-lg font-bold tracking-tight">
            <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-teal-500/20 text-teal-400">+</span>
            <span>CATPrep Pro</span>
            <span className="hidden rounded bg-gray-800 px-2 py-0.5 text-xs font-medium text-teal-400 sm:inline">Study Plan</span>
          </Link>
          <div className="flex items-center gap-3">
            <Link href="/analytics" className="text-xs font-medium text-gray-300 hover:text-white">Analytics</Link>
            <Link href="/mocks" className="rounded-lg bg-teal-400 px-3 py-1.5 text-xs font-semibold text-[#0b0d14] hover:bg-teal-300">Take Mock</Link>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-5xl space-y-6 px-4 py-8">
        <div className="rounded-2xl border border-gray-800 bg-[#111522] p-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <h1 className="text-3xl font-bold text-white">12-Week CAT Roadmap</h1>
              <p className="mt-1 text-sm text-gray-400">Check off milestones as you progress toward test day.</p>
            </div>
            <div className="text-right">
              <p className="text-2xl font-bold text-teal-400">{pct}%</p>
              <p className="text-xs text-gray-400">{completed} of {TASKS.length} completed</p>
            </div>
          </div>
          <div className="mt-4 h-2.5 w-full overflow-hidden rounded-full bg-gray-800">
            <div className="h-full rounded-full bg-teal-400 transition-all" style={{ width: `${pct}%` }} />
          </div>
        </div>

        <div className="space-y-5">
          {phases.map((phase) => (
            <section key={phase} className="rounded-2xl border border-gray-800 bg-[#111522] p-6">
              <h2 className="text-lg font-semibold text-white">{phase}</h2>
              <div className="mt-4 space-y-3">
                {TASKS.filter((t) => t.phase === phase).map((task) => {
                  const isDone = Boolean(done[task.id]);
                  return (
                    <button
                      key={task.id}
                      type="button"
                      onClick={() => toggleTask(task.id)}
                      className={`flex w-full items-center justify-between gap-4 rounded-xl border px-4 py-3 text-left transition ${
                        isDone
                          ? "border-teal-500/50 bg-teal-500/10 text-gray-300"
                          : "border-gray-800 bg-[#0b0d14] text-white hover:border-gray-600"
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <span
                          className={`flex h-5 w-5 shrink-0 items-center justify-center rounded border text-xs font-bold ${
                            isDone ? "border-teal-400 bg-teal-400 text-[#0b0d14]" : "border-gray-600"
                          }`}
                        >
                          {isDone ? "✓" : ""}
                        </span>
                        <span className={isDone ? "line-through text-gray-400" : ""}>{task.title}</span>
                      </div>
                      <div className="flex shrink-0 items-center gap-2 text-xs">
                        <span className="rounded bg-gray-800 px-2 py-0.5 text-teal-400">{task.focus}</span>
                        <span className="text-gray-400">{task.duration}</span>
                      </div>
                    </button>
                  );
                })}
              </div>
            </section>
          ))}
        </div>
      </main>
    </div>
  );
}
