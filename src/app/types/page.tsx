"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import CharacterSVG from "@/components/CharacterSVG";
import {
  getStsLibraryEntryByCode,
  stsArchetypesLibrary,
  stsPersonasLibrary,
  STS_LIBRARY_PERSONA_IMAGE,
  type StsArchetypeEntry,
  type StsLibraryEntry,
  type StsLibraryGroup,
} from "@/data/stsLibrary";

const groupName: Record<StsLibraryGroup, string> = {
  slay: "铁甲",
  silent: "静默",
  defect: "机器人",
};

const groupImage: Record<StsLibraryGroup, string> = {
  slay: STS_LIBRARY_PERSONA_IMAGE.IRONCLAD,
  silent: STS_LIBRARY_PERSONA_IMAGE.SILENT,
  defect: STS_LIBRARY_PERSONA_IMAGE.DEFECT,
};

export default function TypesPage() {
  const [selected, setSelected] = useState<string | null>(null);
  const current: StsLibraryEntry | undefined = selected ? getStsLibraryEntryByCode(selected) : undefined;
  const detailRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!selected) return;
    const id = requestAnimationFrame(() => {
      detailRef.current?.scrollIntoView({ behavior: "auto", block: "start" });
    });
    return () => cancelAnimationFrame(id);
  }, [selected]);

  const archetypesByGroup: Record<StsLibraryGroup, StsArchetypeEntry[]> = {
    slay: stsArchetypesLibrary.filter((a) => a.group === "slay"),
    silent: stsArchetypesLibrary.filter((a) => a.group === "silent"),
    defect: stsArchetypesLibrary.filter((a) => a.group === "defect"),
  };

  return (
    <main className="archive-shell">
      <div className="noise" />
      <div className="scanlines" />

      <header className="archive-header">
        <div className="mx-auto flex max-w-[1180px] items-center justify-between gap-3 px-5 py-3">
          <Link href="/" className="archive-button">HOME</Link>
          <span className="archive-kicker">SOUL CARRIER ARCHIVE</span>
          <Link href="/test" className="archive-button danger">START TEST</Link>
        </div>
      </header>

      <div className="archive-wrap">
        <header className="archive-hero">
          <div className="archive-hero-main">
            <div className="archive-seal">CLASSIFIED LIBRARY</div>
            <div className="archive-kicker mb-3">PERSONAS / ARCHETYPE MODULES</div>
            <h1 className="archive-title mb-4">灵魂载体档案库</h1>
            <p className="archive-subtitle">选择人物查看基础画像；点击流派卡片进入独立战术档案。</p>
          </div>
          <aside className="archive-hero-card p-6" data-label="ARCHIVE INDEX">
            <div className="archive-terminal w-full" data-label="INDEX">
              <p>&gt; PERSONAS: {stsPersonasLibrary.length}</p>
              <p>&gt; ARCHETYPES: {stsArchetypesLibrary.length}</p>
              <p>&gt; DETAIL ROUTE: /types/[code]</p>
            </div>
          </aside>
        </header>

        <div className="archive-layout">
          <nav className="archive-toc">
            <div className="archive-toc-title">CONTENTS</div>
            <a href="#personas">01 / 人物档案</a>
            <a href="#archetypes">02 / 流派模块</a>
            {current && <a href="#selected">03 / 当前选中</a>}
          </nav>

          <div>
            <section id="personas" className="archive-section">
              <div className="archive-section-head">
                <div className="archive-num">01</div>
                <h2 className="archive-h2">人物档案</h2>
              </div>
              <div className="archive-cards">
                {stsPersonasLibrary.map((p) => (
                  <button
                    key={p.code}
                    onClick={() => setSelected(selected === p.code ? null : p.code)}
                    className="archive-data-card text-left transition hover:border-[var(--iron)]"
                  >
                    <div className="mb-4 flex h-44 items-end justify-center bg-[rgba(7,8,13,.45)]">
                      <CharacterSVG type={p.code} image={STS_LIBRARY_PERSONA_IMAGE[p.code]} size={150} />
                    </div>
                    <div className="archive-data-label">{p.code}</div>
                    <div className="archive-data-value font-black">{p.name}</div>
                    <p className="mt-2 text-xs leading-6 text-[#7f8799]">{p.title}</p>
                  </button>
                ))}
              </div>
            </section>

            <section id="archetypes" className="archive-section">
              <div className="archive-section-head">
                <div className="archive-num">02</div>
                <h2 className="archive-h2">流派模块</h2>
              </div>

              {(Object.keys(archetypesByGroup) as StsLibraryGroup[]).map((group) => (
                <div key={group} className="mb-8 last:mb-0">
                  <div className="archive-group-heading">
                    <span>{groupName[group]} / {archetypesByGroup[group].length}</span>
                  </div>
                  <div className="archive-archetype-list">
                    {archetypesByGroup[group].map((a) => (
                      <Link key={a.code} href={`/types/${a.code}`} className="archive-archetype-row">
                        <div className="archive-archetype-portrait">
                          <CharacterSVG type={a.code} image={groupImage[a.group]} size={118} />
                        </div>

                        <div className="archive-archetype-title-block">
                          <div className="archive-data-label">{a.code} / {groupName[a.group]}</div>
                          <div className="archive-archetype-name">{a.name}</div>
                          <div className="archive-chip-row mt-3">
                            {a.tags.slice(0, 3).map((tag) => <span key={tag} className="archive-chip">{tag}</span>)}
                          </div>
                        </div>

                        <p className="archive-archetype-core">
                          <span>核心：</span>{a.core}
                        </p>

                        <div className="archive-archetype-score">
                          <div className="archive-meter"><span style={{ width: `${getDifficultyScore(a)}%` }} /></div>
                          <div className="archive-archetype-score-text">
                            <span>综合难度</span>
                            <strong>{getDifficultyScore(a)} / 100</strong>
                          </div>
                        </div>
                      </Link>
                    ))}
                  </div>
                </div>
              ))}
            </section>

            {current && (
              <section id="selected" ref={detailRef} className="archive-section fade-in">
                <div className="archive-section-head">
                  <div className="archive-num">03</div>
                  <h2 className="archive-h2">当前选中</h2>
                </div>
                <div className="archive-cards">
                  <div className="archive-data-card">
                    <div className="archive-data-label">CODE</div>
                    <div className="archive-data-value">{current.code}</div>
                  </div>
                  <div className="archive-data-card">
                    <div className="archive-data-label">NAME</div>
                    <div className="archive-data-value">{current.name}</div>
                  </div>
                  <div className="archive-data-card">
                    <div className="archive-data-label">TYPE</div>
                    <div className="archive-data-value">{current.kind}</div>
                  </div>
                </div>
                <div className="archive-terminal" data-label="SELECTED FILE">
                  {current.kind === "persona" ? (
                    current.description.map((line) => <p key={line}>&gt; {line}</p>)
                  ) : (
                    <p>&gt; {current.playerProfile}</p>
                  )}
                </div>
              </section>
            )}
          </div>
        </div>
      </div>
    </main>
  );
}

function getDifficultyScore(entry: StsArchetypeEntry): number {
  const raw = entry.difficulty[0] ?? "";
  const match = raw.match(/(\d+)\s*\/\s*100/);
  return match ? Number(match[1]) : 0;
}
