"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

type MockEntry = {
  id: number;
  name: string;
  date: string;
  qa: number;
  dilr: number;
  varc: number;
  accuracy: number;
};

const DEFAULT_MOCKS: MockEntry[] = [
  { id: 1, name: "Diag Mock 1", date: "Dec 01", qa: 18, dilr: 15, varc: 24, accuracy: 68 },
  { id: 2, name: "SIMCAT 1", date: "Dec 08", qa: 22, dilr: 19, varc: 27, accuracy: 73 },
  { id: 3, name: "AIMCAT 2", date: "Dec 14", qa: 26, dilr: 22, varc: 30, accuracy: 77 },
  { id: 4, name: "SIMCAT 3", date: "Dec 20", qa: 29, dilr: 25, varc: 33, accuracy: 81 },
  { id: 5, name: "CAT Pro 4", date: "Dec 26", qa: 34, dilr: 28, varc: 36, accuracy: 85 },
];

function estimatePercentile(total: number): number {
  if (total >= 105) return 99.8;
  if (total >= 95) return 99.4;
  if (total >= 85) return 98.7;
  if (total >= 75) return 97.2;
  if (total >= 65) return 95.1;
  if (total >= 55) return 91.5;
  if (total >= 45) return 86.0;
  if (total >= 35) return 78.4;
  return Math.max(40, Math.round((total / 35) * 78 * 10) / 10);
}

