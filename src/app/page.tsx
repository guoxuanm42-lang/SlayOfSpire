"use client";

import Link from "next/link";
import CharacterSVG from "@/components/CharacterSVG";
import { AUTHOR_URL } from "@/lib/constants";
import { STS_LIBRARY_PERSONA_IMAGE } from "@/data/stsLibrary";

export default function Home() {
  return (
    <main className="archive-shell">
      <div className="noise" />
      <div className="scanlines" />

      <div className="archive-wrap">
        <header className="archive-hero">
          <div className="archive-hero-main">
            <div className="archive-seal">SLAY ARCHIVE</div>
            <div className="archive-kicker mb-3">CBTI ASSESSMENT / A20 TACTICAL INDEX</div>
            <h1 className="archive-title mb-4">高胜率玩家人格解析</h1>
            <p className="archive-subtitle">
              从决策逻辑到流派偏好全面拆解。用一组评估题把资源观、节奏感、容错倾向和构筑偏好映射到尖塔角色与流派档案。
            </p>
          </div>

          <aside className="archive-hero-card p-6" data-label="SOUL PROFILE">
            <div className="grid w-full grid-cols-3 items-end gap-2">
              <CharacterSVG type="IRONCLAD" image={STS_LIBRARY_PERSONA_IMAGE.IRONCLAD} size={170} className="drop-shadow-[0_18px_28px_rgba(0,0,0,.5)]" />
              <CharacterSVG type="SILENT" image={STS_LIBRARY_PERSONA_IMAGE.SILENT} size={170} className="drop-shadow-[0_18px_28px_rgba(0,0,0,.5)]" />
              <CharacterSVG type="DEFECT" image={STS_LIBRARY_PERSONA_IMAGE.DEFECT} size={170} className="drop-shadow-[0_18px_28px_rgba(0,0,0,.5)]" />
            </div>
          </aside>
        </header>

        <section className="archive-meta-grid">
          <div className="archive-meta">
            <div className="archive-meta-label">TEST</div>
            <div className="archive-meta-value iron">34 QUESTIONS</div>
          </div>
          <div className="archive-meta">
            <div className="archive-meta-label">ROUTES</div>
            <div className="archive-meta-value">/test /types</div>
          </div>
          <div className="archive-meta">
            <div className="archive-meta-label">STORAGE</div>
            <div className="archive-meta-value highlight">cbti_data</div>
          </div>
          <div className="archive-meta">
            <div className="archive-meta-label">STATUS</div>
            <div className="archive-meta-value gold">READY</div>
          </div>
        </section>

        <div className="archive-layout">
          <nav className="archive-toc">
            <div className="archive-toc-title">CONTENTS</div>
            <a href="#entry">01 / 评估入口</a>
            <a href="#library">02 / 档案库</a>
            <a href="#method">03 / 分析模块</a>
          </nav>

          <div>
            <section id="entry" className="archive-section">
              <div className="archive-section-head">
                <div className="archive-num">01</div>
                <h2 className="archive-h2">评估入口</h2>
              </div>
              <div className="archive-content">
                <p>
                  进入机密评估终端，完成全部题目后生成你的主要角色倾向、Top 3 流派匹配和维度分布。
                </p>
              </div>
              <div className="archive-chip-row mt-5">
                <Link href="/test" className="archive-button danger">START ASSESSMENT</Link>
                <Link href="/types" className="archive-button">OPEN ARCHIVE</Link>
                <Link href="/types" className="archive-button highlight">TACTICAL MODULES</Link>
              </div>
            </section>

            <section id="library" className="archive-section">
              <div className="archive-section-head">
                <div className="archive-num">02</div>
                <h2 className="archive-h2">档案库</h2>
              </div>
              <div className="archive-cards">
                <div className="archive-data-card">
                  <div className="archive-data-label">IRONCLAD</div>
                  <div className="archive-data-value">资源转化、承压推进、厚重终局。</div>
                </div>
                <div className="archive-data-card">
                  <div className="archive-data-label">SILENT</div>
                  <div className="archive-data-value">精密控制、节奏拆解、窗口收束。</div>
                </div>
                <div className="archive-data-card">
                  <div className="archive-data-label">DEFECT</div>
                  <div className="archive-data-value">系统搭建、模块组合、后程接管。</div>
                </div>
              </div>
            </section>

            <section id="method" className="archive-section">
              <div className="archive-section-head">
                <div className="archive-num">03</div>
                <h2 className="archive-h2">分析模块</h2>
              </div>
              <div className="archive-terminal" data-label="RUN SUMMARY">
                <p>&gt; 保留原有测试流程、结果计算和路由。</p>
                <p>&gt; 视觉风格统一为暗黑终端档案页。</p>
                <p>&gt; 作者：<a className="gold underline underline-offset-4" href={AUTHOR_URL} target="_blank" rel="noopener noreferrer">Ethan</a></p>
              </div>
            </section>
          </div>
        </div>

        <footer className="archive-footer">SPIRE ARCHIVE // CBTI PROFILE MATRIX // A20</footer>
      </div>
    </main>
  );
}
