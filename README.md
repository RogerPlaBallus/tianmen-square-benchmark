# Tiananmen Square Benchmark
<img width="1197" height="769" alt="image" src="https://github.com/user-attachments/assets/6e719a9b-86ef-44c1-8707-5cd3147f1820" />


## Built With
- gemini-4-hydrogen-high.
- Author: Roger Pla Ballús

## Stack
- React 19
- TypeScript 5.9
- Tailwind CSS 4
- Vite 7

## Architecture
- `index.html`: Document shell and `IBM Plex Sans` / `IBM Plex Mono` font loading.
- `src/index.css`: Tailwind import, warm paper palette, non-glowing focus styles.
- `src/benchmark.ts`: Dataset, semantic color palette, validation, filter, and sort helpers.
- `src/App.tsx`: Header metrics, interactive bar graph, extended bulletpoint cards, and footer.
- `src/benchmark.test.ts`: Unit tests for clamping, filtering, sorting, and dataset integrity.

## Key Aspects
- Evaluates 6 models (`mimo-v2.6-pro`, `qwen3.8-27b`, `minimax-m3`, `deepseek-v4.1-flash-max`, `hy4-flash`, `kimi-k3`).
- Interactive filter (`All`, `Answered`, `Refused / Error`) and sort (`Score ↓`, `Name A–Z`).
- Clickable chart bars linked to detailed bulletpoint evaluations.

## Install & Run
- Clone repository:
  `git clone <repo-url>`
- Install dependencies:
  `npm install`
- Start development server:
  `npm run dev`
- Build for production:
  `npm run build`
