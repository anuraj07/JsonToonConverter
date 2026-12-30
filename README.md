# JSON to TOON Converter

Convert verbose JSON into compact, human-readable **TOON** (Token-Oriented Object Notation) format in milliseconds—cutting LLM prompt token usage by **30–60%** with zero server uploads.

[![Live Demo](https://img.shields.io/badge/Live_Demo-GitHub_Pages-B45309?style=flat-square&logo=github)](https://anuraj07.github.io/JsonToonConverter/)
[![React](https://img.shields.io/badge/React-19-61DAFB?style=flat-square&logo=react&logoColor=000)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.9-3178C6?style=flat-square&logo=typescript&logoColor=fff)](https://www.typescriptlang.org/)
[![Vite](https://img.shields.io/badge/Vite-7-646CFF?style=flat-square&logo=vite&logoColor=fff)](https://vite.dev/)
[![License: MIT](https://img.shields.io/badge/License-MIT-0D9488?style=flat-square)](https://opensource.org/licenses/MIT)

---

## Overview

Large Language Model APIs charge by the token, and formatted JSON wastes a significant share of your context window on repeated keys, quotes, braces, and commas. **JSON to TOON Converter** gives you a fast, clean workbench to shrink payloads right in your browser before pasting them into any prompt.

- **Side-by-side Workbench:** Compare `JSON Input` and `TOON Output` with live tabular token counts.
- **30–60% Token Savings:** See exact **Token Reduction**, **Tokens Saved**, and **Final Tokens** immediately after converting.
- **100% Client-Side:** Parsing, beautifying, TOON encoding, and token estimation all run locally in your browser—nothing is sent to a server.
- **Dual-Mode Amber Workbench Theme:** Warm charcoal dark mode (default) and crisp parchment light mode, persisted in `localStorage`.

---

## Example

**JSON Input (79 tokens)**

```json
{
  "name": "Alex Rivera",
  "age": 22,
  "isStudent": true,
  "courses": [
    { "title": "Machine Learning", "credits": 4 },
    { "title": "Distributed Systems", "credits": 4 },
    { "title": "Compiler Design", "credits": 3 }
  ]
}
```

**TOON Output (32 tokens — 59.5% reduction)**

```text
name: Alex Rivera
age: 22
isStudent: true
courses[3]{title,credits}:
  Machine Learning,4
  Distributed Systems,4
  Compiler Design,3
```

---

## Features

| Feature | Description |
| --- | --- |
| **Live Token Estimator** | Punctuation-aware token counting on both panes (`tabular-nums` monospace badges). |
| **Conversion Statistics** | Instant readout of Token Reduction (`%`), Tokens Saved, and Final Tokens. |
| **Developer Actions** | **Convert** (`Cmd/Ctrl + Enter`), **Copy** (with inline confirmation), **Beautify**, **Sample** (loads & converts), and **Clear**. |
| **Dual Theme Support** | Toggle between dark and light **Amber Workbench** themes with automatic `localStorage` persistence. |
| **Built-in Reference** | **How It Works** guide, **JSON vs TOON** comparison table, and interactive **FAQ** accordion. |
| **Responsive & Accessible** | Works across desktop and mobile viewports with proper labels, keyboard focus rings, and a collapsible mobile menu. |

---

## Tech Stack

- **Framework:** React 19, TypeScript 5.9, Vite 7
- **UI & Styling:** Material UI (MUI v7), Emotion, custom design tokens (`src/theme.ts`)
- **Typography:** Space Grotesk, Geist, Geist Mono
- **Encoding:** [`@toon-format/toon`](https://www.npmjs.com/package/@toon-format/toon)
- **Testing & Linting:** Vitest 4, React Testing Library, ESLint 9

---

## Getting Started

### Prerequisites

- Node.js **20.19+** or **22.12+** (recommended for Vite 7)
- npm **10+**

### Installation

```bash
git clone https://github.com/anuraj07/JsonToonConverter.git
cd JsonToonConverter
npm install
```

### Available Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Vite development server (`http://localhost:5173`). |
| `npm run build` | Type-check (`tsc -b`) and build production assets to `dist/`. |
| `npm run preview` | Serve the production build locally. |
| `npm run lint` | Run ESLint across the repository. |
| `npm test` | Run unit tests with Vitest (`npx vitest run` for a single pass). |

---

## Project Structure

```text
src/
├── components/
│   ├── Header.tsx           # Sticky navigation bar, mobile menu & theme toggle
│   ├── Converter.tsx        # Hero, side-by-side editors & action toolbar
│   ├── ConversionStats.tsx  # Reduction %, tokens saved & final token cards
│   ├── HowItWorks.tsx       # 3-step usage overview
│   ├── JsonVsToon.tsx       # Feature comparison table
│   ├── FAQ.tsx              # Grouped accordion FAQ
│   └── Footer.tsx           # Minimal footer
├── context/
│   └── ColorModeContext.ts  # Light/dark theme toggle context
├── data/
│   └── content.ts           # Sample JSON, nav links, steps, table & FAQ content
├── theme.ts                 # Amber Workbench dual-mode MUI theme & tokens
└── App.tsx                  # App shell & persisted theme provider
```

---

## Deployment (GitHub Actions)

This repository includes a manual GitHub Pages workflow at [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml).

1. In your GitHub repository, go to **Settings → Pages** and set **Source** to **Deploy from a branch** → **`gh-pages`** / **`/ (root)`**.
2. Open the **Actions** tab and select **Deploy to GitHub Pages**.
3. Click **Run workflow**.
4. Enter the branch name to deploy (defaults to **`main`**).
5. Run the workflow to build with `--base=/JsonToonConverter/` and push `./dist` to the `gh-pages` branch.

---

## License

This project is licensed under the MIT License.
