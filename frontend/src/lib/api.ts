export const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_BASE_URL ?? "http://localhost:8000";

export type Source = {
  source: string;
  page?: number | null;
  preview: string;
};

export type ChatResponse = {
  answer: string;
  sources: Source[];
};
