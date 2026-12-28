import { ArrowRight } from 'lucide-react';
import { PointerEvent, ReactNode, useEffect, useRef, useState } from 'react';
import { CASE_STUDIES, CaseStudy, NavSectionId } from '../data/portfolioData';
import { useOs } from './os/OsContext';

interface DesktopHomeViewProps {
  isDarkWallpaper: boolean;
  isPhotoWallpaper?: boolean;
  onOpenCaseStudy: (study: CaseStudy) => void;
  onNavigate: (section: NavSectionId) => void;
}

interface ShortcutItem {
  id: string;
  label: string;
  side: 'left' | 'right';
  row: number;
  icon: ReactNode;
  href?: string;
  onActivate: () => void;
}

function BlueFolderGlyph() {
  return (
    <svg viewBox="0 0 64 52" className="h-[52px] w-[62px] drop-shadow-[0_6px_12px_rgba(32,96,210,0.25)]" aria-hidden="true">
      <defs>
        <linearGradient id="desk-folder-front" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#72C2FF" />
          <stop offset="100%" stopColor="#3B9BFF" />
        </linearGradient>
      </defs>
      <path
        d="M4 11C4 7.69 6.69 5 10 5H22.8C24.4 5 25.92 5.64 27.04 6.76L30.2 10H54C57.31 10 60 12.69 60 16V20H4V11Z"
        fill="#44A0FA"
      />
      <rect x="4" y="15" width="56" height="33" rx="6" fill="url(#desk-folder-front)" />
      <rect x="4" y="15" width="56" height="4" rx="2" fill="#FFFFFF" fillOpacity="0.28" />
    </svg>
  );
}

function LinkedInGlyph() {
  return (
    <div className="h-[54px] w-[54px] rounded-[13px] bg-[#0A66C2] flex items-center justify-center shadow-[0_6px_14px_rgba(10,102,194,0.28)]">
      <span className="font-sans text-[28px] font-bold leading-none tracking-tight text-white -mt-0.5">
        in
      </span>
    </div>
  );
}

function BrowserCardGlyph() {
  return (
    <div className="h-[50px] w-[58px] rounded-[9px] bg-white border border-[#E6E2D8] shadow-[0_6px_14px_rgba(26,26,24,0.12)] overflow-hidden flex flex-col">
      <div className="h-3 bg-[#F4F2EE] border-b border-[#EAE6DE] px-1.5 flex items-center gap-0.5">
        <span className="h-1 w-1 rounded-full bg-[#FF605C]" />
        <span className="h-1 w-1 rounded-full bg-[#FFBD44]" />
        <span className="h-1 w-1 rounded-full bg-[#00CA4E]" />
      </div>
      <div className="flex-1 flex items-center justify-center bg-[#EDF6F0]">
        <span className="font-serif text-[17px] font-bold tracking-tight text-[#116A47]">
          Neo
        </span>
      </div>
    </div>
  );
}

function AiAppGlyph() {
  return (
    <div className="h-[54px] w-[54px] rounded-[13px] bg-gradient-to-br from-[#FBE0A8] via-[#F2B76E] to-[#E58D45] shadow-[0_6px_14px_rgba(217,140,40,0.28)] flex items-center justify-center">
      <span className="font-serif text-[21px] font-bold leading-none tracking-tight text-[#2A1B10]">
        dd
      </span>
    </div>
  );
}

function ResumePdfGlyph() {
  return (
    <svg viewBox="0 0 48 56" className="h-[54px] w-[48px] drop-shadow-[0_6px_12px_rgba(26,26,24,0.14)]" aria-hidden="true">
      <path
        d="M5 4C5 2.34 6.34 1 8 1H31L43 13V52C43 53.66 41.66 55 40 55H8C6.34 55 5 53.66 5 52V4Z"
        fill="#FFFFFF"
        stroke="#DFDCE0"
        strokeWidth="1.2"
      />
      <path d="M31 1V11C31 12.1 31.9 13 33 13H43L31 1Z" fill="#ECEAEF" />
      <rect x="10" y="18" width="18" height="2.4" rx="1.2" fill="#D5D2D8" />
      <rect x="10" y="23" width="24" height="2.4" rx="1.2" fill="#E3E0E6" />
      <rect x="10" y="28" width="21" height="2.4" rx="1.2" fill="#E3E0E6" />
      <rect x="10" y="34" width="22" height="10" rx="2.5" fill="#FF4D47" />
      <text
        x="21"
        y="41.2"
        textAnchor="middle"
        fill="#FFFFFF"
        fontSize="6.8"
        fontWeight="700"
        fontFamily="system-ui, sans-serif"
      >
        PDF
      </text>
    </svg>
  );
}

