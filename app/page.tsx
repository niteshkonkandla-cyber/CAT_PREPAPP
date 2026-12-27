import Link from 'next/link';
export default function HomePage() {
  return (
    <div className="min-h-screen bg-[#0a0f1d] text-white font-sans selection:bg-teal-500 selection:text-slate-950">
      {/* Top Navbar */}
      <nav className="sticky top-0 z-50 bg-[#0a0f1d]/80 backdrop-blur-md border-b border-white/10">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2.5 group">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-teal-500 text-slate-950 font-black text-xl shadow-lg shadow-teal-500/20">
              +
            </span>
            <span className="text-xl font-bold tracking-tight text-white">CATPrep Pro</span>
          </Link>
          <div className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-400">
            <Link href="/courses" className="hover:text-teal-400 transition-colors">Courses</Link>
            <Link href="/mocks" className="hover:text-teal-400 transition-colors">Mock Tests</Link>
            <Link href="/study-plan" className="hover:text-teal-400 transition-colors">Study Plan</Link>
            <Link href="/analytics" className="hover:text-teal-400 transition-colors">Analytics</Link>
          </div>
          <div className="flex items-center gap-4">
            <Link href="/login" className="text-sm font-medium text-slate-400 hover:text-white transition-colors">
              Sign In
            </Link>
            <Link
              href="/register"
              className="inline-flex items-center justify-center rounded-lg bg-teal-500 px-5 py-2.5 text-sm font-bold text-slate-950 shadow-lg shadow-teal-500/25 hover:bg-teal-400 transition-all hover:scale-105"
            >
              Start Free Trial →
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#0a0f1d] via-[#111c30] to-[#0a0f1d] py-20 md:py-28 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 space-y-8">
            <div className="inline-flex items-center gap-2.5 rounded-full bg-teal-500/10 border border-teal-500/30 px-4 py-1.5 text-xs font-semibold text-teal-400">
              <span className="h-2 w-2 rounded-full bg-teal-400 animate-pulse" />
              AI-Driven IIM Admission Preparation
            </div>
            <h1 className="text-5xl sm:text-6xl font-extrabold tracking-tight text-white leading-[1.08]">
              Master the CAT with <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-400 to-cyan-300">AI-Driven Precision.</span>
            </h1>
            <p className="text-lg text-slate-400 leading-relaxed max-w-2xl">
              Adaptive practice modules, full-length mock tests, and deep analytical feedback engineered for 99+ percentile IIM targets.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                href="/modules"
                className="inline-flex items-center justify-center rounded-xl bg-teal-500 px-7 py-4 text-base font-bold text-slate-950 shadow-xl shadow-teal-500/25 hover:bg-teal-400 transition-all hover:scale-105"
              >
                Start Free Trial →
              </Link>
              <Link
                href="/modules"
                className="inline-flex items-center justify-center rounded-xl border border-white/10 bg-white/5 backdrop-blur-md px-7 py-4 text-base font-semibold text-white hover:bg-white/10 transition-all"
              >
                Explore Modules
              </Link>
            </div>
          </div>

          {/* Right Holographic Dashboard Mock */}
          <div className="lg:col-span-5 relative">
            <div className="relative rounded-2xl bg-slate-900/60 backdrop-blur-xl border border-white/10 p-6 shadow-2xl space-y-6">
              <div className="flex items-center justify-between border-b border-white/10 pb-4">
                <span className="text-xs font-bold tracking-wider text-slate-400 uppercase">Live Diagnostic Score</span>
                <span className="inline-flex items-center rounded-full bg-teal-500/15 border border-teal-500/30 px-3 py-1 text-xs font-bold text-teal-400">
                  98th Percentile Target
                </span>
              </div>

              {/* Metric Grid */}
              <div className="grid grid-cols-2 gap-4">
                <div className="rounded-xl bg-slate-800/60 border border-white/5 p-4 space-y-1">
                  <div className="text-xs text-slate-400">Predicted Percentile</div>
                  <div className="text-2xl font-black text-cyan-400">99.4</div>
                </div>
                <div className="rounded-xl bg-slate-800/60 border border-white/5 p-4 space-y-1">
                  <div className="text-xs text-slate-400">Target Raw Score</div>
                  <div className="text-2xl font-black text-white">42/66</div>
                </div>
              </div>

              {/* Interactive CBT Preview Card */}
              <div className="rounded-xl bg-gradient-to-r from-teal-900/20 to-cyan-900/20 border border-teal-500/30 p-5 space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="text-xs font-bold text-white uppercase tracking-wider">Interactive CBT Mock Test Preview</h4>
                    <p className="text-[11px] text-slate-400 mt-0.5">Real-time adaptive question bank & timer</p>
                  </div>
                  <span className="h-3 w-3 rounded-full bg-teal-400 shadow-sm shadow-teal-400" />
                </div>

                <div className="grid grid-cols-3 gap-2 pt-2">
                  <div className="rounded-lg bg-slate-900/80 border border-white/10 p-3 text-center space-y-1">
                    <span className="text-2xl">∑</span>
                    <div className="text-[11px] font-semibold text-slate-300">QA</div>
                  </div>
                  <div className="rounded-lg bg-slate-900/80 border border-white/10 p-3 text-center space-y-1">
                    <span className="text-2xl">📊</span>
                    <div className="text-[11px] font-semibold text-slate-300">DILR</div>
                  </div>
                  <div className="rounded-lg bg-slate-900/80 border border-white/10 p-3 text-center space-y-1">
                    <span className="text-2xl">📖</span>
                    <div className="text-[11px] font-semibold text-slate-300">VARC</div>
                  </div>
                </div>
              </div>

              {/* Progress Footer */}
              <div className="space-y-2">
                <div className="flex items-center justify-between text-xs text-slate-400">
                  <span>Overall Syllabus Progress</span>
                  <span className="text-teal-400 font-bold">84%</span>
                </div>
                <div className="w-full bg-slate-800 h-2 rounded-full overflow-hidden">
                  <div className="bg-gradient-to-r from-teal-500 to-cyan-400 h-full rounded-full w-[84%]" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Modules Grid */}
      <section className="max-w-7xl mx-auto px-6 py-20 space-y-10">
        <div className="flex items-end justify-between">
          <div>
            <span className="text-xs font-bold text-teal-400 uppercase tracking-wider">Comprehensive Modules</span>
            <h2 className="text-3xl font-extrabold text-white mt-1">Study Modules</h2>
          </div>
          <Link href="/modules" className="text-sm font-semibold text-teal-400 hover:text-teal-300">
            View All Drills →
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* QA Card */}
          <div className="group rounded-2xl bg-slate-900/50 backdrop-blur-md border border-white/10 p-8 space-y-5 hover:border-teal-500/50 transition-all duration-300 hover:-translate-y-1">
            <div className="flex items-center gap-4">
              <div className="h-12 w-12 rounded-xl bg-teal-500/10 border border-teal-500/30 text-teal-400 flex items-center justify-center text-xl font-bold">
                ∑
              </div>
              <div>
                <h3 className="text-lg font-bold text-white">Quantitative Aptitude</h3>
                <p className="text-xs text-slate-400 mt-1">Arithmetic, Algebra & Number Systems</p>
              </div>
            </div>
            <p className="text-sm text-slate-300 leading-relaxed">
              Step-by-step shortcuts, speed math drills, and adaptive difficulty engines designed for accuracy under pressure.
            </p>
            <div className="space-y-2 pt-2">
              <div className="flex justify-between text-xs font-medium">
                <span className="text-slate-400">Completion</span>
                <span className="text-teal-400">76%</span>
              </div>
              <div className="w-full bg-slate-800 h-2 rounded-full overflow-hidden">
                <div className="bg-teal-500 h-full rounded-full w-[76%]" />
              </div>
            </div>
          </div>

          {/* DILR Card */}
          <div className="group rounded-2xl bg-slate-900/50 backdrop-blur-md border border-white/10 p-8 space-y-5 hover:border-teal-500/50 transition-all duration-300 hover:-translate-y-1">
            <div className="flex items-center gap-4">
              <div className="h-12 w-12 rounded-xl bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 flex items-center justify-center text-xl font-bold">
                📊
              </div>
              <div>
                <h3 className="text-lg font-bold text-white">DILR</h3>
                <p className="text-xs text-slate-400 mt-1">Caselets, Games & Tournaments</p>
              </div>
            </div>
            <p className="text-sm text-slate-300 leading-relaxed">
              Build puzzle-solving speed with structured data sets, logical arrangements, and timed practice challenges.
            </p>
            <div className="space-y-2 pt-2">
              <div className="flex justify-between text-xs font-medium">
                <span className="text-slate-400">Completion</span>
                <span className="text-cyan-400">82%</span>
              </div>
              <div className="w-full bg-slate-800 h-2 rounded-full overflow-hidden">
                <div className="bg-cyan-500 h-full rounded-full w-[82%]" />
              </div>
            </div>
          </div>

          {/* VARC Card */}
          <div className="group rounded-2xl bg-slate-900/50 backdrop-blur-md border border-white/10 p-8 space-y-5 hover:border-teal-500/50 transition-all duration-300 hover:-translate-y-1">
            <div className="flex items-center gap-4">
              <div className="h-12 w-12 rounded-xl bg-purple-500/10 border border-purple-500/30 text-purple-400 flex items-center justify-center text-xl font-bold">
                📖
              </div>
              <div>
                <h3 className="text-lg font-bold text-white">VARC</h3>
                <p className="text-xs text-slate-400 mt-1">RCs, Para-jumbles & Summaries</p>
              </div>
            </div>
            <p className="text-sm text-slate-300 leading-relaxed">
              Master reading comprehension with thematic breakdowns, logical option elimination, and daily editorial drills.
            </p>
            <div className="space-y-2 pt-2">
              <div className="flex justify-between text-xs font-medium">
                <span className="text-slate-400">Completion</span>
                <span className="text-purple-400">90%</span>
              </div>
              <div className="w-full bg-slate-800 h-2 rounded-full overflow-hidden">
                <div className="bg-purple-500 h-full rounded-full w-[90%]" />
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
