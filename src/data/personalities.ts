import rawPersonalities from "@/config/personalities.json";

export interface Personality {
  code: string;
  name: string;
  motto: string;
  color: string;
  vector: number[];
  description: string;
  strengths: string[];
  weaknesses: string[];
  techStack: string;
  spirit: string;
  image: string;
  isSpecial: boolean;
}

function validatePersonalities(list: Personality[]): Personality[] {
  const seenCodes = new Set<string>();
  for (const item of list) {
    if (seenCodes.has(item.code)) {
      throw new Error(`Duplicate personality code: ${item.code}`);
    }
    seenCodes.add(item.code);
    if (!Array.isArray(item.vector) || item.vector.length !== 15) {
      throw new Error(`Invalid vector length for: ${item.code}`);
    }
    if (!item.image || item.image.trim().length === 0) {
      throw new Error(`Missing image for: ${item.code}`);
    }
  }
  return list;
}

export const personalities = validatePersonalities(rawPersonalities as Personality[]);

export function getAllPersonalities(): Personality[] {
  return personalities;
}

export function getSpecialPersonality(): Personality {
  return personalities.find((p) => p.isSpecial) ?? personalities[0];
}

export function getNormalPersonalities(): Personality[] {
  return personalities.filter((p) => !p.isSpecial);
}
