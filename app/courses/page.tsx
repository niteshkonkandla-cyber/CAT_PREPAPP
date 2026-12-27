"use client";

import { useState } from "react";
import Link from "next/link";

type Course = {
  id: string;
  section: "QA" | "DILR" | "VARC";
  title: string;
  lessons: number;
  hours: string;
  level: string;
  summary: string;
};

const COURSES: Course[] = [
  { id: "qa-arith", section: "QA", title: "Arithmetic Mastery", lessons: 24, hours: "18h", level: "Core", summary: "Percentages, ratios, profit and loss, time-speed-distance, and mixtures." },
  { id: "qa-alg", section: "QA", title: "Algebra & Functions", lessons: 20, hours: "16h", level: "High Yield", summary: "Linear and quadratic equations, inequalities, logs, and sequences." },
  { id: "qa-geo", section: "QA", title: "Geometry & Mensuration", lessons: 18, hours: "14h", level: "Intermediate", summary: "Triangles, circles, coordinate geometry, polygons, and 3D solids." },
  { id: "dilr-arr", section: "DILR", title: "Arrangements & Puzzles", lessons: 16, hours: "14h", level: "Core", summary: "Linear, circular, matrix seating, scheduling, and constraint grids." },
  { id: "dilr-di", section: "DILR", title: "Charts, Tables & Caselets", lessons: 18, hours: "15h", level: "High Yield", summary: "Approximation speed math, stacked charts, spider graphs, and caselets." },
  { id: "varc-rc", section: "VARC", title: "Reading Comprehension Labs", lessons: 22, hours: "17h", level: "Core", summary: "Inference, main idea, tone, author argument, and elimination drills." },
  { id: "varc-va", section: "VARC", title: "Verbal Ability Sprint", lessons: 14, hours: "10h", level: "Intermediate", summary: "Para-jumbles, para-summaries, odd-one-out, and sentence insertion." },
];

export default function CoursesPage() {
  const [filter, setFilter] = useState<"ALL" | "QA" | "DILR" | "VARC">("ALL");
  const filtered = filter === "ALL" ? COURSES : COURSES.filter((c) => c.section === filter);

  return (
    <div className="min-h-screen bg-[#0b0d14] text-gray-100">
      <header className="sticky top-0 z-20 border-b border-gray-800 bg-[#0b0d14]/95 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
          <Link href="/" className="flex items-center gap-2 text-lg font-bold tracking-tight">
            <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-teal-500/20 text-teal-400">+</span>
            <span>CATPrep Pro</span>
            <span className="hidden rounded bg-gray-800 px-2 py-0.5 text-xs font-medium text-teal-400 sm:inline">Courses</span>
          </Link>
          <div className="flex items-center gap-3">
            <Link href="/study-plan" className="text-xs font-medium text-gray-300 hover:text-white">Study Plan</Link>
            <Link href="/mocks" className="rounded-lg bg-teal-400 px-3 py-1.5 text-xs font-semibold text-[#0b0d14] hover:bg-teal-300">Take Mock</Link>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 py-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold text-white">Structured CAT Courses</h1>
            <p className="mt-1 text-sm text-gray-400">Section-wise tracks built for 99+ percentile readiness.</p>
          </div>
          <div className="flex gap-2">
            {(["ALL", "QA", "DILR", "VARC"] as const).map((sec) => (
              <button
                key={sec}
                type="button"
                onClick={() => setFilter(sec)}
                className={`rounded-lg border px-3 py-1.5 text-xs font-semibold transition ${
                  filter === sec
                    ? "border-teal-400 bg-teal-500/20 text-teal-300"
                    : "border-gray-700 bg-[#111522] text-gray-400 hover:text-white"
                }`}
              >
                {sec}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((course) => (
            <div key={course.id} className="flex flex-col justify-between rounded-2xl border border-gray-800 bg-[#111522] p-6">
              <div>
                <div className="flex items-center justify-between">
                  <span className="rounded bg-teal-500/15 px-2 py-0.5 text-xs font-semibold text-teal-400">{course.section}</span>
                  <span className="text-xs text-gray-400">{course.level}</span>
                </div>
                <h2 className="mt-3 text-lg font-semibold text-white">{course.title}</h2>
                <p className="mt-2 text-sm text-gray-400">{course.summary}</p>
              </div>
              <div className="mt-6 flex items-center justify-between border-t border-gray-800 pt-4 text-xs text-gray-400">
                <span>{course.lessons} lessons · {course.hours}</span>
                <Link href="/modules" className="font-semibold text-teal-400 hover:underline">Open Modules →</Link>
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}
