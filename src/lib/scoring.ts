import { questions } from "@/config/questions";
import { stsArchetypes } from "@/config/sts_archetypes";
import { stsPersonas } from "@/config/sts_personas";
import {
  stsDimensionDefs,
  type StsDimensionCode,
} from "@/data/stsDimensions";

export type DimensionBucket = "left" | "mid" | "right";

export interface StsDimensionScore {
  code: StsDimensionCode;
  name: string;
  mean: number;
  pct: number;
  bucket: DimensionBucket;
  leftLabel: string;
  rightLabel: string;
}

export interface RankingMatchedDim {
  code: StsDimensionCode;
  name: string;
  delta: number;
}

export interface PersonaRankingItem {
  code: string;
  name: string;
  similarity: number;
  matchedDims: RankingMatchedDim[];
}

export interface ArchetypeRankingItem {
  group: string;
  code: string;
  name: string;
  similarity: number;
  matchedDims: RankingMatchedDim[];
  tags?: string[];
}

export interface StsSummaryTags {
  resourceType: "厚资源型" | "转化型" | "轻循环型" | "混合型";
  tempoCore: "即时型" | "延迟型" | "均衡型";
  tempoFocus: "走廊/精英导向" | "Boss/Heart 导向" | "综合导向";
}

export interface TestResult {
  dimensions: StsDimensionScore[];
  personaRanking: PersonaRankingItem[];
  archetypeRanking: ArchetypeRankingItem[];
  summaryTags: StsSummaryTags;
}

function clamp(n: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, n));
}

function bucketize(mean: number): DimensionBucket {
  if (mean <= -0.8) return "left";
  if (mean >= 0.8) return "right";
  return "mid";
}

function meanToPct(mean: number): number {
  return Math.round(((mean + 2) / 4) * 100);
}

function answerToScore(v: number | undefined): number {
  const raw = typeof v === "number" ? v : 3;
  const centered = raw - 3;
  return clamp(centered, -2, 2);
}

function pickMatchedDims(
  userMeans: Record<StsDimensionCode, number>,
  targets: Partial<Record<StsDimensionCode, number>>,
  weights: Partial<Record<StsDimensionCode, number>>
): RankingMatchedDim[] {
  const keys = new Set<StsDimensionCode>();
  for (const k of Object.keys(targets)) keys.add(k as StsDimensionCode);
  for (const k of Object.keys(weights)) keys.add(k as StsDimensionCode);
  const list: RankingMatchedDim[] = [];
  for (const code of keys) {
    const def = stsDimensionDefs.find((d) => d.code === code);
    if (!def) continue;
    const u = userMeans[code];
    const t = targets[code] ?? 0;
    list.push({ code, name: def.name, delta: Math.abs(u - t) });
  }
  list.sort((a, b) => a.delta - b.delta);
  return list.slice(0, 3);
}

function similarityByWeightedL1(
  userMeans: Record<StsDimensionCode, number>,
  targets: Partial<Record<StsDimensionCode, number>>,
  weights: Partial<Record<StsDimensionCode, number>>
): number {
  const keys = new Set<StsDimensionCode>();
  for (const k of Object.keys(targets)) keys.add(k as StsDimensionCode);
  for (const k of Object.keys(weights)) keys.add(k as StsDimensionCode);
  if (keys.size === 0) return 0;

  let dist = 0;
  let distMax = 0;
  for (const code of keys) {
    const w = weights[code] ?? 1;
    const t = targets[code] ?? 0;
    const u = userMeans[code];
    dist += w * Math.abs(u - t);
    distMax += w * 4;
  }
  if (distMax <= 0) return 0;
  return Math.max(0, Math.round((1 - dist / distMax) * 100));
}

export function calculateResult(
  answers: Record<number, number>
): TestResult {
  const { dimensions, userMeans } = calculateDimensions(answers);
  const summaryTags = calculateSummaryTags(userMeans);

  const personaRanking = stsPersonas
    .map((p) => {
      const similarity = similarityByWeightedL1(userMeans, p.targets, p.weights);
      const matchedDims = pickMatchedDims(userMeans, p.targets, p.weights);
      return { code: p.code, name: p.name, similarity, matchedDims };
    })
    .sort((a, b) => b.similarity - a.similarity)
    .slice(0, 3);

  const archetypeRanking = stsArchetypes
    .map((a) => {
      const similarity = similarityByWeightedL1(userMeans, a.targets, a.weights);
      const matchedDims = pickMatchedDims(userMeans, a.targets, a.weights);
      return {
        group: a.group,
        code: a.code,
        name: a.name,
        similarity,
        matchedDims,
        tags: a.tags,
      };
    })
    .sort((a, b) => b.similarity - a.similarity)
    .slice(0, 3);

  return { dimensions, personaRanking, archetypeRanking, summaryTags };
}

function calculateDimensions(answers: Record<number, number>): {
  dimensions: StsDimensionScore[];
  userMeans: Record<StsDimensionCode, number>;
} {
  const userMeans = {} as Record<StsDimensionCode, number>;
  const dimensions = stsDimensionDefs.map((def) => {
    const dimQuestions = questions.filter((q) => q.dimension === def.code);
    if (dimQuestions.length === 0) {
      throw new Error(`Missing questions for dimension: ${def.code}`);
    }
    let sum = 0;
    for (const q of dimQuestions) {
      sum += answerToScore(answers[q.id]);
    }
    const mean = sum / dimQuestions.length;
    userMeans[def.code] = mean;
    return {
      code: def.code,
      name: def.name,
      mean,
      pct: meanToPct(mean),
      bucket: bucketize(mean),
      leftLabel: def.leftLabel,
      rightLabel: def.rightLabel,
    };
  });
  return { dimensions, userMeans };
}

function calculateSummaryTags(
  means: Record<StsDimensionCode, number>
): StsSummaryTags {
  const mean7a = means["STS_7A"];
  const mean7b = means["STS_7B"];
  let resourceType: StsSummaryTags["resourceType"];
  if (mean7a >= 0.8) {
    resourceType = "厚资源型";
  } else if (mean7b <= -0.4) {
    resourceType = "转化型";
  } else if (mean7b >= 0.4) {
    resourceType = "轻循环型";
  } else {
    resourceType = "混合型";
  }

  const mean8a = means["STS_8A"];
  const mean8b = means["STS_8B"];
  const tempoCore: StsSummaryTags["tempoCore"] =
    mean8a <= -0.8 ? "即时型" : mean8a >= 0.8 ? "延迟型" : "均衡型";
  const tempoFocus: StsSummaryTags["tempoFocus"] =
    mean8b <= -0.8
      ? "走廊/精英导向"
      : mean8b >= 0.8
        ? "Boss/Heart 导向"
        : "综合导向";

  return { resourceType, tempoCore, tempoFocus };
}
