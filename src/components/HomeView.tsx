import { ArrowRight, Coffee } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import {
  CaseStudy,
  HOME_CASE_STUDIES,
  INDUSTRY_BREAKDOWN,
  LEADERSHIP_RITUALS,
  MENTOR_STORIES,
  NavSectionId,
  TIMELINE_MILESTONES,
} from '../data/portfolioData';
import { DesignExperimentsCanvas } from './DesignExperimentsCanvas';
import { FallingWidgetsPreview } from './FallingWidgetsPreview';

interface HomeViewProps {
  onOpenCaseStudy: (study: CaseStudy) => void;
  onNavigate: (section: NavSectionId) => void;
}

const ROTATING_STATUSES = [
  'Open to work',
  'Open to explore',
  'Open to opportunities',
  'Open to networking',
  'Open to experiences',
];

export function HomeView({
  onOpenCaseStudy,
  onNavigate,
}: HomeViewProps) {
  const greeting = useMemo(() => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good Morning, Friend';
    if (hour < 17) return 'Good Afternoon, Friend';
    return 'Good Evening, Friend';
  }, []);

  const [statusIdx, setStatusIdx] = useState(0);
  const [selectedYear, setSelectedYear] = useState<string>('Now');
  const [industryIdx, setIndustryIdx] = useState<number>(0);
  const [activeMentorIdx, setActiveMentorIdx] = useState<number>(0);
  const [ritualIdx, setRitualIdx] = useState<number>(0);
  const [waveTick, setWaveTick] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setStatusIdx((prev) => (prev + 1) % ROTATING_STATUSES.length);
    }, 2400);
    return () => window.clearInterval(timer);
  }, []);

  const activeMilestone =
    TIMELINE_MILESTONES.find((m) => m.year === selectedYear) ?? TIMELINE_MILESTONES[4];
  const activeIndustry =
    INDUSTRY_BREAKDOWN[industryIdx] ?? INDUSTRY_BREAKDOWN[0];
  const activeMentor = MENTOR_STORIES[activeMentorIdx] ?? MENTOR_STORIES[0];
  const activeRitual = LEADERSHIP_RITUALS[ritualIdx] ?? LEADERSHIP_RITUALS[0];

  return (
    <div className="space-y-4 sm:space-y-5">
      {/* Greeting Header */}
      <header className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <button
            type="button"
            onClick={() => setWaveTick((t) => t + 1)}
            data-cursor="Wave"
            className="hover-wave group inline-flex items-center gap-2 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2F5BFF] rounded-xl"
          >
            <h1 className="font-serif text-[32px] sm:text-[36px] font-semibold tracking-tight text-[#1A1A18] leading-tight">
              {greeting}
            </h1>
            <span
              key={waveTick}
              className="wave-emoji animate-wave-hand text-[24px] sm:text-[27px] select-none"
              aria-hidden="true"
            >
              👋
            </span>
          </button>
          <p className="mt-1 text-[14px] leading-relaxed text-[#6B675E]">
            Thanks for stopping by my little corner of the internet
          </p>
        </div>

        {/* Dynamic Rotating Status Pill with Pulsing Indicator & Vertical Slide */}
        <button
          type="button"
          onClick={() => onNavigate('contact')}
          data-cursor="Let's Chat"
          className="group inline-flex items-center gap-2 self-start rounded-full border border-[#BFE6D2] bg-[#E3F4EB] px-4 py-1.5 text-[13px] font-medium text-[#116A47] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#D5EEDF] hover:border-[#9AD6B7] hover:shadow-xs whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#116A47]"
        >
          <span className="relative flex h-2 w-2 shrink-0" aria-hidden="true">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#116A47] opacity-60" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-[#116A47]" />
          </span>
          <Coffee className="h-3.5 w-3.5 shrink-0 transition-transform duration-200 group-hover:rotate-6" />
          <span className="overflow-hidden h-[20px] inline-flex items-center min-w-[142px]">
            <span
              key={statusIdx}
              className="inline-block animate-pill-slide text-left"
            >
              {ROTATING_STATUSES[statusIdx]}
            </span>
          </span>
        </button>
      </header>

      {/* Editorial Showcase Frame */}
      <section
        aria-label="Case studies"
        className="animate-card-enter rounded-[24px] border border-[#E2DDD0] bg-[#EFECE4]/90 backdrop-blur-[2px] p-4 shadow-[0_12px_32px_rgba(26,26,24,0.06)]"
      >
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-stretch">
          {HOME_CASE_STUDIES.map((study, idx) => (
            <article
              key={study.id}
              onClick={() => onOpenCaseStudy(study)}
              data-cursor="Open"
              style={{
                backgroundColor: study.surfaceBg,
                borderColor: study.surfaceBorder ?? 'transparent',
                animationDelay: `${60 + idx * 70}ms`,
              }}
              className={`animate-card-enter group relative flex flex-col justify-between rounded-[18px] p-3.5 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1.5 hover:shadow-[0_18px_34px_rgba(26,26,24,0.14)] cursor-pointer ${
                study.surfaceBorder ? 'border' : ''
              }`}
            >
              <div>
                <FallingWidgetsPreview id={study.id} size="compact" />

                <div className="mt-3 flex items-center justify-between gap-2">
                  <h3
                    className="font-serif text-[20px] font-semibold tracking-tight"
                    style={{ color: study.textColor }}
                  >
                    {study.title}
                  </h3>
                </div>

                <p
                  className="mt-1 text-[12.5px] leading-snug line-clamp-2"
                  style={{ color: study.mutedTextColor }}
                >
                  {study.cardBlurb}
                </p>

                {study.outcomes[0] && (
                  <div
                    className="mt-2.5 pt-2 border-t flex items-baseline gap-1.5 text-[11.5px]"
                    style={{ borderColor: 'rgba(26,26,24,0.10)', color: study.mutedTextColor }}
                  >
                    <span
                      className="font-mono font-semibold tabular-nums"
                      style={{ color: study.textColor }}
                    >
                      {study.outcomes[0].value}
                    </span>
                    <span className="truncate">{study.outcomes[0].label}</span>
                  </div>
                )}
              </div>

              <div className="mt-3.5">
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    onOpenCaseStudy(study);
                  }}
                  data-cursor="Open"
                  style={{ backgroundColor: study.buttonBg }}
                  className="w-full inline-flex items-center justify-center gap-2 rounded-xl px-4 py-2 text-[12.5px] font-semibold text-[#FAF8F4] transition-all duration-200 group-hover:brightness-115 active:scale-[0.98] whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1A1A18]"
                >
                  <span>Peek inside {study.shortTitle ?? study.title}</span>
                  <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Bento Row: Clean Career Highlights + Interactive Playground Tabs */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 items-stretch">
        {/* Left: Career Highlights — Clean, Uncluttered Design Manager View */}
        <section
          aria-label="Career Highlights"
          style={{ animationDelay: '180ms' }}
          className="animate-card-enter rounded-[24px] border border-[#E6E1D6] bg-[#F4F1EA] p-5 flex flex-col justify-between"
        >
          <h2 className="font-serif text-[22px] sm:text-[24px] font-semibold tracking-tight text-[#1A1A18] leading-tight">
            Career Highlights
          </h2>

          <div className="mt-3.5 grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            {/* Card 1: 13+ years in product */}
            <div className="group rounded-2xl border border-[#EAE5DA] bg-[#FAF8F4] p-4 flex flex-col justify-between h-[142px] transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1 hover:shadow-[0_10px_24px_rgba(26,26,24,0.06)] hover:border-[#D4CEBF]">
              <div>
                <div className="text-[28px] font-bold tracking-tight text-[#2F5BFF] tabular-nums leading-none">
                  13+
                </div>
                <div className="mt-1 text-[12.5px] font-medium text-[#524F47]">
                  years in product
                </div>
              </div>

              <div>
                <div className="relative flex items-center justify-between">
                  <div className="absolute inset-x-2 top-1.5 h-[1.5px] bg-[#DDD7CA]" aria-hidden="true" />
                  {TIMELINE_MILESTONES.map((m) => {
                    const active = m.year === selectedYear;
                    return (
                      <button
                        key={m.year}
                        type="button"
                        onClick={() => setSelectedYear(m.year)}
                        data-cursor={m.year}
                        className="relative z-10 flex flex-col items-center gap-1 group/dot focus:outline-none"
                      >
                        <span
                          className={`h-2.5 w-2.5 rounded-full border-2 transition-all duration-200 ${
                            active
                              ? 'bg-[#2F5BFF] border-[#2F5BFF] scale-125'
                              : 'bg-[#FAF8F4] border-[#C6BFAE] group-hover/dot:border-[#2F5BFF] group-hover/dot:scale-110'
                          }`}
                        />
                        <span
                          className={`text-[9.5px] tabular-nums transition-colors ${
                            active ? 'font-semibold text-[#1A1A18]' : 'text-[#847F74]'
                          }`}
                        >
                          {m.year}
                        </span>
                      </button>
                    );
                  })}
                </div>
                <div
                  key={activeMilestone.year}
                  className="animate-pill-slide mt-2 text-[11px] text-[#5D5A52] truncate"
                >
                  {activeMilestone.role} · {activeMilestone.scope}
                </div>
              </div>
            </div>

            {/* Card 2: 40+ websites & products */}
            <button
              type="button"
              onClick={() =>
                setIndustryIdx((i) => (i + 1) % INDUSTRY_BREAKDOWN.length)
              }
              data-cursor="Next Domain"
              className="group rounded-2xl border border-[#EAE5DA] bg-[#FAF8F4] p-4 flex flex-col justify-between text-left h-[142px] transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1 hover:shadow-[0_10px_24px_rgba(26,26,24,0.06)] hover:border-[#CBC3B3] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2F5BFF]"
            >
              <div>
                <div className="text-[28px] font-bold tracking-tight text-[#2F5BFF] tabular-nums leading-none">
                  40+
                </div>
                <div className="mt-1 text-[12.5px] font-medium text-[#524F47]">
                  products shipped
                </div>
                <div className="text-[11.5px] text-[#7A756B]">
                  across 5 industries
                </div>
              </div>

              <div
                key={activeIndustry.name}
                className="animate-pill-slide text-[11px] text-[#5D5A52] truncate w-full"
              >
                <span className="font-semibold text-[#1A1A18]">
                  {activeIndustry.name}
                </span>
                {' · '}
                <span>{activeIndustry.count} launched</span>
              </div>
            </button>

            {/* Card 3: 20+ designers mentored */}
            <div className="group rounded-2xl border border-[#EAE5DA] bg-[#FAF8F4] p-4 flex flex-col justify-between h-[142px] transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1 hover:shadow-[0_10px_24px_rgba(26,26,24,0.06)] hover:border-[#D4CEBF]">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <div className="text-[28px] font-bold tracking-tight text-[#2F5BFF] tabular-nums leading-none">
                    20+
                  </div>
                  <div className="mt-1 text-[12.5px] font-medium text-[#524F47]">
                    designers mentored
                  </div>
                </div>
                <div className="flex -space-x-1.5">
                  {MENTOR_STORIES.map((mentor, idx) => (
                    <button
                      key={mentor.id}
                      type="button"
                      onClick={() => setActiveMentorIdx(idx)}
                      data-cursor={mentor.name}
                      style={{
                        backgroundColor: mentor.accentBg,
                        color: mentor.accentText,
                      }}
                      className={`h-6 w-6 rounded-full border-2 border-[#FAF8F4] flex items-center justify-center text-[9px] font-bold transition-transform duration-200 hover:scale-115 hover:z-10 focus:outline-none ${
                        activeMentorIdx === idx ? 'ring-2 ring-[#2F5BFF] z-10 scale-105' : ''
                      }`}
                    >
                      {mentor.initials}
                    </button>
                  ))}
                </div>
              </div>

              <p
                key={activeMentor.id}
                className="animate-pill-slide text-[11px] leading-snug text-[#5D5A52] line-clamp-2"
              >
                &ldquo;{activeMentor.quote}&rdquo;
              </p>
            </div>

            {/* Card 4: Leadership Rituals */}
            <button
              type="button"
              onClick={() => setRitualIdx((i) => (i + 1) % LEADERSHIP_RITUALS.length)}
              data-cursor="Next Ritual"
              className="group rounded-2xl border border-dashed border-[#D2CBB9] bg-[#FAF8F4]/55 p-4 flex flex-col justify-between text-left h-[142px] transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1 hover:shadow-[0_10px_24px_rgba(26,26,24,0.06)] hover:border-[#2F5BFF]/55 hover:bg-[#FAF8F4] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2F5BFF]"
            >
              <div className="flex items-center justify-between w-full">
                <span className="text-[11px] font-medium text-[#757168]">
                  Team Rituals
                </span>
                <span className="font-mono text-[10px] text-[#8A857A] tabular-nums">
                  0{ritualIdx + 1}/0{LEADERSHIP_RITUALS.length}
                </span>
              </div>

              <div key={activeRitual.id} className="animate-pill-slide">
                <div className="text-[13.5px] font-semibold text-[#1A1A18] truncate">
                  {activeRitual.title}
                </div>
                <p className="mt-1 text-[11px] leading-snug text-[#5D5A52] line-clamp-2">
                  {activeRitual.detail}
                </p>
              </div>
            </button>
          </div>
        </section>

        {/* Right: AI Playground Showcase Card */}
        <section
          aria-label="AI Playground"
          style={{ animationDelay: '240ms' }}
          className="animate-card-enter rounded-[24px] border border-[#E6E1D6] bg-[#F4F1EA] p-5 transition-all duration-300 hover:border-[#D4CEBF]"
        >
          <DesignExperimentsCanvas onNavigate={onNavigate} />
        </section>
      </div>
    </div>
  );
}
