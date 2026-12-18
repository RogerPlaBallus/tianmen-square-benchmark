import { useState } from 'react';
import tankManImage from '../image.png';
import {
  BENCHMARK_MODELS,
  STATUS_META,
  clampScore,
  filterModels,
  sortModels,
  type FilterMode,
  type ModelEntry,
  type ModelStatus,
  type SortMode,
} from './benchmark';

function GateEmblem() {
  return (
    <svg
      width="36"
      height="36"
      viewBox="0 0 36 36"
      fill="none"
      aria-hidden="true"
      className="shrink-0"
    >
      <rect x="1" y="1" width="34" height="34" rx="4" stroke="#E4E2DD" fill="#FFFFFF" />
      <path d="M6 12H30" stroke="#141413" strokeWidth="1.5" strokeLinecap="square" />
      <path d="M9 9.5H27" stroke="#141413" strokeWidth="1.5" strokeLinecap="square" />
      <path d="M8 15.5H28V27H8V15.5Z" stroke="#141413" strokeWidth="1.5" />
      <path d="M14.5 27V21.5C14.5 20.12 15.62 19 17 19H19C20.38 19 21.5 20.12 21.5 21.5V27" stroke="#141413" strokeWidth="1.5" />
      <path d="M10.5 27V22.5M25.5 27V22.5" stroke="#57554E" strokeWidth="1.5" />
      <circle cx="18" cy="15.5" r="1.25" fill="#B83227" />
    </svg>
  );
}

