"use client";

import { useEffect, useState , useRef} from "react";
import Link from "next/link";

type Section = "QA" | "DILR" | "VARC";

type Question = {
  id: number;
  section: Section;
  prompt: string;
  options: string[];
  correctIndex: number;
  explanation: string;
};

const QUESTIONS: Question[] = [
  {
    id: 1,
    section: "QA",
    prompt:
      "A shopkeeper marks up a product by 40% above its cost price and then offers a 25% discount. What is his net profit or loss percentage?",
    options: ["5% Profit", "5% Loss", "10% Profit", "15% Profit"],
    correctIndex: 0,
    explanation:
      "Let CP = 100. Marked Price = 140. After a 25% discount, SP = 140 × 0.75 = 105. Net profit = 5%.",
  },
  {
    id: 2,
    section: "QA",
    prompt:
      "If log₂(x) + log₂(x - 2) = 3, what is the value of x (given x > 2)?",
    options: ["2", "4", "6", "8"],
    correctIndex: 1,
    explanation:
      "log₂(x(x - 2)) = 3 ⇒ x(x - 2) = 8 ⇒ x² - 2x - 8 = 0 ⇒ (x - 4)(x + 2) = 0. Since x > 2, x = 4.",
  },
  {
    id: 3,
    section: "QA",
    prompt:
      "Pipe A fills a tank in 12 hours and Pipe B fills it in 18 hours. If both are opened together, how long will they take to fill the tank?",
    options: ["6 hours", "7.2 hours", "7.5 hours", "8 hours"],
    correctIndex: 1,
    explanation:
      "Combined rate = 1/12 + 1/18 = 5/36 tank/hour. Total time = 36/5 = 7.2 hours.",
  },
  {
    id: 4,
    section: "DILR",
    prompt:
      "Five friends (A, B, C, D, E) sit in a row facing north. A sits to the immediate left of B. C sits at one of the ends. D sits between B and E. If C is at the left end, who sits in the exact middle?",
    options: ["A", "B", "D", "E"],
    correctIndex: 1,
    explanation:
      "Since C is at the left end and A is immediately left of B, with D between B and E, the arrangement is C - A - B - D - E. B sits in the middle.",
  },
  {
    id: 5,
    section: "DILR",
    prompt:
      "A company's revenue grew from ₹200 Cr in 2024 to ₹250 Cr in 2025, and to ₹325 Cr in 2026. In which year was the percentage growth higher, and by how many percentage points?",
    options: [
      "2025, by 5 pp",
      "2026, by 5 pp",
      "2026, by 10 pp",
      "Equal in both years",
    ],
    correctIndex: 1,
    explanation:
      "2025 growth = (50/200) × 100 = 25%. 2026 growth = (75/250) × 100 = 30%. 2026 is higher by 5 percentage points.",
  },
  {
    id: 6,
    section: "VARC",
    prompt:
      "Choose the best summary of: 'While automation displaces repetitive clerical tasks, historical waves of technological change suggest it ultimately reallocates labor toward higher-judgment roles—provided education systems adapt quickly enough.'",
    options: [
      "Automation will permanently eliminate most white-collar jobs.",
      "Education systems are failing to keep up with modern technology.",
      "Automation shifts rather than solely destroys jobs, contingent on timely educational adaptation.",
      "Historical trends prove technology never causes unemployment.",
    ],
    correctIndex: 2,
    explanation:
      "Option 3 captures both parts of the statement: the reallocation of labor toward higher-judgment roles and the condition that education systems adapt.",
  },
  {
    id: 7,
    section: "VARC",
    prompt:
      "Select the word that best completes the sentence: 'The CEO’s remarks were deliberately _______, leaving analysts unsure whether the firm planned to expand or divest.'",
    options: ["ambiguous", "lucid", "categorical", "belligerent"],
    correctIndex: 0,
    explanation:
      "'Ambiguous' means open to more than one interpretation, which matches analysts being unsure of the firm's direction.",
  },
  {
    id: 8,
    section: "VARC",
    prompt:
      "Which sentence is grammatically the most concise and correct?",
    options: [
      "Neither the manager nor the analysts were aware of the revision.",
      "Neither the manager nor the analysts was aware of the revision.",
      "Neither the manager or the analysts were aware of the revision.",
      "Neither the manager nor the analysts has been aware of the revision.",
    ],
    correctIndex: 0,
    explanation:
      "With 'neither...nor', the verb agrees with the nearer subject ('analysts' is plural, so 'were' is correct).",
  },
];

