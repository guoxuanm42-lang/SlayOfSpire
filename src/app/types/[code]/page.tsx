import fs from "node:fs";
import path from "node:path";
import type { CSSProperties, ReactNode } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import CharacterSVG from "@/components/CharacterSVG";
import {
  stsArchetypesLibrary,
  STS_LIBRARY_PERSONA_IMAGE,
  type StsLibraryGroup,
} from "@/data/stsLibrary";

export const dynamicParams = false;

type PageProps = {
  params: Promise<{ code: string }>;
};

type MarkdownMetric = {
  label: string;
  score: number | null;
  note: string;
  raw: string;
};

type MarkdownArchetype = {
  title: string;
  basicItems: string[];
  difficultyItems: MarkdownMetric[];
  operationItems: string[];
  pickItems: string[];
  conclusionItems: string[];
};

type BasicInfo = {
  core: string;
  tags: string[];
  profileSummary: string;
  profileFull: string;
};

const MD_HEADING_BY_CODE: Record<string, string> = {
  STR_BURST: "力量斩杀",
  CORR_EXHAUST: "腐化消耗",
  BLOCK_BODYSLAM: "堆甲体撞",
  STATUS_RUPTURE: "状态与自残转换",
  INFINITE_SUNDIAL: "无限与小牌库",
  POISON_CONTROL: "纯毒控制",
  SHIV: "刀流",
  DISCARD_LOOP: "弃牌循环",
  FINALE_PYRAMID: "终幕与金字塔控制",
  FROST_FOCUS: "冰霜专注壳",
  LIGHTNING: "闪电通道",
  DARK_BURST: "黑球爆发",
  POWERS_ENGINE: "能力流",
  AFO_ZERO: "零费回收与万物一心",
};

const groupMeta: Record<
  StsLibraryGroup,
  { label: string; archive: string; image: string; accent: string; accent2: string; shadow: string; status: string }
> = {
  slay: {
    label: "铁甲战士",
    archive: "IRONCLAD ARCHETYPE / A20 ANALYSIS",
    image: STS_LIBRARY_PERSONA_IMAGE.IRONCLAD,
    accent: "#ff6759",
    accent2: "#ffcc66",
    shadow: "rgba(255,103,89,.18)",
    status: "A20 可用",
  },
  silent: {
    label: "静默猎手",
    archive: "SILENT ARCHETYPE / A20 ANALYSIS",
    image: STS_LIBRARY_PERSONA_IMAGE.SILENT,
    accent: "#7dff9d",
    accent2: "#c4ff5f",
    shadow: "rgba(125,255,157,.16)",
    status: "A20 高精度",
  },
  defect: {
    label: "故障机器人",
    archive: "DEFECT ARCHETYPE / A20 ANALYSIS",
    image: STS_LIBRARY_PERSONA_IMAGE.DEFECT,
    accent: "#69bdff",
    accent2: "#00ffcc",
    shadow: "rgba(105,189,255,.18)",
    status: "A20 系统流",
  },
};

const specialThemeByCode: Record<string, Partial<(typeof groupMeta)[StsLibraryGroup]>> = {
  INFINITE_SUNDIAL: {
    accent: "#a78bfa",
    accent2: "#00ffcc",
    shadow: "rgba(167,139,250,.18)",
    status: "A20 高专精",
  },
};

export function generateStaticParams() {
  return stsArchetypesLibrary.map((entry) => ({ code: entry.code }));
}

export async function generateMetadata({ params }: PageProps) {
  const { code } = await params;
  const entry = findEntry(code);
  const doc = entry ? getMarkdownArchetype(entry.code) : null;
  return { title: doc ? `${doc.title} | 流派档案` : "流派档案" };
}