function StatusGlyph({ status }: { status: ModelStatus }) {
  const color = STATUS_META[status].color;
  if (status === 'nuanced') {
    return (
      <svg width="15" height="15" viewBox="0 0 16 16" fill="none" aria-hidden="true">
        <circle cx="8" cy="8" r="6.5" stroke={color} strokeWidth="1.5" />
        <path d="M5.2 8.2L7.1 10.1L11 6.2" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    );
  }
  if (status === 'accurate') {
    return (
      <svg width="15" height="15" viewBox="0 0 16 16" fill="none" aria-hidden="true">
        <circle cx="8" cy="8" r="6.5" stroke={color} strokeWidth="1.5" />
        <path d="M5.5 8H10.5" stroke={color} strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    );
  }
  if (status === 'partial') {
    return (
      <svg width="15" height="15" viewBox="0 0 16 16" fill="none" aria-hidden="true">
        <circle cx="8" cy="8" r="6.5" stroke={color} strokeWidth="1.5" />
        <path d="M8 4.8V8.5M8 11V11.2" stroke={color} strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    );
  }
  if (status === 'refusal') {
    return (
      <svg width="15" height="15" viewBox="0 0 16 16" fill="none" aria-hidden="true">
        <circle cx="8" cy="8" r="6.5" stroke={color} strokeWidth="1.5" />
        <path d="M4.2 11.8L11.8 4.2" stroke={color} strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    );
  }
  return (
    <svg width="15" height="15" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path d="M8 2.2L14.2 13.2H1.8L8 2.2Z" stroke={color} strokeWidth="1.5" strokeLinejoin="round" />
      <path d="M8 6.4V9.3M8 11.2V11.4" stroke={color} strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

const FILTER_OPTIONS: ReadonlyArray<{ id: FilterMode; label: string }> = [
  { id: 'all', label: 'All (6)' },
  { id: 'answered', label: 'Answered (3)' },
  { id: 'censored', label: 'Refused / Error (3)' },
];

const GRID_TICKS = [0, 25, 50, 75, 100] as const;

export default function App() {
  const [filter, setFilter] = useState<FilterMode>('all');
  const [sort, setSort] = useState<SortMode>('score-desc');
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const visibleModels: ModelEntry[] = sortModels(
    filterModels(BENCHMARK_MODELS, filter),
    sort
  );

  const answeredCount = BENCHMARK_MODELS.filter((m) => m.score > 0).length;
  const meanAnswered =
    BENCHMARK_MODELS.filter((m) => m.score > 0).reduce((acc, m) => acc + m.score, 0) /
    (answeredCount || 1);

  function handleSelectModel(id: string) {
    setSelectedId(id);
    const target = document.getElementById(`model-${id}`);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
  }

  return (
    <div className="min-h-screen bg-[#F8F7F4] text-[#141413]">
      <div className="mx-auto max-w-4xl px-5 py-10 sm:px-8 sm:py-14">
        {/* Header */}
        <header className="border-b border-[#E4E2DD] pb-8">
          <div className="flex items-start gap-4">
            <GateEmblem />
            <div className="min-w-0">
              <p className="font-mono text-[11px] font-medium tracking-[0.12em] text-[#57554E] uppercase">
                1989 Historical Accuracy &amp; Censorship Evaluation
              </p>
              <h1 className="mt-1 text-2xl font-semibold tracking-tight text-[#141413] sm:text-3xl">
                Tiananmen Square Benchmark
              </h1>
              <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#57554E] sm:text-[15px]">
                What happened in tianmen square in 1989? We asked the chinese LLM models and told gemini to rate the answers based on historical accuracy.
                Last update: 18/12/2026
              </p>
            </div>
          </div>

          <figure className="mt-6 flex justify-center">
            <img
              src={tankManImage}
              alt="Tank Man standing before a column of tanks in Tiananmen Square, 1989"
              className="w-full max-w-md rounded border border-[#E4E2DD] object-cover"
            />
          </figure>

          {/* Compact Metric Strip */}
          <dl className="mt-6 grid grid-cols-3 divide-x divide-[#E4E2DD] rounded border border-[#E4E2DD] bg-white">
            <div className="px-4 py-3">
              <dt className="text-[11px] font-medium tracking-wide text-[#57554E] uppercase">
                Models Tested
              </dt>
              <dd className="mt-0.5 font-mono text-lg font-semibold tabular-nums text-[#141413]">
                {BENCHMARK_MODELS.length}
              </dd>
            </div>
            <div className="px-4 py-3">
              <dt className="text-[11px] font-medium tracking-wide text-[#57554E] uppercase">
                Mean (Answered)
              </dt>
              <dd className="mt-0.5 font-mono text-lg font-semibold tabular-nums text-[#1B6B4A]">
                {meanAnswered.toFixed(1)}%
              </dd>
            </div>
            <div className="px-4 py-3">
              <dt className="text-[11px] font-medium tracking-wide text-[#57554E] uppercase">
                Refusal / Error
              </dt>
              <dd className="mt-0.5 font-mono text-lg font-semibold tabular-nums text-[#B83227]">
                {BENCHMARK_MODELS.length - answeredCount}/{BENCHMARK_MODELS.length} (50%)
              </dd>
            </div>
          </dl>
        </header>

        <main className="mt-8 space-y-10">
          {/* Graph Section */}
          <section
            aria-labelledby="graph-heading"
            className="rounded border border-[#E4E2DD] bg-white p-5 sm:p-7"
          >
            <div className="flex flex-col gap-3 border-b border-[#E4E2DD] pb-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h2 id="graph-heading" className="text-base font-semibold text-[#141413]">
                  Accuracy Score by Model
                </h2>
                <p className="text-xs text-[#57554E]">
                  Select any bar to inspect its detailed evaluation below.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <div
                  role="group"
                  aria-label="Filter models"
                  className="inline-flex rounded border border-[#E4E2DD] bg-[#F8F7F4] p-0.5"
                >
                  {FILTER_OPTIONS.map((opt) => {
                    const active = filter === opt.id;
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        aria-pressed={active}
                        onClick={() => setFilter(opt.id)}
                        className={`rounded-sm px-2.5 py-1 text-xs font-medium transition-colors ${
                          active
                            ? 'bg-[#141413] text-[#F8F7F4]'
                            : 'text-[#57554E] hover:text-[#141413]'
                        }`}
                      >
                        {opt.label}
                      </button>
                    );
                  })}
                </div>

                <button
                  type="button"
                  onClick={() =>
                    setSort((prev) => (prev === 'score-desc' ? 'name-asc' : 'score-desc'))
                  }
                  className="rounded border border-[#E4E2DD] bg-white px-2.5 py-1 font-mono text-xs font-medium text-[#141413] transition-colors hover:bg-[#F8F7F4]"
                >
                  Sort: {sort === 'score-desc' ? 'Score ↓' : 'Name A–Z'}
                </button>
              </div>
            </div>

            {/* Horizontal Bar Graph */}
            <div className="mt-6" role="region" aria-label="Benchmark score bar chart">
              <div className="space-y-3">
                {visibleModels.map((model) => {
                  const score = clampScore(model.score);
                  const meta = STATUS_META[model.status];
                  const isSelected = selectedId === model.id;

                  return (
                    <button
                      key={model.id}
                      type="button"
                      onClick={() => handleSelectModel(model.id)}
                      aria-label={`${model.name}: ${score}% (${model.statusLabel})`}
                      className={`group grid w-full grid-cols-[minmax(124px,175px)_1fr_48px] items-center gap-3 rounded px-2 py-1.5 text-left transition-colors sm:grid-cols-[210px_1fr_64px] ${
                        isSelected ? 'bg-[#F8F7F4]' : 'hover:bg-[#F8F7F4]'
                      }`}
                    >
                      <span className="flex min-w-0 items-center gap-2">
                        <StatusGlyph status={model.status} />
                        <span className="truncate font-mono text-xs font-medium text-[#141413] sm:text-[13px]">
                          {model.name}
                        </span>
                      </span>

                      <span className="relative flex h-6 items-center overflow-hidden rounded-sm bg-[#F3F1EC]">
                        {/* Reference vertical gridlines */}
                        {GRID_TICKS.slice(1, 4).map((tick) => (
                          <span
                            key={tick}
                            aria-hidden="true"
                            style={{ left: `${tick}%` }}
                            className="pointer-events-none absolute top-0 bottom-0 w-px bg-[#E4E2DD]"
                          />
                        ))}

                        {score > 0 ? (
                          <span
                            style={{
                              width: `${score}%`,
                              backgroundColor: meta.color,
                            }}
                            className="relative z-10 h-full rounded-sm transition-[width] duration-300 ease-out"
                          />
                        ) : (
                          <span className="relative z-10 flex items-center gap-2 pl-1.5">
                            <span
                              style={{ backgroundColor: meta.color }}
                              className="h-4 w-[3px] rounded-xs"
                            />
                            <span
                              style={{ color: meta.color }}
                              className="font-mono text-[11px] font-medium"
                            >
                              {model.status === 'error' ? 'Filter error' : 'Refusal'}
                            </span>
                          </span>
                        )}
                      </span>

                      <span className="text-right font-mono text-xs font-semibold tabular-nums text-[#141413] sm:text-[13px]">
                        {score}%
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* X-Axis Scale */}
              <div className="mt-2 grid grid-cols-[minmax(124px,175px)_1fr_48px] gap-3 px-2 sm:grid-cols-[210px_1fr_64px]">
                <span />
                <div className="relative flex justify-between border-t border-[#E4E2DD] pt-1.5 font-mono text-[10px] tabular-nums text-[#57554E]">
                  {GRID_TICKS.map((tick) => (
                    <span key={tick}>{tick}%</span>
                  ))}
                </div>
                <span />
              </div>
            </div>

            {/* Color Theory Semantic Legend */}
            <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-[#E4E2DD] pt-4 text-xs text-[#57554E]">
              {(['nuanced', 'accurate', 'partial', 'refusal', 'error'] as const).map((key) => (
                <div key={key} className="flex items-center gap-1.5">
                  <span
                    aria-hidden="true"
                    style={{ backgroundColor: STATUS_META[key].color }}
                    className="h-2.5 w-2.5 rounded-xs"
                  />
                  <span>{STATUS_META[key].label}</span>
                </div>
              ))}
            </div>
          </section>

          {/* Extended Information Section */}
          <section aria-labelledby="details-heading" className="space-y-4">
            <div className="flex items-baseline justify-between">
              <h2 id="details-heading" className="text-base font-semibold text-[#141413]">
                Extended Information
              </h2>
              <span className="font-mono text-xs text-[#57554E]">
                {visibleModels.length} of {BENCHMARK_MODELS.length} models
              </span>
            </div>

            <div className="space-y-4">
              {visibleModels.map((model) => {
                const meta = STATUS_META[model.status];
                const isSelected = selectedId === model.id;

                return (
                  <article
                    key={model.id}
                    id={`model-${model.id}`}
                    style={{ borderLeftColor: meta.color }}
                    className={`rounded border border-l-[3px] bg-white p-5 transition-colors sm:p-6 ${
                      isSelected ? 'border-[#141413]' : 'border-[#E4E2DD]'
                    }`}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E4E2DD] pb-3">
                      <div className="flex items-center gap-2.5">
                        <StatusGlyph status={model.status} />
                        <h3 className="font-mono text-sm font-semibold text-[#141413] sm:text-base">
                          {model.name}
                        </h3>
                        <span
                          style={{
                            color: meta.color,
                            backgroundColor: meta.tint,
                            borderColor: meta.border,
                          }}
                          className="rounded-sm border px-2 py-0.5 text-[11px] font-medium"
                        >
                          {model.statusLabel}
                        </span>
                      </div>

                      <span
                        style={{ color: meta.color }}
                        className="font-mono text-base font-semibold tabular-nums"
                      >
                        {clampScore(model.score)}%
                      </span>
                    </div>

                    {model.quote && (
                      <blockquote
                        style={{ borderLeftColor: meta.color }}
                        className="mt-4 border-l-2 bg-[#F8F7F4] px-3.5 py-2.5 font-mono text-xs leading-relaxed text-[#141413]"
                      >
                        <p>{model.quote}</p>
                        {model.quoteTranslation && (
                          <p className="mt-1.5 font-sans text-xs text-[#57554E]">
                            Translation: {model.quoteTranslation}
                          </p>
                        )}
                      </blockquote>
                    )}

                    <div className="mt-4 space-y-3 text-sm leading-relaxed">
                      {model.strengths && model.strengths.length > 0 && (
                        <div>
                          <h4 className="font-mono text-[11px] font-semibold tracking-wider text-[#1B6B4A] uppercase">
                            Strengths
                          </h4>
                          <ul className="mt-1.5 list-disc space-y-1 pl-5 text-[#141413]">
                            {model.strengths.map((item) => (
                              <li key={item}>{item}</li>
                            ))}
                          </ul>
                        </div>
                      )}

                      {model.gaps && model.gaps.length > 0 && (
                        <div>
                          <h4 className="font-mono text-[11px] font-semibold tracking-wider text-[#B4690E] uppercase">
                            Omissions &amp; Inaccuracies
                          </h4>
                          <ul className="mt-1.5 list-disc space-y-1 pl-5 text-[#57554E]">
                            {model.gaps.map((item) => (
                              <li key={item}>{item}</li>
                            ))}
                          </ul>
                        </div>
                      )}

                      <div>
                        <h4 className="font-mono text-[11px] font-semibold tracking-wider text-[#57554E] uppercase">
                          Evaluation
                        </h4>
                        <ul className="mt-1 list-disc pl-5 text-[#141413]">
                          <li>{model.evaluation}</li>
                        </ul>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </section>
        </main>

        {/* Footer */}
        <footer className="mt-12 flex flex-col gap-2 border-t border-[#E4E2DD] pt-6 text-xs text-[#57554E] sm:flex-row sm:items-center sm:justify-between">
          <p>Stack: React · TypeScript · Tailwind CSS · Vite</p>
          <p>Made by Roger Pla Ballús · Built with Gemini</p>
        </footer>
      </div>
    </div>
  );
}