export function DesktopHomeView({
  isDarkWallpaper,
  isPhotoWallpaper = false,
  onOpenCaseStudy,
  onNavigate,
}: DesktopHomeViewProps) {
  const { prefs, tidyTick, openWindow } = useOs();
  const [offsets, setOffsets] = useState<Record<string, { x: number; y: number }>>({});
  const dragRef = useRef<{
    id: string;
    startX: number;
    startY: number;
    origX: number;
    origY: number;
    moved: boolean;
  } | null>(null);

  useEffect(() => {
    setOffsets({});
  }, [tidyTick]);

  const fennel = CASE_STUDIES.find((c) => c.id === 'fennel')!;
  const ryanair = CASE_STUDIES.find((c) => c.id === 'ryanair')!;
  const neo = CASE_STUDIES.find((c) => c.id === 'neo')!;

  const shortcuts: ShortcutItem[] = [
    {
      id: 'fennel',
      label: 'Fennel — AI health',
      side: 'left',
      row: 0,
      icon: <BlueFolderGlyph />,
      onActivate: () => onOpenCaseStudy(fennel),
    },
    {
      id: 'ryanair',
      label: 'Ryanair — UX audit',
      side: 'left',
      row: 1,
      icon: <BlueFolderGlyph />,
      onActivate: () => onOpenCaseStudy(ryanair),
    },
    {
      id: 'linkedin',
      label: 'LinkedIn',
      side: 'left',
      row: 2,
      icon: <LinkedInGlyph />,
      href: 'https://www.linkedin.com/in/sakshi-bhardwaj/',
      onActivate: () => {},
    },
    {
      id: 'neo',
      label: 'Neo — portal',
      side: 'right',
      row: 0,
      icon: <BrowserCardGlyph />,
      onActivate: () => onOpenCaseStudy(neo),
    },
    {
      id: 'designday',
      label: 'DesignDay — AI',
      side: 'right',
      row: 1,
      icon: <AiAppGlyph />,
      onActivate: () => onNavigate('lab'),
    },
    {
      id: 'resume',
      label: 'résumé.pdf',
      side: 'right',
      row: 2,
      icon: <ResumePdfGlyph />,
      onActivate: () => openWindow('resume'),
    },
  ];

  const handlePointerDown = (e: PointerEvent<HTMLElement>, id: string) => {
    if (e.button !== 0) return;
    const orig = offsets[id] ?? { x: 0, y: 0 };
    dragRef.current = {
      id,
      startX: e.clientX,
      startY: e.clientY,
      origX: orig.x,
      origY: orig.y,
      moved: false,
    };
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: PointerEvent<HTMLElement>, id: string) => {
    const state = dragRef.current;
    if (!state || state.id !== id) return;
    const dx = e.clientX - state.startX;
    const dy = e.clientY - state.startY;
    if (Math.hypot(dx, dy) > 4) state.moved = true;
    setOffsets((prev) => ({
      ...prev,
      [id]: { x: state.origX + dx, y: state.origY + dy },
    }));
  };

  const handlePointerUp = (item: ShortcutItem, e: PointerEvent<HTMLElement>) => {
    const state = dragRef.current;
    if (!state || state.id !== item.id) return;
    dragRef.current = null;
    try {
      e.currentTarget.releasePointerCapture(e.pointerId);
    } catch {
      // Ignore if pointer already released
    }
    if (!state.moved && !item.href) {
      item.onActivate();
    }
  };

  const isLightText = isDarkWallpaper || prefs.darkMode;

  const leftItems = shortcuts.filter((s) => s.side === 'left');
  const rightItems = shortcuts.filter((s) => s.side === 'right');

  const renderDesktopShortcut = (item: ShortcutItem) => {
    const off = offsets[item.id] ?? { x: 0, y: 0 };
    const inner = (
      <>
        <span className="transition-transform duration-150 group-hover:scale-105">
          {item.icon}
        </span>
        {prefs.showIconLabels && (
          <span
            className={`mt-1.5 max-w-[96px] rounded-[5px] px-2 py-0.5 text-center text-[11px] font-medium leading-tight shadow-xs backdrop-blur-xs ${
              isLightText
                ? 'bg-black/45 text-white'
                : 'bg-[#1A1A18]/44 text-white'
            }`}
          >
            {item.label}
          </span>
        )}
      </>
    );

    if (item.href) {
      return (
        <a
          key={item.id}
          href={item.href}
          target="_blank"
          rel="noopener noreferrer"
          style={{
            transform: `translate3d(${off.x}px, ${off.y}px, 0)`,
          }}
          onPointerDown={(e) => handlePointerDown(e, item.id)}
          onPointerMove={(e) => handlePointerMove(e, item.id)}
          onPointerUp={(e) => {
            const moved = dragRef.current?.moved;
            dragRef.current = null;
            try {
              e.currentTarget.releasePointerCapture(e.pointerId);
            } catch {
              // ignore
            }
            if (moved) e.preventDefault();
          }}
          data-cursor={item.label}
          className="group flex w-[96px] flex-col items-center cursor-grab active:cursor-grabbing select-none rounded-xl p-1 focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--os-accent)]"
        >
          {inner}
        </a>
      );
    }

    return (
      <button
        key={item.id}
        type="button"
        style={{
          transform: `translate3d(${off.x}px, ${off.y}px, 0)`,
        }}
        onPointerDown={(e) => handlePointerDown(e, item.id)}
        onPointerMove={(e) => handlePointerMove(e, item.id)}
        onPointerUp={(e) => handlePointerUp(item, e)}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            item.onActivate();
          }
        }}
        data-cursor="Open"
        className="group flex w-[96px] flex-col items-center cursor-grab active:cursor-grabbing select-none rounded-xl p-1 focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--os-accent)]"
      >
        {inner}
      </button>
    );
  };

  return (
    <div className="relative min-h-[calc(100dvh-36px)] w-full flex flex-col items-center justify-center px-4 sm:px-10 pt-6 sm:pt-10 pb-[calc(6.75rem+env(safe-area-inset-bottom))] sm:pb-32 overflow-x-clip">
      {/* Left Desktop Icon Column (md+) */}
      <div className="hidden md:flex fixed left-6 lg:left-10 top-20 z-10 flex-col gap-9 items-center">
        {leftItems.map(renderDesktopShortcut)}
      </div>

      {/* Right Desktop Icon Column (md+) */}
      <div className="hidden md:flex fixed right-6 lg:right-10 top-20 z-10 flex-col gap-9 items-center">
        {rightItems.map(renderDesktopShortcut)}
      </div>

      {/* Center Editorial Hero Copy (with auto-readability frosted scrim on photo/painting wallpapers) */}
      <section
        className={`relative z-10 w-full max-w-[680px] text-left transition-all duration-300 ${
          isPhotoWallpaper
            ? isLightText
              ? 'rounded-[24px] sm:rounded-[28px] border border-white/18 bg-[#12141A]/54 px-5 py-6 sm:px-9 sm:py-9 shadow-[0_24px_64px_rgba(0,0,0,0.34)] backdrop-blur-xl'
              : 'rounded-[24px] sm:rounded-[28px] border border-white/65 bg-[#FAF8F4]/74 px-5 py-6 sm:px-9 sm:py-9 shadow-[0_20px_54px_rgba(20,20,18,0.16)] backdrop-blur-xl'
            : ''
        }`}
      >
        <h1
          className={`text-[22px] sm:text-[26px] font-medium tracking-[-0.02em] leading-snug ${
            isLightText ? 'text-white' : 'text-[#141413]'
          }`}
        >
          Sakshi Bhardwaj
        </h1>

        <p
          className={`mt-4 text-[clamp(2rem,4.1vw,3.3rem)] font-normal tracking-[-0.032em] leading-[1.12] [text-wrap:balance] ${
            isLightText ? 'text-white' : 'text-[#111110]'
          }`}
        >
          I design calm, scalable products and lead teams that ship real impact.
        </p>

        <p
          className={`mt-6 max-w-[580px] text-[15.5px] sm:text-[17px] leading-[1.6] ${
            isLightText ? 'text-white/80' : 'text-[#3F3D39]'
          }`}
        >
          Right now I lead design at Gemini Solutions across enterprise SaaS, design systems, and AI
          UX workflows. Over 13+ years of UX mentorship I&apos;ve guided 20+ designers and shipped
          work like{' '}
          <button
            type="button"
            onClick={() => onOpenCaseStudy(fennel)}
            data-cursor="Open"
            className={`underline decoration-[1.2px] underline-offset-4 transition-opacity hover:opacity-70 focus:outline-none ${
              isLightText ? 'decoration-white/60 text-white' : 'decoration-[#1A1A18]/50 text-[#1A1A18]'
            }`}
          >
            Fennel
          </button>{' '}
          and{' '}
          <button
            type="button"
            onClick={() => onOpenCaseStudy(ryanair)}
            data-cursor="Open"
            className={`underline decoration-[1.2px] underline-offset-4 transition-opacity hover:opacity-70 focus:outline-none ${
              isLightText ? 'decoration-white/60 text-white' : 'decoration-[#1A1A18]/50 text-[#1A1A18]'
            }`}
          >
            Ryanair UX
          </button>
          .
        </p>

        {/* Primary & Secondary Capsule CTAs */}
        <div className="mt-7 sm:mt-8 flex flex-wrap items-center gap-2.5 sm:gap-3">
          <button
            type="button"
            onClick={() => onNavigate('playground')}
            data-cursor="Explore"
            className={`w-full min-[400px]:w-auto inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-[14px] font-medium transition-all duration-150 hover:-translate-y-0.5 active:scale-[0.98] whitespace-nowrap focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--os-accent)] ${
              isLightText
                ? 'bg-white text-[#111110] hover:bg-white/92 shadow-md'
                : 'bg-[#0B0B0A] text-white hover:bg-[#232320] shadow-[0_8px_20px_rgba(11,11,10,0.18)]'
            }`}
          >
            <span>Open my work</span>
            <ArrowRight className="h-4 w-4" />
          </button>

          <button
            type="button"
            onClick={() => openWindow('summary')}
            data-cursor="Summary"
            className={`w-full min-[400px]:w-auto inline-flex items-center justify-center rounded-full px-6 py-3 text-[14px] font-medium transition-all duration-150 hover:-translate-y-0.5 active:scale-[0.98] whitespace-nowrap focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--os-accent)] ${
              isLightText
                ? 'bg-white/15 text-white border border-white/25 hover:bg-white/22 backdrop-blur-md'
                : 'bg-white/88 text-[#1A1A18] border border-white hover:bg-white shadow-[0_4px_16px_rgba(26,26,24,0.06)] backdrop-blur-md'
            }`}
          >
            60-second summary
          </button>
        </div>

        {/* Mobile Phone-OS App Grid (clean rounded glass tiles below hero on small screens) */}
        <div className="mt-9 grid grid-cols-3 gap-3 sm:gap-4 md:hidden">
          {shortcuts.map((item) => {
            const tileInner = (
              <>
                <span className="flex h-[56px] w-[56px] items-center justify-center rounded-[16px] bg-white/75 dark:bg-white/12 border border-white/80 dark:border-white/15 shadow-[0_6px_16px_rgba(20,20,18,0.08)] backdrop-blur-md">
                  <span className="scale-[0.82]">{item.icon}</span>
                </span>
                {prefs.showIconLabels && (
                  <span
                    className={`text-[10.5px] font-medium text-center leading-tight max-w-[92px] line-clamp-2 ${
                      isLightText ? 'text-white/92' : 'text-[#1F1E1C]'
                    }`}
                  >
                    {item.label}
                  </span>
                )}
              </>
            );
            if (item.href) {
              return (
                <a
                  key={item.id}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex flex-col items-center gap-1.5 py-2 rounded-2xl active:scale-95 transition-transform"
                >
                  {tileInner}
                </a>
              );
            }
            return (
              <button
                key={item.id}
                type="button"
                onClick={item.onActivate}
                className="flex flex-col items-center gap-1.5 py-2 rounded-2xl active:scale-95 transition-transform"
              >
                {tileInner}
              </button>
            );
          })}
        </div>
      </section>
    </div>
  );
}