export default async function ArchetypeDetailPage({ params }: PageProps) {
  const { code } = await params;
  const entry = findEntry(code);
  if (!entry) notFound();

  const doc = getMarkdownArchetype(entry.code);
  if (!doc) notFound();

  const meta = { ...groupMeta[entry.group], ...specialThemeByCode[entry.code] };
  const mainMetric = doc.difficultyItems.find((item) => item.label.includes("综合难度")) ?? doc.difficultyItems[0];
  const mainScore = mainMetric?.score ?? 0;
  const secondaryMetrics = doc.difficultyItems.filter((item) => item !== mainMetric);
  const basic = parseBasicInfo(doc.basicItems);
  const subtitle = [basic.core, ...basic.tags].filter(Boolean).join(" / ");
  const theme = {
    "--archive-accent": meta.accent,
    "--archive-accent-2": meta.accent2,
    "--archive-shadow": meta.shadow,
    "--score-pct": `${mainScore}%`,
  } as CSSProperties;

  return (
    <main className="archive-shell archetype-detail-shell" style={theme}>
      <div className="noise" />
      <div className="scanlines" />

      <header className="archive-header">
        <div className="mx-auto flex max-w-[1180px] items-center justify-between gap-3 px-5 py-3">
          <Link href="/types" className="archive-button">ARCHIVE</Link>
          <span className="archive-kicker">{meta.archive}</span>
          <Link href="/test" className="archive-button danger">START TEST</Link>
        </div>
      </header>

      <div className="archive-wrap">
        <header className="archive-hero">
          <div className="archive-hero-main">
            <div className="archive-seal">SLAY ARCHIVE</div>
            <div className="archive-kicker mb-3">{meta.archive}</div>
            <h1 className="archive-title mb-4">{doc.title}</h1>
            <p className="archive-subtitle">{subtitle}</p>
          </div>

          <aside className="archive-hero-card p-6" data-label={`${meta.label} PROFILE`}>
            <CharacterSVG type={entry.code} image={meta.image} size={340} className="drop-shadow-[0_18px_28px_rgba(0,0,0,.5)]" />
          </aside>
        </header>

        <section className="archive-meta-grid">
          <InfoCell label="分类" value={entry.group} />
          <InfoCell label="角色" value={meta.label} hot />
          <InfoCell label="主评分" value={`${mainScore} / 100`} danger />
          <InfoCell label="档案状态" value={meta.status} gold />
        </section>

        <section className="archive-main-score">
          <div className="archive-main-score-grid">
            <div className="archive-score-ring">
              <strong>{mainScore}</strong>
              <span>/ 100</span>
            </div>
            <div className="archive-score-copy">
              <div className="archive-score-label">PRIMARY SCORE / 综合难度</div>
              <h2>{mainMetric ? `${mainMetric.label}：${mainScore} / 100` : "综合难度"}</h2>
              <MarkdownParagraph text={basic.profileSummary || mainMetric?.note || ""} />
              <div className="archive-score-strip">
                {secondaryMetrics.slice(0, 4).map((item) => (
                  <div key={item.raw} className="archive-score-mini">
                    <b>{item.label} {item.score ?? "--"}</b>
                    <i><em style={{ width: `${item.score ?? 0}%` }} /></i>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <div className="archive-layout">
          <nav className="archive-toc">
            <div className="archive-toc-title">CONTENTS</div>
            <a href="#basic">01 / 基础信息</a>
            <a href="#difficulty">02 / 玩法难度分析</a>
            <a href="#operations">03 / 关键操作</a>
            <a href="#draft">04 / A20 拿牌原则</a>
            <a href="#summary">05 / 一句话结论</a>
          </nav>

          <div>
            <ArchiveSection id="basic" num="01" title="基础信息">
              <div className="archive-cards">
                <DataCard label="核心">{basic.core || "未标注"}</DataCard>
                <div className="archive-data-card">
                  <div className="archive-data-label">标签</div>
                  <div className="archive-chip-row">
                    {basic.tags.map((tag) => <span key={tag} className="archive-chip">{tag}</span>)}
                  </div>
                </div>
                <DataCard label="玩家画像">{basic.profileSummary || "未标注"}</DataCard>
              </div>
              {basic.profileFull && (
                <div className="archive-profile-full">
                  <p><strong>玩家画像：</strong><MarkdownInline text={basic.profileFull} /></p>
                </div>
              )}
            </ArchiveSection>

            <ArchiveSection id="difficulty" num="02" title="分项难度分析（A20）">
              <div className="archive-content">
                <p>顶部主评分为综合难度；本区保留各分项维度，分数越高 = 这一维度越难处理。</p>
              </div>
              <div className="archive-difficulty-grid">
                {secondaryMetrics.map((item) => <DifficultyCard key={item.raw} item={item} />)}
              </div>
            </ArchiveSection>

            <ArchiveSection id="operations" num="03" title="关键操作（A20）">
              <div className="archive-timeline">
                {doc.operationItems.map((item) => {
                  const step = parseLead(item);
                  return (
                    <div key={item} className="archive-step">
                      <div className="archive-step-time">{step.lead}</div>
                      <div className="archive-step-text"><MarkdownBlock text={step.body} /></div>
                    </div>
                  );
                })}
              </div>
            </ArchiveSection>

            <ArchiveSection id="draft" num="04" title="A20 版拿牌原则">
              <div className="archive-pick-grid">
                {doc.pickItems.map((item) => {
                  const pick = parseLead(item);
                  return (
                    <div key={item} className="archive-data-card">
                      <div className="archive-data-label">{pick.lead}</div>
                      <div className="archive-data-value"><MarkdownBlock text={pick.body} /></div>
                    </div>
                  );
                })}
              </div>
            </ArchiveSection>

            <ArchiveSection id="summary" num="05" title="一句话结论">
              <div className="archive-terminal" data-label="RUN SUMMARY">
                {doc.conclusionItems.map((item, index) => {
                  const tone = index === 0 ? "warn" : index === doc.conclusionItems.length - 1 ? "ok" : "";
                  return <p key={item} className={tone}>&gt; <MarkdownInline text={item} /></p>;
                })}
              </div>
            </ArchiveSection>
          </div>
        </div>

        <footer className="archive-footer">SPIRE ARCHIVE / {entry.code} / A20</footer>
      </div>
    </main>
  );
}

function findEntry(code: string) {
  return stsArchetypesLibrary.find((entry) => entry.code === code);
}

function getMarkdownArchetype(code: string): MarkdownArchetype | null {
  const heading = MD_HEADING_BY_CODE[code];
  if (!heading) return null;

  const md = readPlanningMarkdown();
  const section = extractHeadingSection(md, "#####", heading);
  if (!section) return null;

  const subsections = splitH6Sections(section.body);
  const firstSubsectionStart = section.body.search(/^######\s+/m);
  const implicitBasic = firstSubsectionStart >= 0 ? section.body.slice(0, firstSubsectionStart) : section.body;
  const basicText = getSubsection(subsections, "基础信息") ?? implicitBasic;
  const difficultyText = getSubsection(subsections, "难度") ?? "";
  const operationText = getSubsection(subsections, "关键操作") ?? "";
  const pickText = getSubsection(subsections, "拿牌原则") ?? "";
  const conclusionText = getSubsection(subsections, "总结") ?? getSubsection(subsections, "结论") ?? "";

  return {
    title: section.title,
    basicItems: parseListItems(basicText),
    difficultyItems: parseListItems(difficultyText).map(parseMetric),
    operationItems: parseListItems(operationText),
    pickItems: parseListItems(pickText),
    conclusionItems: parseConclusionItems(conclusionText),
  };
}

function readPlanningMarkdown() {
  const ethanDir = path.join(process.cwd(), "Ethan");
  const filename = fs.readdirSync(ethanDir).find((name) => name.endsWith(".md") && name.includes("流派"));
  if (!filename) throw new Error("Missing archetype planning markdown file.");
  return fs.readFileSync(path.join(ethanDir, filename), "utf8");
}

function extractHeadingSection(markdown: string, marker: string, title: string) {
  const escaped = title.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const re = new RegExp(`^${marker}\\s+${escaped}\\s*$`, "m");
  const match = markdown.match(re);
  if (!match || match.index == null) return null;
  const start = match.index + match[0].length;
  const rest = markdown.slice(start);
  const next = rest.search(new RegExp(`\\n${marker}\\s+|\\n####\\s+`));
  const body = next >= 0 ? rest.slice(0, next) : rest;
  return { title, body };
}

function splitH6Sections(body: string) {
  const sections: Array<{ title: string; body: string }> = [];
  const re = /^######\s+(.+)$/gm;
  const matches = [...body.matchAll(re)];
  for (let index = 0; index < matches.length; index += 1) {
    const current = matches[index];
    const next = matches[index + 1];
    if (current.index == null) continue;
    sections.push({
      title: current[1].trim(),
      body: body.slice(current.index + current[0].length, next?.index ?? body.length),
    });
  }
  return sections;
}

function getSubsection(sections: Array<{ title: string; body: string }>, keyword: string) {
  return sections.find((section) => section.title.includes(keyword))?.body;
}

function parseListItems(text: string) {
  const items: string[] = [];
  let current: string[] | null = null;

  for (const rawLine of text.split(/\r?\n/)) {
    const line = rawLine.trim();
    if (!line || line.startsWith("#")) continue;
    const bullet = line.match(/^[-*]\s+(.*)$/);
    if (bullet) {
      if (current) items.push(current.join("\n").trim());
      current = [bullet[1].trim()];
    } else if (current) {
      current.push(line);
    }
  }

  if (current) items.push(current.join("\n").trim());
  return items;
}

function parseConclusionItems(text: string) {
  const list = parseListItems(text);
  if (list.length > 0) return list;
  return text
    .split(/\n\s*\n/)
    .map((item) => item.trim())
    .filter(Boolean)
    .map((item) => item.replace(/^>\s?/gm, ""));
}

function parseBasicInfo(items: string[]): BasicInfo {
  const getValue = (key: string) => {
    const item = items.find((line) => stripMarkdown(line).startsWith(`${key}：`) || stripMarkdown(line).startsWith(`${key}:`));
    if (!item) return "";
    return item.replace(new RegExp(`^\\*\\*${key}[：:]\\*\\*\\s*|^${key}[：:]\\s*`), "").trim();
  };
  const profileFull = getValue("玩家画像");
  const tags = stripMarkdown(getValue("标签"))
    .split("/")
    .map((tag) => tag.trim())
    .filter(Boolean);

  return {
    core: stripMarkdown(getValue("核心")),
    tags,
    profileSummary: summarizeProfile(profileFull),
    profileFull,
  };
}

function summarizeProfile(profile: string) {
  const plain = stripMarkdown(profile).replace(/\s+/g, " ").trim();
  if (!plain) return "";
  const firstSemicolon = plain.search(/[；;]/);
  if (firstSemicolon >= 0) return ensureChinesePeriod(plain.slice(0, firstSemicolon));
  const firstPeriod = plain.search(/[。.!?]/);
  if (firstPeriod >= 0) return plain.slice(0, firstPeriod + 1);
  return ensureChinesePeriod(plain.slice(0, 42));
}

function ensureChinesePeriod(text: string) {
  const trimmed = text.trim();
  return /[。.!?！？]$/.test(trimmed) ? trimmed : `${trimmed}。`;
}

function parseMetric(raw: string): MarkdownMetric {
  const plain = stripMarkdown(raw).replace(/\n+/g, " ").trim();
  const match = plain.match(/^(.+?)[：:]\s*(\d+)\s*\/\s*100\s*(.*)$/);
  if (!match) return { label: plain, score: null, note: "", raw };
  return {
    label: match[1].trim(),
    score: Number(match[2]),
    note: match[3].trim(),
    raw,
  };
}

function parseLead(raw: string) {
  const plain = stripMarkdown(raw).trim();
  const match = plain.match(/^(.+?)[：:]\s*([\s\S]*)$/);
  if (!match) return { lead: plain.slice(0, 24), body: raw };
  return { lead: match[1].trim(), body: match[2].trim() };
}

function stripMarkdown(text: string) {
  return text
    .replace(/\*\*(.*?)\*\*/g, "$1")
    .replace(/`([^`]+)`/g, "$1")
    .replace(/^>\s?/gm, "")
    .trim();
}

function InfoCell({ label, value, hot, danger, gold }: { label: string; value: string; hot?: boolean; danger?: boolean; gold?: boolean }) {
  return (
    <div className="archive-meta">
      <div className="archive-meta-label">{label}</div>
      <div className={`archive-meta-value ${hot ? "iron" : ""} ${danger ? "danger" : ""} ${gold ? "gold" : ""}`}>{value}</div>
    </div>
  );
}

function ArchiveSection({ id, num, title, children }: { id: string; num: string; title: string; children: ReactNode }) {
  return (
    <section id={id} className="archive-section">
      <div className="archive-section-head">
        <div className="archive-num">{num}</div>
        <h2 className="archive-h2">{title}</h2>
      </div>
      {children}
    </section>
  );
}

function DataCard({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="archive-data-card">
      <div className="archive-data-label">{label}</div>
      <div className="archive-data-value">{children}</div>
    </div>
  );
}

function DifficultyCard({ item }: { item: MarkdownMetric }) {
  return (
    <div className="archive-diff">
      <div className="archive-diff-head">
        <div className="archive-diff-title">{item.label}</div>
        {item.score !== null && <div className="archive-score">{item.score} / 100</div>}
      </div>
      {item.score !== null && <div className="archive-meter"><span style={{ width: `${item.score}%` }} /></div>}
      {item.note && <MarkdownBlock text={item.note} />}
    </div>
  );
}

function MarkdownParagraph({ text }: { text: string }) {
  if (!text) return null;
  return <p><MarkdownInline text={text} /></p>;
}

function MarkdownBlock({ text }: { text: string }) {
  return (
    <>
      {text.split(/\n\s*\n|\n/).filter(Boolean).map((part) => (
        <p key={part}><MarkdownInline text={part.trim()} /></p>
      ))}
    </>
  );
}

function MarkdownInline({ text }: { text: string }) {
  const nodes: ReactNode[] = [];
  const re = /(`[^`]+`|\*\*[^*]+\*\*)/g;
  let last = 0;
  let match: RegExpExecArray | null;
  while ((match = re.exec(text)) !== null) {
    if (match.index > last) nodes.push(text.slice(last, match.index));
    const token = match[0];
    if (token.startsWith("`")) {
      nodes.push(<span key={`${token}-${match.index}`} className="hud-card-tag">{token.slice(1, -1)}</span>);
    } else {
      nodes.push(<strong key={`${token}-${match.index}`}>{token.slice(2, -2)}</strong>);
    }
    last = match.index + token.length;
  }
  if (last < text.length) nodes.push(text.slice(last));
  return <>{nodes}</>;
}
