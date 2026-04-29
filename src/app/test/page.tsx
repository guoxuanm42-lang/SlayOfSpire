"use client";

import { useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { questions } from "@/config/questions";

export default function TestPage() {
  const router = useRouter();
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const answersRef = useRef<Record<number, number>>({});

  const total = questions.length;
  const answered = Object.keys(answers).length;
  const progress = Math.round((answered / total) * 100);
  const currentQ = questions[currentIndex] ?? null;

  const handleSelect = (value: number) => {
    if (!currentQ) return;
    const next = { ...answersRef.current, [currentQ.id]: value };
    answersRef.current = next;
    setAnswers(next);
    if (currentIndex < questions.length - 1) {
      setCurrentIndex(currentIndex + 1);
    } else {
      finish();
    }
  };

  const finish = () => {
    sessionStorage.setItem("cbti_data", JSON.stringify({ answers: answersRef.current }));
    router.push("/result");
  };

  return (
    <main className="archive-shell">
      <div className="noise" />
      <div className="scanlines" />

      <header className="archive-header">
        <div className="mx-auto flex max-w-[1180px] items-center justify-between gap-3 px-5 py-3">
          <button onClick={() => router.push("/")} className="archive-button">HOME</button>
          <div className="text-center">
            <div className="archive-kicker">CONFIDENTIAL ASSESSMENT TERMINAL</div>
            <div className="mt-1 text-xs text-[var(--muted)]">{currentIndex + 1} / {total}</div>
          </div>
          <div className="archive-button">{answered} ANSWERED</div>
        </div>
        <div className="archive-meter border-x-0">
          <span style={{ width: `${progress}%` }} />
        </div>
      </header>

      <div className="archive-wrap">
        <div className="archive-layout">
          <aside className="archive-toc">
            <div className="archive-toc-title">ANSWER GRID</div>
            <div className="grid grid-cols-5 gap-2">
              {questions.map((q, i) => {
                const done = q.id in answers;
                const cur = i === currentIndex;
                return done || cur ? (
                  <button
                    key={q.id}
                    onClick={() => setCurrentIndex(i)}
                    className={`border px-2 py-2 text-xs font-black transition ${
                      cur
                        ? "border-[var(--gold)] bg-[rgba(255,204,102,.08)] text-[var(--gold)]"
                        : "border-[var(--border)] bg-[rgba(7,8,13,.55)] text-[#aab0bf] hover:border-[var(--iron)]"
                    }`}
                  >
                    {q.id}
                  </button>
                ) : (
                  <span key={q.id} className="border border-[var(--border)] bg-[rgba(7,8,13,.35)] px-2 py-2 text-center text-xs text-[var(--dim)]">
                    {q.id}
                  </span>
                );
              })}
            </div>
            <div className="mt-5 border-t border-[var(--border)] pt-4 text-[11px] leading-6 text-[var(--muted)]">
              STATUS: SIGNAL ACTIVE<br />
              STORAGE: cbti_data<br />
              ROUTE: /test → /result
            </div>
          </aside>

          <section className="archive-section m-0">
            {currentQ && (
              <div key={currentQ.id} className="slide-up">
                <div className="archive-section-head">
                  <div className="archive-num">{String(currentQ.id).padStart(2, "0")}</div>
                  <div>
                    <h1 className="archive-h2">QUESTION / {currentQ.dimension}</h1>
                    <p className="mt-2 text-xs text-[var(--muted)]">Select one answer. The terminal advances automatically.</p>
                  </div>
                </div>

                <h2 className="mb-8 text-2xl font-black leading-relaxed text-[#dce1ee] md:text-3xl">
                  {currentQ.text}
                </h2>

                <div className="space-y-3">
                  {currentQ.options.map((opt, idx) => {
                    const active = answers[currentQ.id] === opt.value;
                    return (
                      <button
                        key={idx}
                        onClick={() => handleSelect(opt.value)}
                        className={`option-btn w-full p-4 text-left ${active ? "selected" : ""}`}
                      >
                        <div className="grid grid-cols-[32px_1fr] gap-4">
                          <span className={`grid h-8 w-8 place-items-center border text-xs font-black ${
                            active
                              ? "border-[var(--gold)] text-[var(--gold)]"
                              : "border-[var(--border)] text-[#828a9e]"
                          }`}>
                            {String.fromCharCode(65 + idx)}
                          </span>
                          <span className="text-sm leading-7 md:text-base">{opt.label}</span>
                        </div>
                      </button>
                    );
                  })}
                </div>

                <div className="mt-6 flex items-center justify-between">
                  <button
                    onClick={() => currentIndex > 0 && setCurrentIndex(currentIndex - 1)}
                    disabled={currentIndex === 0}
                    className="archive-button disabled:pointer-events-none disabled:opacity-30"
                  >
                    PREV
                  </button>
                  {answers[currentQ.id] != null && currentIndex < questions.length - 1 && (
                    <button onClick={() => setCurrentIndex(currentIndex + 1)} className="archive-button gold">
                      NEXT
                    </button>
                  )}
                </div>
              </div>
            )}
          </section>
        </div>
      </div>
    </main>
  );
}
