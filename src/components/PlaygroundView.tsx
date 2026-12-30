import { ArrowRight, Lock, Plane } from 'lucide-react';
import { useState } from 'react';
import { CASE_STUDIES, CaseStudy } from '../data/portfolioData';
import { FallingWidgetsPreview } from './FallingWidgetsPreview';

interface PlaygroundViewProps {
  onOpenCaseStudy: (study: CaseStudy) => void;
}

type FilterId = 'all' | 'strategy' | 'systems' | 'research' | 'nda';

const FILTERS: { id: FilterId; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'strategy', label: 'Strategy' },
  { id: 'systems', label: 'Systems' },
  { id: 'research', label: 'Research' },
  { id: 'nda', label: 'NDA' },
];

function matchesFilter(study: CaseStudy, filter: FilterId): boolean {
  if (filter === 'all') return true;
  if (filter === 'nda') return Boolean(study.isLocked);
  const haystack = `${study.domain} ${study.role} ${study.tags.join(' ')}`.toLowerCase();
  if (filter === 'strategy') {
    return haystack.includes('strategy') || haystack.includes('management') || haystack.includes('workflow');
  }
  if (filter === 'systems') {
    return haystack.includes('system') || haystack.includes('governance') || haystack.includes('architecture');
  }
  if (filter === 'research') {
    return haystack.includes('research') || haystack.includes('audit') || haystack.includes('journey');
  }
  return true;
}

