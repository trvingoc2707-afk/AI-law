export type Locale = "zh" | "vi";
export type TopicId = "commuting" | "documents" | "overtime" | "general";

export interface LawCitation {
  zh: string;
  vi: string;
  article?: { zh: string; vi: string };
}

export interface TopicAnswer {
  topic: TopicId;
  citation: LawCitation;
  keywords: { zh: string[]; vi: string[] };
  advice: { zh: string[]; vi: string[] };
  summary: { zh: string; vi: string };
}
