import Link from 'next/link';

export default function HomePage() {
  return (
    <div className="min-h-screen bg-white text-gray-900 font-sans">
      {/* Navbar */}
      <nav className="max-w-7xl mx-auto px-6 py-6 flex items-center justify-between border-b border-gray-100">
        <div className="flex items-center gap-8">
          <span className="text-xl font-bold tracking-tight text-gray-900">CATPrep Pro</span>
          <div className="hidden md:flex items-center gap-6 text-sm font-medium text-gray-600">
            <Link href="/courses" className="hover:text-gray-900">Courses</Link>
            <Link href="/mocks" className="hover:text-gray-900">Mock Tests</Link>
            <Link href="/study-plan" className="hover:text-gray-900">Study Plan</Link>
            <Link href="/resources" className="hover:text-gray-900">Resources</Link>
          </div>
        </div>
        <div className="flex items-center gap-4">
          <Link href="/login" className="text-sm font-medium text-gray-600 hover:text-gray-900">Sign In</Link>
          <Link href="/register" className="inline-flex items-center justify-center rounded-lg bg-teal-600 px-4 py-2 text-sm font-medium text-white shadow-sm hover:bg-teal-700">
            Start Free Trial →
          </Link>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-6 py-16 md:py-24 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <div className="space-y-6">
          <span className="inline-flex items-center rounded-full bg-teal-50 px-3.5 py-1 text-xs font-semibold text-teal-700">
            Personalized IIM admission prep
          </span>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-gray-900 leading-tight">
            Master the CAT with AI-driven precision.
          </h1>
          <p className="text-lg text-gray-600 leading-relaxed max-w-xl">
            Adaptive practice modules, full-length mock tests, and deep analytical feedback tailored to your target IIM scores.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 pt-2">
            <Link href="/register" className="inline-flex items-center justify-center rounded-lg bg-teal-600 px-7 py-3 text-base font-semibold text-white shadow-sm hover:bg-teal-700">
              Start Free Trial
            </Link>
            <Link href="/modules" className="inline-flex items-center justify-center rounded-lg border border-gray-200 px-7 py-3 text-base font-semibold text-gray-700 hover:bg-gray-50">
              Explore Modules
            </Link>
          </div>
        </div>

        <div className="bg-gray-50 border border-gray-100 rounded-2xl p-8 space-y-6">
          <div className="flex items-center justify-between border-b border-gray-200 pb-4">
            <h3 className="font-semibold text-gray-900">Live Diagnostic Score</h3>
            <span className="text-xs font-medium text-teal-700 bg-teal-50 px-2.5 py-1 rounded-full">98th Percentile Target</span>
          </div>
          <div className="grid grid-cols-3 gap-4 text-center">
            <div className="p-4 rounded-xl bg-white border border-gray-100">
              <span className="block text-2xl font-bold text-gray-900">99.4</span>
              <span className="text-xs text-gray-500">Predicted Percentile</span>
            </div>
            <div className="p-4 rounded-xl bg-white border border-gray-100">
              <span className="block text-2xl font-bold text-gray-900">42/66</span>
              <span className="text-xs text-gray-500">Target Raw Score</span>
            </div>
            <div className="p-4 rounded-xl bg-white border border-gray-100">
              <span className="block text-2xl font-bold text-gray-900">140</span>
              <span className="text-xs text-gray-500">Mocks Available</span>
            </div>
          </div>
        </div>
      </section>

      {/* Modules Grid */}
      <section className="bg-gray-50 py-20 border-y border-gray-100">
        <div className="max-w-7xl mx-auto px-6 space-y-12">
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <h2 className="text-3xl font-bold tracking-tight text-gray-900">Comprehensive study modules</h2>
            <p className="text-gray-600">Structured lessons for every section of the exam.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-xl border border-gray-100 shadow-sm space-y-3">
              <h3 className="text-xl font-semibold text-gray-900">Quantitative Aptitude</h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                Arithmetic, Algebra, Geometry, and Number Systems with step-by-step shortcuts and adaptive drills.
              </p>
            </div>
            <div className="bg-white p-8 rounded-xl border border-gray-100 shadow-sm space-y-3">
              <h3 className="text-xl font-semibold text-gray-900">DILR</h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                Data Interpretation and Logical Reasoning caselets designed to build puzzle-solving speed and accuracy.
              </p>
            </div>
            <div className="bg-white p-8 rounded-xl border border-gray-100 shadow-sm space-y-3">
              <h3 className="text-xl font-semibold text-gray-900">VARC</h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                Reading Comprehension and Verbal Ability exercises with detailed thematic breakdowns and answer keys.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
