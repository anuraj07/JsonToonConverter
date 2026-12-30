export interface NavLinkItem {
  label: string;
  href: string;
}

export interface StepItem {
  title: string;
  description: string;
  icon: 'paste' | 'convert' | 'copy';
}

export interface ComparisonRow {
  feature: string;
  json: string;
  toon: string;
  highlightToon?: boolean;
}

export interface FAQItem {
  question: string;
  answer: string;
}

export const SAMPLE_JSON = {
  name: 'Alex Rivera',
  age: 22,
  isStudent: true,
  courses: [
    { title: 'Machine Learning', credits: 4 },
    { title: 'Distributed Systems', credits: 4 },
    { title: 'Compiler Design', credits: 3 },
  ],
};

export const NAV_LINKS: NavLinkItem[] = [
  { label: 'How It Works', href: '#how-it-works' },
  { label: 'JSON vs TOON', href: '#json-vs-toon' },
  { label: 'FAQ', href: '#faq' },
];

export const HOW_IT_WORKS_STEPS: StepItem[] = [
  {
    title: '1. Paste JSON Payload',
    description:
      'Drop any API response, config object, or array of records into the JSON Input editor, or click Sample to test immediately.',
    icon: 'paste',
  },
  {
    title: '2. Convert Locally',
    description:
      'Click Convert to transform braces, quotes, and repeated keys into indentation-based TOON syntax right inside your browser.',
    icon: 'convert',
  },
  {
    title: '3. Copy & Prompt',
    description:
      'Inspect your exact token reduction in Conversion Statistics, then copy the compact TOON output straight into your LLM prompt.',
    icon: 'copy',
  },
];

export const COMPARISON_ROWS: ComparisonRow[] = [
  {
    feature: 'Syntax Overhead',
    json: 'Quotes, braces, brackets, and commas on every property',
    toon: 'Clean indentation with unquoted keys and inline arrays',
  },
  {
    feature: 'Token Efficiency',
    json: 'Baseline (100% token footprint)',
    toon: '30–60% fewer tokens per payload',
    highlightToon: true,
  },
  {
    feature: 'Array Representation',
    json: 'Repeats every key name across object arrays',
    toon: 'Declares length and schema once via compact headers',
  },
  {
    feature: 'LLM Readability',
    json: 'High structural noise in long contexts',
    toon: 'Zero-shot readable with explicit array lengths',
  },
];

export const FAQ_ITEMS: FAQItem[] = [
  {
    question: 'What is TOON?',
    answer:
      'TOON (Token-Oriented Object Notation) is a compact, human-readable serialization format designed specifically for Large Language Model prompts. It replaces repetitive JSON punctuation with clean indentation and tabular array headers.',
  },
  {
    question: 'What is this JSON to TOON converter?',
    answer:
      'It is a fast, client-side developer workbench that transforms standard JSON payloads into TOON format and calculates live token counts and savings before you paste data into an LLM prompt.',
  },
  {
    question: 'How much can I save by using a JSON to TOON converter?',
    answer:
      'Most structured payloads achieve 30% to 60% token reduction compared to formatted JSON, with uniform arrays of objects seeing the largest savings because keys are declared once instead of repeated per item.',
  },
  {
    question: 'Do LLMs understand TOON format from a JSON to TOON converter?',
    answer:
      'Yes. Modern frontier models like GPT, Claude, and Gemini parse TOON zero-shot because its YAML-like key-value pairs and explicit array length markers are unambiguous and self-describing.',
  },
  {
    question: 'Is my data safe when using the JSON to TOON converter?',
    answer:
      'Yes. Every conversion, formatting pass, and token calculation runs 100% locally in your browser. Nothing is transmitted to or stored on any external server.',
  },
];
