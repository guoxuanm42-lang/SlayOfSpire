"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import CharacterSVG from "@/components/CharacterSVG";
import { calculateResult, type TestResult } from "@/lib/scoring";
import { STS_LIBRARY_PERSONA_IMAGE, stsPersonasLibrary } from "@/data/stsLibrary";

export default function ResultPage() {
  const router = useRouter();
  const [result] = useState<TestResult | null>(() => {
    if (typeof window === "undefined") return null;
    try {
      const raw = sessionStorage.getItem("cbti_data");
      if (!raw) return null;
      const parsed = JSON.parse(raw);
      return calculateResult(parsed.answers ?? {});
    } catch {
      return null;
    }
  });

  useEffect(() => {
    if (!result) router.push("/");
  }, [result, router]);

  if (!result) return null;

  const { personaRanking, archetypeRanking, summaryTags, dimensions } = result;
  const persona = personaRanking[0];
  const personaDetail = persona ? stsPersonasLibrary.find((p) => p.code === persona.code) : undefined;
  const image = persona?.code ? STS_LIBRARY_PERSONA_IMAGE[persona.code as keyof typeof STS_LIBRARY_PERSONA_IMAGE] : undefined;

  const groupName: Record<string, string> = {
    slay: "铁甲",
    silent: "静默",
    defect: "机器人",
  };

  return (
    <main className="archive-shell">
      <div className="noise" />
      <div className="scanlines" />

      <header className="archive-header">
        <div className="mx-auto flex max-w-[1180px] items-center justify-between gap-3 px-5 py-3">
          <button onClick={() => router.push("/")} className="archive-button">HOME</button>
          <div className="archive-kicker text-center">PERSONA ARCHIVE ANALYSIS REPORT</div>
          <button
            onClick={() => {
              sessionStorage.removeItem("cbti_data");
              router.push("/test");
            }}
            className="archive-button danger"
          >
            RETEST
          </button>
        </div>
      </header>

      <div className="archive-wrap">
        <header className="archive-hero">
          <div className="archive-hero-main">
            <div className="archive-seal">RESULT FILE</div>
            <div className="archive-kicker mb-3">SOUL CARRIER / MATCH MATRIX</div>
            <h1 className="archive-title mb-4">{persona?.code ?? "UNKNOWN"}</h1>
            <p className="archive-subtitle">{personaDetail?.description.join(" ") ?? "No profile data."}</p>
          </div>
          <aside className="archive-hero-card p-6" data-label="PRIMARY PERSONA">
            <CharacterSVG type={persona?.code} image={image} size={320} className="drop-shadow-[0_18px_28px_rgba(0,0,0,.5)]" />
          </aside>
        </header>

        <section className="archive-meta-grid">
          <div className="archive-meta">
            <div className="archive-meta-label">NAME</div>
            <div className="archive-meta-value iron">{persona?.name ?? "UNKNOWN"}</div>
          </div>
          <div className="archive-meta">
            <div className="archive-meta-label">MATCH RATE</div>
            <div className="archive-meta-value danger">{persona ? `${persona.similarity}%` : "--"}</div>
          </div>
          <div className="archive-meta">
            <div className="archive-meta-label">RESOURCE</div>
            <div className="archive-meta-value">{summaryTags.resourceType}</div>
          </div>
          <div className="archive-meta">
            <div className="archive-meta-label">TEMPO</div>
            <div className="archive-meta-value gold">{summaryTags.tempoCore}</div>
          </div>
        </section>

        <div className="archive-layout">
          <nav className="archive-toc">
            <div className="archive-toc-title">CONTENTS</div>
            <a href="#profile">01 / 人物画像</a>
            <a href="#matches">02 / 流派匹配</a>
            <a href="#dimensions">03 / 维度分布</a>
          </nav>

          <div>
            <section id="profile" className="archive-section">
              <div className="archive-section-head">
                <div className="archive-num">01</div>
                <h2 className="archive-h2">人物画像</h2>
              </div>
              <div className="archive-cards">
                {(personaDetail?.keywords ?? []).slice(0, 6).map((keyword) => (
                  <div key={keyword} className="archive-data-card">
                    <div className="archive-data-label">KEYWORD</div>
                    <div className="archive-data-value">{keyword}</div>
                  </div>
                ))}
              </div>
              <div className="archive-terminal" data-label="PROFILE COPY">
                {(personaDetail?.resultCopy ?? []).map((line) => (
                  <p key={line}>&gt; {line}</p>
                ))}
              </div>
            </section>

            <section id="matches" className="archive-section">
              <div className="archive-section-head">
                <div className="archive-num">02</div>
                <h2 className="archive-h2">Top 3 流派匹配</h2>
              </div>
              <div className="archive-difficulty-grid">
                {archetypeRanking.map((a, i) => (
                  <div key={`${a.group}:${a.code}`} className="archive-diff">
                    <div className="archive-diff-head">
                      <div className="archive-diff-title">#{i + 1} {a.name}</div>
                      <div className="archive-score">{a.similarity}%</div>
                    </div>
                    <div className="archive-meter"><span style={{ width: `${a.similarity}%` }} /></div>
                    <p>{groupName[a.group] ?? a.group}{a.tags?.length ? ` / ${a.tags.join(" / ")}` : ""}</p>
                  </div>
                ))}
              </div>
            </section>

            <section id="dimensions" className="archive-section">
              <div className="archive-section-head">
                <div className="archive-num">03</div>
                <h2 className="archive-h2">维度分布</h2>
              </div>
              <div className="archive-difficulty-grid">
                {dimensions.map((d) => (
                  <div key={d.code} className="archive-diff">
                    <div className="archive-diff-head">
                      <div className="archive-diff-title">{d.name}</div>
                      <div className="archive-score">{d.pct}%</div>
                    </div>
                    <div className="archive-meter"><span style={{ width: `${d.pct}%` }} /></div>
                    <p>{d.leftLabel} → {d.rightLabel}</p>
                  </div>
                ))}
              </div>
            </section>
          </div>
        </div>
      </div>
    </main>
  );
}
