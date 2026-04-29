import raw from "@/config/sts_archetypes.json";
import type { StsDimensionCode } from "@/data/stsDimensions";

export type StsArchetypeGroup = "slay" | "silent" | "defect";

export interface StsArchetypeProfile {
  group: StsArchetypeGroup;
  code: string;
  name: string;
  targets: Partial<Record<StsDimensionCode, number>>;
  weights: Partial<Record<StsDimensionCode, number>>;
  tags?: string[];
}

interface RawArchetypeProfile {
  group: unknown;
  code: unknown;
  name: unknown;
  targets?: unknown;
  weights?: unknown;
  tags?: unknown;
}

interface ArchetypeBank {
  archetypes: RawArchetypeProfile[];
}

function isObject(v: unknown): v is Record<string, unknown> {
  return !!v && typeof v === "object";
}

function assertArchetypes(input: unknown): StsArchetypeProfile[] {
  if (!isObject(input)) throw new Error("Invalid sts_archetypes config: expected object");
  const data = input as unknown as ArchetypeBank;
  if (!Array.isArray(data.archetypes) || data.archetypes.length === 0) {
    throw new Error("Invalid sts_archetypes config: archetypes must be a non-empty array");
  }

  const seen = new Set<string>();
  return data.archetypes.map((a, idx) => {
    if (!isObject(a)) throw new Error(`Invalid archetype item: ${idx}`);
    if (a.group !== "slay" && a.group !== "silent" && a.group !== "defect") {
      throw new Error(`Invalid archetype.group: ${idx}`);
    }
    if (typeof a.code !== "string" || !a.code) throw new Error(`Invalid archetype.code: ${idx}`);
    const key = `${a.group}:${a.code}`;
    if (seen.has(key)) throw new Error(`Duplicate archetype: ${key}`);
    seen.add(key);
    if (typeof a.name !== "string" || !a.name) throw new Error(`Invalid archetype.name: ${key}`);
    const targetsIn = isObject(a.targets) ? (a.targets as Record<string, unknown>) : {};
    const weightsIn = isObject(a.weights) ? (a.weights as Record<string, unknown>) : {};
    const targets: Partial<Record<StsDimensionCode, number>> = {};
    const weights: Partial<Record<StsDimensionCode, number>> = {};
    for (const [k, v] of Object.entries(targetsIn)) {
      if (typeof v !== "number") throw new Error(`Invalid archetype.targets value: ${key}.${k}`);
      targets[k as StsDimensionCode] = v;
    }
    for (const [k, v] of Object.entries(weightsIn)) {
      if (typeof v !== "number") throw new Error(`Invalid archetype.weights value: ${key}.${k}`);
      weights[k as StsDimensionCode] = v;
    }
    const tags = Array.isArray(a.tags) ? a.tags.filter((t) => typeof t === "string") : undefined;
    return { group: a.group, code: a.code, name: a.name, targets, weights, tags };
  });
}

export const stsArchetypes: StsArchetypeProfile[] = assertArchetypes(raw);