export default function AnalyticsPage() {
  const [mocks, setMocks] = useState<MockEntry[]>(DEFAULT_MOCKS);
  const [name, setName] = useState("");
  const [qa, setQa] = useState("24");
  const [dilr, setDilr] = useState("21");
  const [varc, setVarc] = useState("30");
  const [accuracy, setAccuracy] = useState("78");

  useEffect(() => {
    try {
      const saved = localStorage.getItem("catprep_mocks");
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) {
          setMocks(parsed);
        }
      }
    } catch {
      // Ignore storage errors
    }
  }, []);

  const handleAddMock = (e: React.FormEvent) => {
    e.preventDefault();
    const qaNum = Math.max(0, Math.min(66, Number(qa) || 0));
    const dilrNum = Math.max(0, Math.min(60, Number(dilr) || 0));
    const varcNum = Math.max(0, Math.min(72, Number(varc) || 0));
    const accNum = Math.max(0, Math.min(100, Number(accuracy) || 0));
    const today = new Date().toLocaleDateString("en-US", { month: "short", day: "2-digit" });
    const next: MockEntry[] = [
      ...mocks,
      {
        id: Date.now(),
        name: name.trim() || `Mock ${mocks.length + 1}`,
        date: today,
        qa: qaNum,
        dilr: dilrNum,
        varc: varcNum,
        accuracy: accNum,
      },
    ];
    setMocks(next);
    try {
      localStorage.setItem("catprep_mocks", JSON.stringify(next));
    } catch {
      // Ignore storage errors
    }
    setName("");
  };

  const resetData = () => {
    setMocks(DEFAULT_MOCKS);
    try {
      localStorage.removeItem("catprep_mocks");
    } catch {
      // Ignore storage errors
    }
  };

  const totals = mocks.map((m) => m.qa + m.dilr + m.varc);
  const percentiles = totals.map(estimatePercentile);
  const latestTotal = totals[totals.length - 1] ?? 0;
  const latestPercentile = percentiles[percentiles.length - 1] ?? 0;
  const avgAccuracy = Math.round(
    mocks.reduce((sum, m) => sum + m.accuracy, 0) / Math.max(1, mocks.length)
  );
  const bestTotal = Math.max(...totals, 0);

  const avgQa = Math.round(mocks.reduce((s, m) => s + m.qa, 0) / Math.max(1, mocks.length));
  const avgDilr = Math.round(mocks.reduce((s, m) => s + m.dilr, 0) / Math.max(1, mocks.length));
  const avgVarc = Math.round(mocks.reduce((s, m) => s + m.varc, 0) / Math.max(1, mocks.length));

  const width = 620;
  const height = 220;
  const padX = 44;
  const padY = 24;
  const minP = Math.max(0, Math.floor((Math.min(...percentiles, 70) - 5) / 5) * 5);
  const maxP = 100;
  const rangeP = Math.max(1, maxP - minP);

  const points = percentiles.map((p, i) => {
    const x =
      percentiles.length === 1
        ? width / 2
        : padX + (i / (percentiles.length - 1)) * (width - padX * 2);
    const y = height - padY - ((p - minP) / rangeP) * (height - padY * 2);
    return { x, y, p, label: mocks[i].name };
  });

  const linePath = points
    .map((pt, i) => `${i === 0 ? "M" : "L"} ${pt.x.toFixed(1)} ${pt.y.toFixed(1)}`)
    .join(" ");

  const areaPath =
    points.length > 0
      ? `${linePath} L ${points[points.length - 1].x.toFixed(1)} ${(height - padY).toFixed(1)} L ${points[0].x.toFixed(1)} ${(height - padY).toFixed(1)} Z`
      : "";

  return (
    <div className="min-h-screen bg-[#0b0d14] text-gray-100">
      <header className="sticky top-0 z-20 border-b border-gray-800 bg-[#0b0d14]/95 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
          <Link href="/" className="flex items-center gap-2 text-lg font-bold tracking-tight">
            <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-teal-500/20 text-teal-400">
              +
            </span>
            <span>CATPrep Pro</span>
            <span className="hidden rounded bg-gray-800 px-2 py-0.5 text-xs font-medium text-teal-400 sm:inline">
              Analytics
            </span>
          </Link>
          <nav className="hidden md:flex items-center gap-4 text-xs font-medium text-gray-300"><Link href="/courses" className="hover:text-teal-400 transition">Courses</Link><Link href="/study-plan" className="hover:text-teal-400 transition">Study Plan</Link><Link href="/modules" className="hover:text-teal-400 transition">Modules</Link></nav>
          <div className="flex items-center gap-3">
            <Link
              href="/mocks"
              className="rounded-lg border border-gray-700 bg-[#111522] px-3 py-1.5 text-xs font-medium text-gray-200 transition hover:bg-gray-800"
            >
              Take Mock Test
            </Link>
            <Link
              href="/"
              className="rounded-lg bg-teal-400 px-3 py-1.5 text-xs font-semibold text-[#0b0d14] transition hover:bg-teal-300"
            >
              Dashboard
            </Link>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl space-y-6 px-4 py-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold text-white">Performance Analytics</h1>
            <p className="mt-1 text-sm text-gray-400">
              Track percentile trajectory, sectional averages, and accuracy across mocks.
            </p>
          </div>
          <button
            type="button"
            onClick={resetData}
            className="rounded-lg border border-gray-700 bg-[#111522] px-3 py-1.5 text-xs text-gray-300 transition hover:bg-gray-800"
          >
            Reset Sample Data
          </button>
        </div>

        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          <div className="rounded-2xl border border-gray-800 bg-[#111522] p-5">
            <p className="text-xs text-gray-400">Predicted Percentile</p>
            <p className="mt-2 text-3xl font-bold text-teal-400">{latestPercentile.toFixed(1)}</p>
            <p className="mt-1 text-xs text-emerald-400">Latest mock estimate</p>
          </div>
          <div className="rounded-2xl border border-gray-800 bg-[#111522] p-5">
            <p className="text-xs text-gray-400">Latest Raw Score</p>
            <p className="mt-2 text-3xl font-bold text-white">{latestTotal} / 198</p>
            <p className="mt-1 text-xs text-gray-400">QA + DILR + VARC</p>
          </div>
          <div className="rounded-2xl border border-gray-800 bg-[#111522] p-5">
            <p className="text-xs text-gray-400">Average Accuracy</p>
            <p className="mt-2 text-3xl font-bold text-indigo-400">{avgAccuracy}%</p>
            <p className="mt-1 text-xs text-gray-400">Across {mocks.length} mocks</p>
          </div>
          <div className="rounded-2xl border border-gray-800 bg-[#111522] p-5">
            <p className="text-xs text-gray-400">Personal Best</p>
            <p className="mt-2 text-3xl font-bold text-amber-400">{bestTotal}</p>
            <p className="mt-1 text-xs text-gray-400">Highest total score</p>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          <div className="rounded-2xl border border-gray-800 bg-[#111522] p-6 lg:col-span-2">
            <h2 className="text-lg font-semibold text-white">Percentile Progression</h2>
            <p className="text-xs text-gray-400">Estimated CAT percentile over your logged mocks</p>
            <div className="mt-4 overflow-x-auto">
              <svg viewBox={`0 0 ${width} ${height}`} className="w-full min-w-[420px]">
                <defs>
                  <linearGradient id="pctGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#2dd4bf" stopOpacity="0.35" />
                    <stop offset="100%" stopColor="#2dd4bf" stopOpacity="0.0" />
                  </linearGradient>
                </defs>
                {[0, 0.25, 0.5, 0.75, 1].map((t) => {
                  const y = height - padY - t * (height - padY * 2);
                  const val = Math.round(minP + t * rangeP);
                  return (
                    <g key={t}>
                      <line x1={padX} y1={y} x2={width - padX} y2={y} stroke="#1f2937" strokeDasharray="4 4" />
                      <text x={8} y={y + 4} fill="#9ca3af" fontSize="11">
                        {val}%
                      </text>
                    </g>
                  );
                })}
                {areaPath && <path d={areaPath} fill="url(#pctGrad)" />}
                {linePath && (
                  <path d={linePath} fill="none" stroke="#2dd4bf" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
                )}
                {points.map((pt, i) => (
                  <g key={i}>
                    <circle cx={pt.x} cy={pt.y} r="5" fill="#0b0d14" stroke="#2dd4bf" strokeWidth="2.5" />
                    <text x={pt.x} y={pt.y - 11} textAnchor="middle" fill="#e5e7eb" fontSize="10" fontWeight="600">
                      {pt.p.toFixed(1)}
                    </text>
                    <text x={pt.x} y={height - 6} textAnchor="middle" fill="#9ca3af" fontSize="10">
                      {pt.label.length > 9 ? `${pt.label.slice(0, 9)}..` : pt.label}
                    </text>
                  </g>
                ))}
              </svg>
            </div>
          </div>

          <div className="rounded-2xl border border-gray-800 bg-[#111522] p-6">
            <h2 className="text-lg font-semibold text-white">Sectional Averages</h2>
            <p className="text-xs text-gray-400">Mean raw score per section</p>
            <div className="mt-6 space-y-5">
              <div>
                <div className="mb-1.5 flex justify-between text-xs">
                  <span className="font-medium text-gray-300">Quant (QA)</span>
                  <span className="text-teal-400">{avgQa} / 66</span>
                </div>
                <div className="h-3 w-full overflow-hidden rounded-full bg-gray-800">
                  <div className="h-full rounded-full bg-teal-400 transition-all" style={{ width: `${Math.min(100, (avgQa / 66) * 100)}%` }} />
                </div>
              </div>
              <div>
                <div className="mb-1.5 flex justify-between text-xs">
                  <span className="font-medium text-gray-300">DILR</span>
                  <span className="text-indigo-400">{avgDilr} / 60</span>
                </div>
                <div className="h-3 w-full overflow-hidden rounded-full bg-gray-800">
                  <div className="h-full rounded-full bg-indigo-400 transition-all" style={{ width: `${Math.min(100, (avgDilr / 60) * 100)}%` }} />
                </div>
              </div>
              <div>
                <div className="mb-1.5 flex justify-between text-xs">
                  <span className="font-medium text-gray-300">VARC</span>
                  <span className="text-emerald-400">{avgVarc} / 72</span>
                </div>
                <div className="h-3 w-full overflow-hidden rounded-full bg-gray-800">
                  <div className="h-full rounded-full bg-emerald-400 transition-all" style={{ width: `${Math.min(100, (avgVarc / 72) * 100)}%` }} />
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          <form onSubmit={handleAddMock} className="rounded-2xl border border-gray-800 bg-[#111522] p-6 space-y-4">
            <h2 className="text-lg font-semibold text-white">Log New Mock</h2>
            <div>
              <label className="mb-1 block text-xs text-gray-400">Mock Name</label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. SIMCAT 5"
                className="w-full rounded-lg border border-gray-700 bg-[#0b0d14] px-3 py-2 text-sm text-white focus:border-teal-400 focus:outline-none"
              />
            </div>
            <div className="grid grid-cols-3 gap-2">
              <div>
                <label className="mb-1 block text-xs text-gray-400">QA</label>
                <input type="number" min={0} max={66} value={qa} onChange={(e) => setQa(e.target.value)} className="w-full rounded-lg border border-gray-700 bg-[#0b0d14] px-2.5 py-2 text-sm text-white focus:border-teal-400 focus:outline-none" />
              </div>
              <div>
                <label className="mb-1 block text-xs text-gray-400">DILR</label>
                <input type="number" min={0} max={60} value={dilr} onChange={(e) => setDilr(e.target.value)} className="w-full rounded-lg border border-gray-700 bg-[#0b0d14] px-2.5 py-2 text-sm text-white focus:border-teal-400 focus:outline-none" />
              </div>
              <div>
                <label className="mb-1 block text-xs text-gray-400">VARC</label>
                <input type="number" min={0} max={72} value={varc} onChange={(e) => setVarc(e.target.value)} className="w-full rounded-lg border border-gray-700 bg-[#0b0d14] px-2.5 py-2 text-sm text-white focus:border-teal-400 focus:outline-none" />
              </div>
            </div>
            <div>
              <label className="mb-1 block text-xs text-gray-400">Accuracy (%)</label>
              <input type="number" min={0} max={100} value={accuracy} onChange={(e) => setAccuracy(e.target.value)} className="w-full rounded-lg border border-gray-700 bg-[#0b0d14] px-3 py-2 text-sm text-white focus:border-teal-400 focus:outline-none" />
            </div>
            <button type="submit" className="w-full rounded-lg bg-teal-400 py-2.5 text-sm font-semibold text-[#0b0d14] transition hover:bg-teal-300">
              Add Mock Score
            </button>
          </form>

          <div className="rounded-2xl border border-gray-800 bg-[#111522] p-6 lg:col-span-2 overflow-x-auto">
            <h2 className="text-lg font-semibold text-white">Mock History</h2>
            <table className="mt-4 w-full min-w-[440px] text-left text-sm">
              <thead className="border-b border-gray-800 text-xs text-gray-400">
                <tr>
                  <th className="pb-2">Mock</th>
                  <th className="pb-2">QA</th>
                  <th className="pb-2">DILR</th>
                  <th className="pb-2">VARC</th>
                  <th className="pb-2">Total</th>
                  <th className="pb-2">Acc</th>
                  <th className="pb-2">Est. %ile</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-800/70">
                {mocks.map((m) => {
                  const tot = m.qa + m.dilr + m.varc;
                  return (
                    <tr key={m.id} className="text-gray-200">
                      <td className="py-2.5 font-medium text-white">{m.name}</td>
                      <td className="py-2.5">{m.qa}</td>
                      <td className="py-2.5">{m.dilr}</td>
                      <td className="py-2.5">{m.varc}</td>
                      <td className="py-2.5 font-semibold text-teal-400">{tot}</td>
                      <td className="py-2.5">{m.accuracy}%</td>
                      <td className="py-2.5 text-emerald-400">{estimatePercentile(tot).toFixed(1)}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </main>
    </div>
  );
}
/*   );
} */
