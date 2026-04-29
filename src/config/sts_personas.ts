import raw from "@/config/sts_personas.json";
import type { StsDimensionCode } from "@/data/stsDimensions";

export interface StsPersonaProfile {
  code: string;
  name: string;
  targets: Record<StsDimensionCode, number>;
  weights: Partial<Record<StsDimensionCode, number>>;
}

interface RawPersonaProfile {
  code: unknown;
  name: unknown;
  targets: unknown;
  weights?: unknown;
}

interface PersonaBank {
  personas: RawPersonaProfile[];
}

function isObject(v: unknown): v is Record<string, unknown> {
  return !!v && typeof v === "object";
}

function assertPersonas(input: unknown): StsPersonaProfile[] {
  if (!isObject(input)) throw new Error("Invalid sts_personas config: expected object");
  const data = input as unknown as PersonaBank;
  if (!Array.isArray(data.personas) || data.personas.length === 0) {
    throw new Error("Invalid sts_personas config: personas must be a non-empty array");
  }

  const seen = new Set<string>();
  return data.personas.map((p, idx) => {
    if (!isObject(p)) throw new Error(`Invalid persona item: ${idx}`);
    if (typeof p.code !== "string" || !p.code) throw new Error(`Invalid persona.code: ${idx}`);
    if (seen.has(p.code)) throw new Error(`Duplicate persona.code: ${p.code}`);
    seen.add(p.code);
    if (typeof p.name !== "string" || !p.name) throw new Error(`Invalid persona.name: ${p.code}`);
    if (!isObject(p.targets)) throw new Error(`Invalid persona.targets: ${p.code}`);
    const targets = p.targets as Record<string, unknown>;
    const normalizedTargets: Record<StsDimensionCode, number> = {} as Record<StsDimensionCode, number>;
    for (const [k, v] of Object.entries(targets)) {
      if (typeof v !== "number") throw new Error(`Invalid persona.targets value: ${p.code}.${k}`);
      normalizedTargets[k as StsDimensionCode] = v;
    }
    const weightsIn = isObject(p.weights) ? (p.weights as Record<string, unknown>) : {};
    const normalizedWeights: Partial<Record<StsDimensionCode, number>> = {};
    for (const [k, v] of Object.entries(weightsIn)) {
      if (typeof v !== "number") throw new Error(`Invalid persona.weights value: ${p.code}.${k}`);
      normalizedWeights[k as StsDimensionCode] = v;
    }
    return { code: p.code, name: p.name, targets: normalizedTargets, weights: normalizedWeights };
  });
}

export const stsPersonas: StsPersonaProfile[] = assertPersonas(raw);
