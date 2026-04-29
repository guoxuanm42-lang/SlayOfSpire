import rawQuestionBank from "@/config/questions_sts.json";

export interface QuestionOption {
  value: number;
  label: string;
}

export interface Question {
  id: number;
  dimension: string;
  text: string;
  options: QuestionOption[];
}

export interface HiddenQuestionOption {
  value: string;
  label: string;
}

export interface HiddenQuestion {
  id: number;
  text: string;
  triggerPrev?: string;
  options: HiddenQuestionOption[];
}

interface QuestionBank {
  questions: Question[];
  hiddenQuestions: HiddenQuestion[];
}

function assertQuestionBank(input: unknown): QuestionBank {
  if (!input || typeof input !== "object") {
    throw new Error("Invalid questions config: expected object");
  }

  const data = input as QuestionBank;
  if (!Array.isArray(data.questions) || !Array.isArray(data.hiddenQuestions)) {
    throw new Error("Invalid questions config: questions/hiddenQuestions must be arrays");
  }

  const seenIds = new Set<number>();
  for (const q of data.questions) {
    if (!q || typeof q !== "object") throw new Error("Invalid question item");
    if (typeof q.id !== "number") throw new Error("Invalid question.id");
    if (seenIds.has(q.id)) throw new Error(`Duplicate question id: ${q.id}`);
    seenIds.add(q.id);
    if (!q.dimension || !q.text) throw new Error(`Invalid question fields: ${q.id}`);
    if (!Array.isArray(q.options) || q.options.length === 0) {
      throw new Error(`Question options empty: ${q.id}`);
    }
    for (const opt of q.options) {
      if (typeof opt.value !== "number" || !opt.label) {
        throw new Error(`Invalid question option in: ${q.id}`);
      }
    }
  }

  for (const q of data.hiddenQuestions) {
    if (!q || typeof q !== "object") throw new Error("Invalid hidden question item");
    if (typeof q.id !== "number" || !q.text) {
      throw new Error("Invalid hidden question fields");
    }
    if (!Array.isArray(q.options) || q.options.length === 0) {
      throw new Error(`Hidden question options empty: ${q.id}`);
    }
  }

  return data;
}

const questionBank = assertQuestionBank(rawQuestionBank);

export const questions = questionBank.questions;
export const hiddenQuestions = questionBank.hiddenQuestions;