export default function MocksPage() {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [marked, setMarked] = useState<Record<number, boolean>>({});
  const [visited, setVisited] = useState<Record<number, boolean>>({ 0: true });
  const [timeLeft, setTimeLeft] = useState(40 * 60); // 40 minutes
  const [submitted, setSubmitted] = useState(false); const [savedToAnalytics, setSavedToAnalytics] = useState(false); const hasSavedRef = useRef(false);

  useEffect(() => {
    if (submitted) return;
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          setSubmitted(true);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [submitted]); useEffect(() => { if (!submitted || hasSavedRef.current) return; hasSavedRef.current = true; const sectionScore = (sec: Section) => { let score = 0; QUESTIONS.forEach((q, idx) => { if (q.section === sec && answers[idx] !== undefined) { score += answers[idx] === q.correctIndex ? 3 : -1; } }); return Math.max(0, score); }; const correct = QUESTIONS.filter((q, idx) => answers[idx] === q.correctIndex).length; const wrong = QUESTIONS.filter((q, idx) => answers[idx] !== undefined && answers[idx] !== q.correctIndex).length; const acc = correct + wrong > 0 ? Math.round((correct / (correct + wrong)) * 100) : 0; const today = new Date().toLocaleDateString("en-US", { month: "short", day: "2-digit" }); try { const raw = localStorage.getItem("catprep_mocks"); const parsed = raw ? JSON.parse(raw) : []; const base = Array.isArray(parsed) ? parsed : []; const nextEntry = { id: Date.now(), name: `CBT Mini ${base.length + 1}`, date: today, qa: sectionScore("QA"), dilr: sectionScore("DILR"), varc: sectionScore("VARC"), accuracy: acc }; localStorage.setItem("catprep_mocks", JSON.stringify([...base, nextEntry])); setSavedToAnalytics(true); } catch {} }, [submitted, answers]);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
  };

  const goToQuestion = (idx: number) => {
    setCurrentIdx(idx);
    setVisited((prev) => ({ ...prev, [idx]: true }));
  };

  const selectOption = (qIdx: number, optIdx: number) => {
    setAnswers((prev) => ({ ...prev, [qIdx]: optIdx }));
  };

  const clearResponse = () => {
    setAnswers((prev) => {
      const next = { ...prev };
      delete next[currentIdx];
      return next;
    });
  };

  const toggleMark = () => {
    setMarked((prev) => ({ ...prev, [currentIdx]: !prev[currentIdx] }));
  };

  const resetTest = () => {
    setCurrentIdx(0);
    setAnswers({});
    setMarked({});
    setVisited({ 0: true });
    setTimeLeft(40 * 60);
    setSubmitted(false); hasSavedRef.current = false; setSavedToAnalytics(false);
  };

  const currentQuestion = QUESTIONS[currentIdx];

  // Calculate score (+3 correct, -1 wrong)
  const correctCount = QUESTIONS.filter(
    (q, idx) => answers[idx] === q.correctIndex
  ).length;
  const wrongCount = QUESTIONS.filter(
    (q, idx) => answers[idx] !== undefined && answers[idx] !== q.correctIndex
  ).length;
  const unattemptedCount = QUESTIONS.length - correctCount - wrongCount;
  const totalScore = correctCount * 3 - wrongCount;
  const maxScore = QUESTIONS.length * 3;
  const accuracy =
    correctCount + wrongCount > 0
      ? Math.round((correctCount / (correctCount + wrongCount)) * 100)
      : 0;

  return (
    <div className="min-h-screen bg-[#0b0d14] text-gray-100">
      {/* Top Bar */}
      <header className="sticky top-0 z-20 border-b border-gray-800 bg-[#0b0d14]/95 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
          <Link
            href="/"
            className="flex items-center gap-2 text-lg font-bold tracking-tight"
          >
            <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-teal-500/20 text-teal-400">
              +
            </span>
            <span>CATPrep Pro</span>
            <span className="hidden rounded bg-gray-800 px-2 py-0.5 text-xs font-medium text-teal-400 sm:inline">
              CBT Mock
            </span>
          </Link> <nav className="hidden md:flex items-center gap-4 text-xs font-medium text-gray-300"><Link href="/courses" className="hover:text-teal-400 transition">Courses</Link><Link href="/study-plan" className="hover:text-teal-400 transition">Study Plan</Link><Link href="/analytics" className="hover:text-teal-400 transition">Analytics</Link><Link href="/modules" className="hover:text-teal-400 transition">Modules</Link></nav>

          <div className="flex items-center gap-4">
            <div className="rounded-lg border border-gray-700 bg-[#111522] px-3 py-1.5 text-sm font-mono font-semibold text-teal-300">
              Time Left: {formatTime(timeLeft)}
            </div>
            {!submitted ? (
              <button
                type="button"
                onClick={() => setSubmitted(true)}
                className="rounded-lg bg-teal-400 px-4 py-1.5 text-sm font-semibold text-[#0b0d14] transition hover:bg-teal-300"
              >
                Submit Test
              </button>
            ) : (
              <button
                type="button"
                onClick={resetTest}
                className="rounded-lg border border-gray-700 bg-[#111522] px-4 py-1.5 text-sm font-medium text-gray-200 transition hover:bg-gray-800"
              >
                Retake Mock
              </button>
            )}
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 py-6">
        {!submitted ? (
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-4">
            {/* Question Area */}
            <div className="rounded-2xl border border-gray-800 bg-[#111522] p-6 lg:col-span-3">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-gray-800 pb-4">
                <div className="flex items-center gap-2">
                  <span className="rounded-md bg-teal-500/15 px-2.5 py-1 text-xs font-semibold text-teal-400">
                    {currentQuestion.section}
                  </span>
                  <span className="text-sm font-medium text-gray-400">
                    Question {currentIdx + 1} of {QUESTIONS.length}
                  </span>
                </div>
                <span className="text-xs text-gray-400">
                  Marking: <strong className="text-emerald-400">+3</strong> /{" "}
                  <strong className="text-rose-400">-1</strong>
                </span>
              </div>

              <p className="mt-5 text-base leading-relaxed text-white">
                {currentQuestion.prompt}
              </p>

              <div className="mt-6 space-y-3">
                {currentQuestion.options.map((option, optIdx) => {
                  const isSelected = answers[currentIdx] === optIdx;
                  return (
                    <button
                      key={optIdx}
                      type="button"
                      onClick={() => selectOption(currentIdx, optIdx)}
                      className={`flex w-full items-center gap-3 rounded-xl border px-4 py-3 text-left text-sm transition ${
                        isSelected
                          ? "border-teal-400 bg-teal-500/15 text-white"
                          : "border-gray-800 bg-[#0b0d14] text-gray-300 hover:border-gray-600"
                      }`}
                    >
                      <span
                        className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full border text-xs font-semibold ${
                          isSelected
                            ? "border-teal-400 bg-teal-400 text-[#0b0d14]"
                            : "border-gray-600 text-gray-400"
                        }`}
                      >
                        {String.fromCharCode(65 + optIdx)}
                      </span>
                      <span>{option}</span>
                    </button>
                  );
                })}
              </div>

              {/* Action Buttons */}
              <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-gray-800 pt-5">
                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={toggleMark}
                    className={`rounded-lg border px-3.5 py-2 text-xs font-medium transition ${
                      marked[currentIdx]
                        ? "border-purple-400 bg-purple-500/20 text-purple-300"
                        : "border-gray-700 bg-[#0b0d14] text-gray-300 hover:bg-gray-800"
                    }`}
                  >
                    {marked[currentIdx] ? "Unmark Review" : "Mark for Review"}
                  </button>
                  <button
                    type="button"
                    onClick={clearResponse}
                    className="rounded-lg border border-gray-700 bg-[#0b0d14] px-3.5 py-2 text-xs font-medium text-gray-300 transition hover:bg-gray-800"
                  >
                    Clear Response
                  </button>
                </div>

                <div className="flex gap-2">
                  <button
                    type="button"
                    disabled={currentIdx === 0}
                    onClick={() => goToQuestion(currentIdx - 1)}
                    className="rounded-lg border border-gray-700 bg-[#0b0d14] px-4 py-2 text-xs font-medium text-gray-200 transition hover:bg-gray-800 disabled:opacity-40"
                  >
                    ← Previous
                  </button>
                  <button
                    type="button"
                    disabled={currentIdx === QUESTIONS.length - 1}
                    onClick={() => goToQuestion(currentIdx + 1)}
                    className="rounded-lg bg-teal-400 px-4 py-2 text-xs font-semibold text-[#0b0d14] transition hover:bg-teal-300 disabled:opacity-40"
                  >
                    Save & Next →
                  </button>
                </div>
              </div>
            </div>

            {/* Question Palette */}
            <aside className="rounded-2xl border border-gray-800 bg-[#111522] p-5">
              <h2 className="text-sm font-semibold text-white">
                Question Palette
              </h2>
              <div className="mt-4 grid grid-cols-4 gap-2">
                {QUESTIONS.map((q, idx) => {
                  const isCurrent = idx === currentIdx;
                  const isAnswered = answers[idx] !== undefined;
                  const isMarked = marked[idx];
                  const isVisited = visited[idx];

                  let style = "border-gray-700 bg-[#0b0d14] text-gray-400";
                  if (isMarked) {
                    style =
                      "border-purple-400 bg-purple-500/20 text-purple-300";
                  } else if (isAnswered) {
                    style =
                      "border-emerald-500 bg-emerald-500/20 text-emerald-300";
                  } else if (isVisited) {
                    style = "border-amber-500/70 bg-amber-500/15 text-amber-300";
                  }

                  return (
                    <button
                      key={q.id}
                      type="button"
                      onClick={() => goToQuestion(idx)}
                      className={`h-10 rounded-lg border text-xs font-semibold transition ${style} ${
                        isCurrent ? "ring-2 ring-teal-400" : ""
                      }`}
                    >
                      {idx + 1}
                    </button>
                  );
                })}
              </div>

              <div className="mt-6 space-y-2 border-t border-gray-800 pt-4 text-xs text-gray-400">
                <div className="flex items-center gap-2">
                  <span className="h-3 w-3 rounded bg-emerald-500/40 border border-emerald-500" />
                  Answered
                </div>
                <div className="flex items-center gap-2">
                  <span className="h-3 w-3 rounded bg-purple-500/40 border border-purple-400" />
                  Marked for Review
                </div>
                <div className="flex items-center gap-2">
                  <span className="h-3 w-3 rounded bg-amber-500/30 border border-amber-500/70" />
                  Visited, Not Answered
                </div>
                <div className="flex items-center gap-2">
                  <span className="h-3 w-3 rounded bg-[#0b0d14] border border-gray-700" />
                  Not Visited
                </div>
              </div>
            </aside>
          </div>
        ) : (
          /* Scorecard & Solutions */
          <div className="space-y-6">
            <div className="rounded-2xl border border-gray-800 bg-[#111522] p-6">
              <h1 className="text-2xl font-bold text-white">Mock Scorecard</h1>
              <p className="mt-1 text-sm text-gray-400">
                Review your performance and detailed explanations below.
              </p> <div className="mt-3 flex flex-wrap items-center gap-3">{savedToAnalytics && (<span className="rounded-full bg-teal-500/15 px-3 py-1 text-xs font-medium text-teal-400">Saved to Analytics</span>)}<Link href="/analytics" className="rounded-lg bg-teal-500 px-3 py-1.5 text-xs font-semibold text-gray-950 hover:bg-teal-400 transition">View in Analytics →</Link></div>

              <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-4">
                <div className="rounded-xl border border-gray-800 bg-[#0b0d14] p-4">
                  <p className="text-xs text-gray-400">Raw Score</p>
                  <p className="mt-1 text-2xl font-bold text-teal-400">
                    {totalScore} / {maxScore}
                  </p>
                </div>
                <div className="rounded-xl border border-gray-800 bg-[#0b0d14] p-4">
                  <p className="text-xs text-gray-400">Accuracy</p>
                  <p className="mt-1 text-2xl font-bold text-white">
                    {accuracy}%
                  </p>
                </div>
                <div className="rounded-xl border border-gray-800 bg-[#0b0d14] p-4">
                  <p className="text-xs text-gray-400">Correct / Wrong</p>
                  <p className="mt-1 text-2xl font-bold">
                    <span className="text-emerald-400">{correctCount}</span>
                    <span className="mx-1 text-gray-600">/</span>
                    <span className="text-rose-400">{wrongCount}</span>
                  </p>
                </div>
                <div className="rounded-xl border border-gray-800 bg-[#0b0d14] p-4">
                  <p className="text-xs text-gray-400">Unattempted</p>
                  <p className="mt-1 text-2xl font-bold text-gray-300">
                    {unattemptedCount}
                  </p>
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <h2 className="text-lg font-semibold text-white">
                Answer Key & Explanations
              </h2>
              {QUESTIONS.map((q, idx) => {
                const userAns = answers[idx];
                const isCorrect = userAns === q.correctIndex;
                return (
                  <div
                    key={q.id}
                    className="rounded-2xl border border-gray-800 bg-[#111522] p-5"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="rounded bg-gray-800 px-2 py-0.5 text-xs font-medium text-teal-400">
                        Q{idx + 1} · {q.section}
                      </span>
                      <span
                        className={`text-xs font-semibold ${
                          userAns === undefined
                            ? "text-gray-400"
                            : isCorrect
                            ? "text-emerald-400"
                            : "text-rose-400"
                        }`}
                      >
                        {userAns === undefined
                          ? "Unattempted (0)"
                          : isCorrect
                          ? "Correct (+3)"
                          : "Incorrect (-1)"}
                      </span>
                    </div>
                    <p className="mt-3 text-sm text-white">{q.prompt}</p>
                    <p className="mt-2 text-xs text-gray-400">
                      Your answer:{" "}
                      <span className="text-gray-200">
                        {userAns !== undefined
                          ? q.options[userAns]
                          : "Not answered"}
                      </span>{" "}
                      · Correct answer:{" "}
                      <span className="text-emerald-400">
                        {q.options[q.correctIndex]}
                      </span>
                    </p>
                    <p className="mt-2 rounded-lg border border-gray-800 bg-[#0b0d14] p-3 text-xs leading-relaxed text-gray-300">
                      {q.explanation}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