export function PlaygroundView({ onOpenCaseStudy }: PlaygroundViewProps) {
  const [activeFilter, setActiveFilter] = useState<FilterId>('all');

  const featuredStudy = CASE_STUDIES.find((c) => c.id === 'fennel') ?? CASE_STUDIES[0];
  const filteredStudies = CASE_STUDIES.filter((c) => matchesFilter(c, activeFilter));
  const gridStudies =
    activeFilter === 'all'
      ? CASE_STUDIES.filter((c) => c.id !== featuredStudy.id)
      : filteredStudies;

  return (
    <div className="space-y-8">
      {/* Page Title + Discipline Filter Chips */}
      <header className="animate-card-enter flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="font-serif text-[32px] sm:text-[36px] font-semibold tracking-tight text-[#1A1A18] leading-tight">
            My Work
          </h1>
        </div>

        <div
          role="tablist"
          aria-label="Filter case studies by discipline"
          className="flex overflow-x-auto pb-1 -mx-1 px-1 sm:flex-wrap sm:overflow-visible sm:pb-0 sm:mx-0 sm:px-0 items-center gap-1.5"
        >
          {FILTERS.map((f) => {
            const isActive = activeFilter === f.id;
            return (
              <button
                key={f.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveFilter(f.id)}
                data-cursor="Filter"
                className={`rounded-xl px-3 py-1.5 text-[12px] font-medium transition-colors whitespace-nowrap focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2F5BFF] ${
                  isActive
                    ? 'bg-[#0B1F16] text-[#FAF8F4]'
                    : 'border border-[#E3DDD0] bg-[#FAF8F4] text-[#4F4D46] hover:bg-white hover:border-[#CBC3B3]'
                }`}
              >
                {f.label}
              </button>
            );
          })}
        </div>
      </header>

      {/* Top Fennel Banner Card (shown in All view — Peach, no Featured tag) */}
      {activeFilter === 'all' && (
        <article
          onClick={() => onOpenCaseStudy(featuredStudy)}
          data-cursor="Open"
          style={{
            animationDelay: '50ms',
            backgroundColor: featuredStudy.surfaceBg,
            borderColor: featuredStudy.surfaceBorder ?? 'transparent',
          }}
          className="animate-card-enter group relative rounded-[26px] border p-5 sm:p-6 shadow-[0_14px_34px_rgba(26,26,24,0.08)] cursor-pointer transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1 hover:shadow-[0_20px_42px_rgba(26,26,24,0.14)]"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            {/* Left Animation Stage */}
            <div className="lg:col-span-6">
              <FallingWidgetsPreview id={featuredStudy.id} size="featured" />
            </div>

            {/* Right Narrative & CTA */}
            <div className="lg:col-span-6 flex flex-col justify-between space-y-4">
              <div>
                <div
                  className="flex items-center gap-2 text-[11px] font-mono uppercase tracking-wider"
                  style={{ color: featuredStudy.mutedTextColor }}
                >
                  <span>{featuredStudy.domain}</span>
                  <span>&middot;</span>
                  <span>{featuredStudy.role}</span>
                </div>
                <h2
                  className="mt-1.5 font-serif text-[28px] sm:text-[32px] font-semibold tracking-tight leading-tight"
                  style={{ color: featuredStudy.textColor }}
                >
                  {featuredStudy.title}
                </h2>
                <p
                  className="mt-2 text-[14px] leading-relaxed"
                  style={{ color: featuredStudy.mutedTextColor }}
                >
                  {featuredStudy.cardBlurb}
                </p>
                {featuredStudy.highlights[0] && (
                  <p
                    className="mt-2 text-[12.5px] leading-snug"
                    style={{ color: featuredStudy.textColor }}
                  >
                    <span className="font-semibold">Key takeaway:</span>{' '}
                    <span style={{ color: featuredStudy.mutedTextColor }}>
                      {featuredStudy.highlights[0].title}
                    </span>
                  </p>
                )}

                {/* Tags */}
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {featuredStudy.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-[#261F1C]/12 bg-[#261F1C]/8 px-2.5 py-1 text-[11px] font-medium text-[#3F312B]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Scannable Impact Highlights */}
                {featuredStudy.outcomes.length > 0 && (
                  <div className="mt-4 grid grid-cols-3 gap-2 pt-3 border-t border-[#261F1C]/12">
                    {featuredStudy.outcomes.slice(0, 3).map((m) => (
                      <div key={m.label} className="min-w-0">
                        <div
                          className="text-[16px] sm:text-[18px] font-bold tabular-nums leading-tight"
                          style={{ color: featuredStudy.textColor }}
                        >
                          {m.value}
                        </div>
                        <div
                          className="mt-0.5 text-[10.5px] leading-snug truncate"
                          style={{ color: featuredStudy.mutedTextColor }}
                        >
                          {m.label}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onOpenCaseStudy(featuredStudy);
                }}
                data-cursor="Open"
                style={{ backgroundColor: featuredStudy.buttonBg }}
                className="w-full inline-flex items-center justify-center gap-2 rounded-xl px-5 py-3 text-[13.5px] font-semibold text-[#FAF8F4] transition-all duration-150 group-hover:brightness-115 active:scale-[0.99]"
              >
                <span>Peek inside {featuredStudy.title}</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-1" />
              </button>
            </div>
          </div>
        </article>
      )}

      {/* Projects Grid */}
      <section aria-label="All Projects" className="space-y-4">
        <div className="flex items-center justify-between gap-3">
          <h2 className="font-serif text-[22px] sm:text-[24px] font-semibold tracking-tight text-[#1A1A18] leading-tight">
            {activeFilter === 'all'
              ? 'All Projects'
              : `${FILTERS.find((f) => f.id === activeFilter)?.label ?? 'Filtered'} Projects (${gridStudies.length})`}
          </h2>
          <span className="hidden sm:inline-flex text-[12.5px] text-[#757168] items-center gap-1.5">
            <Plane className="h-3.5 w-3.5 text-[#2F5BFF]" />
            <span>Opens full interactive case study</span>
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 items-stretch">
          {gridStudies.map((study, idx) => (
            <article
              key={study.id}
              onClick={() => onOpenCaseStudy(study)}
              data-cursor={study.isLocked ? 'Request' : 'Open'}
              style={{
                animationDelay: `${110 + idx * 70}ms`,
                backgroundColor: study.surfaceBg,
                borderColor: study.surfaceBorder ?? 'transparent',
              }}
              className="animate-card-enter group rounded-[22px] border p-3.5 flex flex-col justify-between shadow-xs transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1.5 hover:shadow-[0_18px_36px_rgba(26,26,24,0.14)] cursor-pointer"
            >
              <div>
                <FallingWidgetsPreview id={study.id} size="card" />

                <div className="px-1.5 pt-4 pb-3">
                  <div className="flex items-center justify-between gap-2">
                    <h3
                      className="font-serif text-[20px] font-semibold tracking-tight"
                      style={{ color: study.textColor }}
                    >
                      {study.title}
                    </h3>
                    {study.isLocked ? (
                      <span className="inline-flex items-center gap-1 rounded bg-[#162030] px-2 py-0.5 font-mono text-[9.5px] font-medium uppercase tracking-wider text-[#F5D799] shrink-0">
                        <Lock className="h-2.5 w-2.5" />
                        <span>NDA · Locked</span>
                      </span>
                    ) : (
                      <span className="rounded bg-black/8 px-2 py-0.5 font-mono text-[9.5px] font-medium uppercase tracking-wider text-[#1A1A18]/75 shrink-0">
                        Case Study
                      </span>
                    )}
                  </div>

                  <p
                    className="mt-1.5 text-[13px] leading-snug"
                    style={{ color: study.mutedTextColor }}
                  >
                    {study.cardBlurb}
                  </p>
                  {study.highlights[0] && (
                    <p
                      className="mt-2 text-[11.5px] leading-snug"
                      style={{ color: study.textColor }}
                    >
                      <span className="font-semibold">Takeaway:</span>{' '}
                      <span style={{ color: study.mutedTextColor }}>
                        {study.highlights[0].title}
                      </span>
                    </p>
                  )}

                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {study.tags.slice(0, 3).map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full bg-black/8 px-2.5 py-0.5 text-[10.5px] font-medium"
                        style={{ color: study.textColor }}
                      >
                        {tag}
                      </span>
                    ))}
                    {study.tags.length > 3 && (
                      <span
                        className="px-1 py-0.5 text-[10.5px] font-medium"
                        style={{ color: study.mutedTextColor }}
                      >
                        +{study.tags.length - 3}
                      </span>
                    )}
                  </div>

                  {study.outcomes.length > 0 && (
                    <div className="mt-3.5 pt-2.5 border-t border-black/10 grid grid-cols-2 gap-2">
                      {study.outcomes.slice(0, 2).map((m) => (
                        <div key={m.label} className="min-w-0">
                          <div
                            className="text-[15px] font-bold tabular-nums leading-tight"
                            style={{ color: study.textColor }}
                          >
                            {m.value}
                          </div>
                          <div
                            className="text-[10.5px] leading-snug truncate"
                            style={{ color: study.mutedTextColor }}
                          >
                            {m.label}
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>

              <div className="px-1.5 pt-1">
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    onOpenCaseStudy(study);
                  }}
                  data-cursor={study.isLocked ? 'Request' : 'Open'}
                  style={{ backgroundColor: study.buttonBg }}
                  className="w-full inline-flex items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-[13px] font-semibold text-[#FAF8F4] transition-all duration-150 group-hover:brightness-115 active:scale-[0.98]"
                >
                  {study.isLocked ? (
                    <>
                      <Lock className="h-3.5 w-3.5 text-[#F5D799]" />
                      <span>Request Access</span>
                    </>
                  ) : (
                    <>
                      <span>Peek inside {study.shortTitle ?? study.title}</span>
                      <ArrowRight className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-1" />
                    </>
                  )}
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
