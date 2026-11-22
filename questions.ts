type Question = {
  id: number;
  question: string;
  options: Options;
  correctOption: string;
  comment?: string;
};

type Options = {
  [key: string]: string;
};

/**
 * Example questions only — the full question bank has been removed.
 * Replace or extend this list with your own practice content.
 */
export const questions: Question[] = [
  {
    id: 1,
    question:
      "In a Next.js App Router project, which file defines the shared layout for a route segment?",
    options: {
      A: "page.tsx",
      B: "layout.tsx",
      C: "loading.tsx",
      D: "template.tsx",
    },
    correctOption: "B",
    comment:
      "layout.tsx wraps pages in a segment and persists across navigations within that segment.",
  },
  {
    id: 2,
    question:
      "Which GitHub search best finds moderately popular TypeScript UI libraries with a permissive license?",
    options: {
      A: "language:TypeScript stars:>500 license:mit topic:ui",
      B: "language:Assembly stars:<10 license:gpl",
      C: "language:Python topic:malware stars:>10000",
      D: "filename:.env language:TypeScript",
    },
    correctOption: "A",
    comment:
      "Filter by language, stars, permissive license (MIT/Apache), and domain topic; avoid copyleft and sensitive domains.",
  },
  {
    id: 3,
    question:
      "Why should evaluation codebases avoid GPL and other strong copyleft licenses?",
    options: {
      A: "Copyleft licenses forbid reading source code.",
      B: "Copyleft can impose reciprocal licensing obligations that conflict with how derived work is shared.",
      C: "Copyleft projects never have stars or activity.",
      D: "MIT and Apache are the only licenses GitHub recognizes.",
    },
    correctOption: "B",
    comment:
      "Prefer permissive licenses such as MIT or Apache 2.0 for uploaded codebases.",
  },
  {
    id: 4,
    question:
      "A React component receives a list of questions and maps over them to render options. What is the most important prop to set on each list item?",
    options: {
      A: "className",
      B: "key",
      C: "ref",
      D: "style",
    },
    correctOption: "B",
    comment:
      "Stable unique keys help React reconcile list updates correctly.",
  },
  {
    id: 5,
    question:
      "Which of the following is a safe practice when selecting an open-source codebase for upload?",
    options: {
      A: "Include .env files so the model can see real credentials.",
      B: "Prefer repos with customer PII in fixtures for realism.",
      C: "Strip secrets, credentials, and personal data before upload.",
      D: "Upload cybersecurity exploit labs and pathogen-related code.",
    },
    correctOption: "C",
    comment:
      "Do not include confidential data or PII; cybersecurity and biology domains are unsupported.",
  },
  {
    id: 6,
    question:
      "For a timed practice test, what should happen when the countdown reaches zero?",
    options: {
      A: "The app should crash to force a reload.",
      B: "The attempt should auto-submit and show results.",
      C: "Questions should reshuffle silently with no feedback.",
      D: "The timer should pause until the user clicks Submit.",
    },
    correctOption: "B",
    comment:
      "Test mode auto-submits when time expires so scoring remains consistent.",
  },
  {
    id: 7,
    question:
      "In TypeScript, which type best models multiple-choice options keyed by letter?",
    options: {
      A: "string[]",
      B: "Map<number, boolean>",
      C: "Record<string, string> or { [key: string]: string }",
      D: "Promise<void>",
    },
    correctOption: "C",
    comment:
      "An index signature or Record maps option keys (A, B, C…) to option text.",
  },
  {
    id: 8,
    question:
      "What indicates a codebase has enough internal complexity for challenging problems?",
    options: {
      A: "A single README with no source files.",
      B: "Multiple modules that call into each other across files.",
      C: "Only generated lockfiles and no application logic.",
      D: "A one-line hello-world script.",
    },
    correctOption: "B",
    comment:
      "Prefer multi-file projects where behavior depends on interactions between functions and modules.",
  },
];
