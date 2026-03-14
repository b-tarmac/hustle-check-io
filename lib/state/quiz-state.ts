/**
 * Quiz answer state encoding/decoding for URL query params.
 * Results pages read from query params to render shareable URLs.
 */

import type { VerticalSlug } from "@/lib/content/models";

export type QuizAnswers = Record<string, string | number>;

/**
 * Encode quiz answers into URL-safe query string.
 * Format: q1=v1&q2=v2 (question id = value)
 */
export function encodeQuizAnswers(answers: QuizAnswers): string {
  const params = new URLSearchParams();
  for (const [key, value] of Object.entries(answers)) {
    if (value !== undefined && value !== null && value !== "") {
      params.set(key, String(value));
    }
  }
  return params.toString();
}

/**
 * Decode quiz answers from URL query params.
 */
export function decodeQuizAnswers(searchParams: URLSearchParams): QuizAnswers {
  const answers: QuizAnswers = {};
  for (const [key, value] of searchParams.entries()) {
    if (value) {
      const num = Number(value);
      answers[key] = Number.isNaN(num) ? value : num;
    }
  }
  return answers;
}

/**
 * Build results URL with encoded answers.
 */
export function buildResultsUrl(
  vertical: VerticalSlug,
  answers: QuizAnswers
): string {
  const query = encodeQuizAnswers(answers);
  return `/results/${vertical}${query ? `?${query}` : ""}`;
}

/**
 * Parse results URL to get vertical and answers.
 */
export function parseResultsUrl(
  vertical: string,
  searchParams: URLSearchParams
): { vertical: VerticalSlug; answers: QuizAnswers } {
  return {
    vertical: vertical as VerticalSlug,
    answers: decodeQuizAnswers(searchParams),
  };
}
