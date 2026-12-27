import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  HeartPulse,
  Maximize2,
  Mic,
  Minus,
  Plus,
  ReceiptText,
  Sparkles,
  TrendingUp,
  Users,
  Wrench,
  X,
} from 'lucide-react';
import { type CSSProperties, useEffect, useState } from 'react';
import {
  DesignDayToolsPrototype,
  EvRoutePrototype,
  FriendPayPrototype,
  HakunaPrototype,
  KhaataPrototype,
  MultiplayerPrototype,
  PLAYGROUND_PROTOTYPES,
  PrototypeId,
  PullRefreshPrototype,
  SpendingPrototype,
  StayPickerPrototype,
  VoiceCapturePrototype,
} from './playground/PlaygroundPrototypes';

interface CreativeLabViewProps {
  trailEnabled: boolean;
  onToggleTrail: () => void;
}

function PrototypeThumbnailPreview({ id }: { id: PrototypeId }) {
  switch (id) {
    case 'hakuna':
      return (
        <div className="h-full w-full bg-[#EFF6F2] p-3 flex flex-col justify-between relative overflow-hidden">
          <div className="flex items-center justify-between">
            <span className="inline-flex items-center gap-1 rounded-md bg-white border border-[#DCEEE4] px-1.5 py-0.5 font-mono text-[8.5px] text-[#116A47]">
              <HeartPulse className="h-2.5 w-2.5" />
              <span>HEALTH AI</span>
            </span>
            <ArrowUpRight className="h-3.5 w-3.5 text-[#116A47]" />
          </div>
          <div>
            <div className="font-serif text-[17px] font-semibold leading-tight text-[#1A1A18]">
              Hakuna
            </div>
            <div className="mt-0.5 text-[9.5px] text-[#4E6357] truncate">
              Symptoms, labs &amp; doctor prep
            </div>
          </div>
          <div className="flex items-center gap-1 text-[8px] font-medium">
            <span className="rounded bg-white border border-[#DCEEE4] px-1.5 py-0.5 text-[#116A47]">
              Check-in
            </span>
            <span className="rounded bg-[#E3EAFF] px-1.5 py-0.5 text-[#2F5BFF]">
              Decode labs
            </span>
          </div>
        </div>
      );
    case 'khaata':
      return (
        <div className="h-full w-full bg-[#FBF4E4] p-3 flex flex-col justify-between relative overflow-hidden">
          <div className="flex items-center justify-between">
            <span className="inline-flex items-center gap-1 rounded-md bg-white border border-[#EBDDB8] px-1.5 py-0.5 font-mono text-[8.5px] text-[#9A6700]">
              <ReceiptText className="h-2.5 w-2.5" />
              <span>LEDGER</span>
            </span>
            <ArrowUpRight className="h-3.5 w-3.5 text-[#9A6700]" />
          </div>
          <div>
            <div className="font-serif text-[17px] font-semibold leading-tight text-[#1A1A18]">
              Khaata
            </div>
            <div className="mt-0.5 text-[9.5px] text-[#7A6332] truncate">
              Household bills &amp; expenses
            </div>
          </div>
          <div className="flex items-center justify-between rounded-md bg-white/90 border border-[#EBDDB8] px-2 py-1 text-[8px]">
            <span className="text-[#4F4C45]">Fiber Internet</span>
            <span className="font-mono text-[#9A6700]">Due</span>
          </div>
        </div>
      );
    case 'designday':
      return (
        <div className="h-full w-full bg-[#0B1F16] p-3 flex flex-col justify-between relative overflow-hidden text-white">
          <div className="flex items-center justify-between">
            <span className="inline-flex items-center gap-1 rounded-md bg-white/12 px-1.5 py-0.5 font-mono text-[8.5px] text-[#A7E6C5]">
              <Wrench className="h-2.5 w-2.5" />
              <span>TOOLS</span>
            </span>
            <ArrowUpRight className="h-3.5 w-3.5 text-[#D99A26]" />
          </div>
          <div>
            <div className="font-serif text-[17px] font-semibold leading-tight text-[#FAF8F4]">
              DesignDay
            </div>
            <div className="mt-0.5 text-[9.5px] text-white/70 truncate">
              Resources &amp; daily design tools
            </div>
          </div>
          <div className="flex items-center gap-1">
            <span className="h-1.5 flex-1 rounded-full bg-[#2F5BFF]" />
            <span className="h-1.5 w-6 rounded-full bg-[#D99A26]" />
            <span className="h-1.5 w-4 rounded-full bg-[#A7E6C5]" />
          </div>
        </div>
      );
    case 'voice':
      return (
        <div className="h-full w-full bg-[#FBF9F4] p-3 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between">
              <span className="font-serif text-[13px] font-semibold text-[#1A1A18]">Capture</span>
              <span className="text-[8.5px] rounded-full bg-[#ECE8DF] px-1.5 py-0.5 text-[#5D5A52]">
                2 today
              </span>
            </div>
            <div className="mt-2 space-y-1.5">
              <div className="rounded-lg bg-white border border-black/6 px-2 py-1 text-[9px] text-[#1A1A18] truncate">
                ₹2,400 · Groceries
              </div>
              <div className="rounded-lg bg-white border border-black/6 px-2 py-1 text-[9px] text-[#1A1A18] truncate">
                Call Priya · Sat
              </div>
            </div>
          </div>
          <div className="flex justify-center pt-1">
            <span className="h-7 w-7 rounded-full bg-[#D9381E] text-white flex items-center justify-center shadow-xs">
              <Mic className="h-3.5 w-3.5" />
            </span>
          </div>
        </div>
      );
    case 'spending':
      return (
        <div className="h-full w-full bg-[#FAF9F6] p-3 flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-[9px] text-[#7D786E]">Spent, September</div>
              <div className="text-[15px] font-semibold text-[#1A1A18] tabular-nums">₹64,707</div>
            </div>
            <TrendingUp className="h-4 w-4 text-[#D9381E]" />
          </div>
          <svg viewBox="0 0 140 46" className="w-full h-11 overflow-visible">
            <line x1="0" y1="22" x2="140" y2="22" stroke="#D4CFC4" strokeDasharray="3 3" />
            <path d="M 2 42 Q 40 34 75 24 T 136 8" fill="none" stroke="#D9381E" strokeWidth="2" />
            <circle cx="136" cy="8" r="2.8" fill="#D9381E" />
          </svg>
          <div className="flex gap-1">
            <span className="h-1.5 flex-1 rounded-full bg-[#6366F1]" />
            <span className="h-1.5 w-8 rounded-full bg-[#EA580C]" />
            <span className="h-1.5 w-5 rounded-full bg-[#EAB308]" />
          </div>
        </div>
      );
    case 'pay':
      return (
        <div className="h-full w-full bg-[#FBF9F4] p-3 flex flex-col justify-between items-center text-center">
          <div className="w-full flex items-center gap-1.5">
            <span className="h-5 w-5 rounded-full bg-[#DCE6FA] text-[#2F5BFF] text-[8px] font-bold flex items-center justify-center">
              RM
            </span>
            <span className="text-[10px] font-semibold text-[#1A1A18] truncate">Rohan Mehta</span>
          </div>
          <div className="text-[18px] font-semibold text-[#1A1A18] tabular-nums">₹1,240</div>
          <div className="w-full rounded-full bg-[#1A1A18] py-1 text-[9px] font-medium text-white flex items-center justify-center gap-1">
            <span className="h-2 w-2 rounded-full border border-[#E05A2B]" />
            <span>Hold to pay</span>
          </div>
        </div>
      );
    case 'reader':
      return (
        <div className="h-full w-full bg-[#FBF9F4] p-3 flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="font-serif text-[13px] font-semibold text-[#1A1A18]">Reading list</span>
            <span className="h-4 w-4 rounded-full bg-[#D9381E]" />
          </div>
          <div className="space-y-1.5 mt-1">
            <div className="flex items-center gap-2 rounded-md bg-white p-1.5 border border-black/5">
              <span className="h-4 w-4 rounded bg-[#E8E3B5] text-[8px] font-serif flex items-center justify-center">M</span>
              <span className="text-[8.5px] text-[#1A1A18] truncate">Mumbai local ticket redesign</span>
            </div>
            <div className="flex items-center gap-2 rounded-md bg-white p-1.5 border border-black/5">
              <span className="h-4 w-4 rounded bg-[#F3D2CE] text-[8px] font-serif flex items-center justify-center">K</span>
              <span className="text-[8.5px] text-[#1A1A18] truncate">Why every cafe looks alike</span>
            </div>
          </div>
        </div>
      );
    case 'stay':
      return (
        <div className="h-full w-full bg-[#FBF9F4] flex flex-col justify-between overflow-hidden">
          <div className="h-12 bg-gradient-to-br from-[#2B3D32] to-[#74654A] p-2.5 flex items-end justify-between text-white">
            <span className="font-serif text-[11px] font-semibold">Casa Susegad</span>
            <span className="text-[8.5px]">★ 4.92</span>
          </div>
          <div className="p-2.5 flex items-center justify-between">
            <div className="grid grid-cols-4 gap-1 text-[8px] tabular-nums">
              <span className="px-1 py-0.5 rounded bg-white border border-black/5">15</span>
              <span className="px-1 py-0.5 rounded bg-[#D94E28] text-white">16</span>
              <span className="px-1 py-0.5 rounded bg-[#FCE3DA]">17</span>
              <span className="px-1 py-0.5 rounded bg-[#D94E28] text-white">18</span>
            </div>
            <span className="rounded-full bg-[#D94E28] px-2 py-0.5 text-[8.5px] font-semibold text-white">
              Reserve
            </span>
          </div>
        </div>
      );
    case 'route':
      return (
        <div className="h-full w-full bg-[#EDE9DF] p-3 flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="font-serif text-[12px] font-semibold text-[#1A1A18]">Mumbai → Goa</span>
            <span className="text-[9px] font-semibold text-[#1D7F53] tabular-nums">23%</span>
          </div>
          <svg viewBox="0 0 120 44" className="w-full h-10 overflow-visible">
            <path d="M 10 8 Q 52 18 106 36" fill="none" stroke="#D9381E" strokeWidth="2.5" strokeLinecap="round" />
            <circle cx="10" cy="8" r="3" fill="#1A1A18" />
            <circle cx="56" cy="21" r="4" fill="#D9381E" />
            <circle cx="106" cy="36" r="3.5" fill="#1D7F53" />
          </svg>
          <div className="rounded-lg bg-white px-2 py-1 text-[8.5px] text-[#1A1A18] truncate">
            Fastest · 2 stops · 10h 05m
          </div>
        </div>
      );
    case 'multiplayer':
      return (
        <div className="h-full w-full bg-[#FBF9F4] p-3 flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="font-serif text-[12px] font-semibold text-[#1A1A18]">Onboarding, r3</span>
            <Users className="h-3.5 w-3.5 text-[#2F5BFF]" />
          </div>
          <div className="flex items-center gap-2">
            <div className="flex-1 rounded-md bg-[#FDF298] p-1.5 text-[8px] text-[#2A2611] -rotate-2">
              Ask one question?
            </div>
            <div className="w-14 rounded-lg bg-white border border-black/10 p-1.5 text-center">
              <div className="text-[8.5px] font-semibold">₹1,240</div>
              <div className="mt-1 rounded bg-[#1A1A18] text-white text-[7px] py-0.5">Top-up</div>
            </div>
          </div>
          <div className="flex gap-1">
            <span className="rounded-full bg-[#E05A2B] px-1.5 py-0.5 text-[7.5px] text-white">Maya</span>
            <span className="rounded-full bg-[#1D7F53] px-1.5 py-0.5 text-[7.5px] text-white">Dev</span>
          </div>
        </div>
      );
  }
}

export function CreativeLabView({
  trailEnabled,
  onToggleTrail,
}: CreativeLabViewProps) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [zoomLevel, setZoomLevel] = useState(100);

  const activeProto = activeIndex !== null ? PLAYGROUND_PROTOTYPES[activeIndex] : null;

  useEffect(() => {
    if (activeIndex === null) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setActiveIndex(null);
      } else if (e.key === 'ArrowRight') {
        setActiveIndex((idx) => (idx === null ? 0 : (idx + 1) % PLAYGROUND_PROTOTYPES.length));
      } else if (e.key === 'ArrowLeft') {
        setActiveIndex((idx) =>
          idx === null
            ? 0
            : (idx - 1 + PLAYGROUND_PROTOTYPES.length) % PLAYGROUND_PROTOTYPES.length
        );
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [activeIndex]);

  const cardRotations = ['-1.2deg', '1deg', '-0.8deg', '1.4deg', '-1.4deg', '0.9deg', '-1deg', '1.2deg', '-0.9deg', '1.1deg'];

  return (
    <div className="space-y-6">
      {/* Spatial Dotted Playground Board */}
      <section className="relative overflow-hidden rounded-[22px] sm:rounded-[28px] border border-[#E2DDD0] bg-dotted-canvas p-3.5 sm:p-8 shadow-xs">
        {/* Top Row: Playground Heading + Yellow Sticky Note + Trail Toggle */}
        <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
          <div className="flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-5">
            <div>
              <h1 className="font-serif text-[32px] sm:text-[36px] font-semibold tracking-tight text-[#1A1A18] leading-tight">
                AI Playground
              </h1>
              <p className="mt-1 text-[14px] leading-relaxed text-[#6B675E]">
                Live interaction prototypes, tools, and experiments
              </p>
            </div>

            <div className="max-w-[270px] rounded-md bg-[#FCEE84] border border-[#E4D35E] px-3.5 py-2 shadow-sm -rotate-1 text-[11.5px] leading-snug text-[#2B2610]">
              Everything here runs live — click any tile to try it in focus view.
            </div>
          </div>

          <button
            type="button"
            onClick={onToggleTrail}
            data-cursor="Toggle"
            className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 text-[12.5px] font-medium border transition-colors whitespace-nowrap shrink-0 self-start ${
              trailEnabled
                ? 'bg-[#E3EAFF] border-[#B6C7FF] text-[#2F5BFF]'
                : 'bg-white border-[#E3DDD0] text-[#524F47]'
            }`}
          >
            <Sparkles className="h-3.5 w-3.5" />
            <span>Cursor Petal Trail: {trailEnabled ? 'On' : 'Off'}</span>
          </button>
        </div>

        {/* Interactive Wall: Live Apps separated above UI Micro-Prototypes */}
        <div
          className="mt-7 space-y-8 transition-transform duration-200 origin-top-center sm:[transform:scale(var(--lab-zoom))]"
          style={{ '--lab-zoom': zoomLevel / 100 } as CSSProperties}
        >
          {/* Group 1: Live Shipped Apps */}
          <div>
            <div className="mb-3.5 flex flex-wrap items-baseline justify-between gap-x-2 gap-y-0.5">
              <h2 className="font-serif text-[20px] sm:text-[22px] font-semibold tracking-tight text-[#1A1A18] leading-tight">
                Live Apps
              </h2>
              <span className="text-[11.5px] text-[#6B675E]">
                Deployed products you can open directly
              </span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {PLAYGROUND_PROTOTYPES.map((proto, idx) => {
                if (!proto.externalUrl) return null;
                return (
                  <div
                    key={proto.id}
                    role="button"
                    tabIndex={0}
                    onClick={() => setActiveIndex(idx)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        setActiveIndex(idx);
                      }
                    }}
                    data-cursor="Try it"
                    style={{ '--card-rot': cardRotations[idx % cardRotations.length] } as CSSProperties}
                    className="group cursor-pointer text-left rounded-[18px] bg-white border border-black/10 p-2.5 shadow-[0_10px_26px_rgba(26,26,24,0.08)] hover:shadow-[0_18px_36px_rgba(26,26,24,0.14)] sm:[transform:rotate(var(--card-rot))] sm:hover:rotate-0 hover:-translate-y-1 transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2F5BFF]"
                  >
                    <div className="h-[154px] w-full rounded-[12px] overflow-hidden border border-black/6">
                      <PrototypeThumbnailPreview id={proto.id} />
                    </div>
                    <div className="px-1.5 pt-3 pb-1 flex items-start justify-between gap-2">
                      <div className="min-w-0">
                        <div className="text-[14px] font-semibold text-[#1A1A18] truncate group-hover:text-[#2F5BFF] transition-colors">
                          {proto.title}
                        </div>
                        <div className="text-[11.5px] text-[#7D786E] truncate">{proto.subtitle}</div>
                        <a
                          href={proto.externalUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={(e) => e.stopPropagation()}
                          data-cursor="Visit"
                          className="mt-1.5 inline-flex items-center gap-1 text-[11.5px] font-semibold text-[#2F5BFF] hover:underline"
                        >
                          <span>Open live app</span>
                          <ArrowUpRight className="h-3 w-3" />
                        </a>
                      </div>
                      <Maximize2 className="h-3.5 w-3.5 text-[#9C968A] group-hover:text-[#2F5BFF] shrink-0 mt-0.5" />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Group 2: UI Micro-Prototypes */}
          <div>
            <div className="mb-3.5 flex flex-wrap items-baseline justify-between gap-x-2 gap-y-0.5">
              <h2 className="font-serif text-[20px] sm:text-[22px] font-semibold tracking-tight text-[#1A1A18] leading-tight">
                UI Micro-Prototypes
              </h2>
              <span className="text-[11.5px] text-[#6B675E]">
                Interactive interaction studies running in focus view
              </span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {PLAYGROUND_PROTOTYPES.map((proto, idx) => {
                if (proto.externalUrl) return null;
                return (
                  <div
                    key={proto.id}
                    role="button"
                    tabIndex={0}
                    onClick={() => setActiveIndex(idx)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        setActiveIndex(idx);
                      }
                    }}
                    data-cursor="Try it"
                    style={{ '--card-rot': cardRotations[idx % cardRotations.length] } as CSSProperties}
                    className="group cursor-pointer text-left rounded-[18px] bg-white border border-black/10 p-2 shadow-[0_8px_24px_rgba(26,26,24,0.06)] hover:shadow-[0_18px_36px_rgba(26,26,24,0.14)] sm:[transform:rotate(var(--card-rot))] sm:hover:rotate-0 hover:-translate-y-1 transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2F5BFF]"
                  >
                    <div className="h-[146px] w-full rounded-[12px] overflow-hidden border border-black/6">
                      <PrototypeThumbnailPreview id={proto.id} />
                    </div>
                    <div className="px-1.5 pt-2.5 pb-1 flex items-start justify-between gap-2">
                      <div className="min-w-0">
                        <div className="text-[13.5px] font-semibold text-[#1A1A18] truncate group-hover:text-[#2F5BFF] transition-colors">
                          {proto.title}
                        </div>
                        <div className="text-[11px] text-[#7D786E] truncate">{proto.subtitle}</div>
                      </div>
                      <Maximize2 className="h-3.5 w-3.5 text-[#9C968A] group-hover:text-[#2F5BFF] shrink-0 mt-0.5" />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Bottom-Right Canvas Zoom Bar matching the video */}
        <div className="mt-7 flex items-center justify-between gap-3">
          <span className="text-[11.5px] text-[#7D786E]">
            {PLAYGROUND_PROTOTYPES.filter((p) => Boolean(p.externalUrl)).length} live apps ·{' '}
            {PLAYGROUND_PROTOTYPES.filter((p) => !p.externalUrl).length} UI studies · Click any tile to interact
          </span>
          <div className="hidden sm:inline-flex items-center gap-1 rounded-full bg-white border border-black/10 px-2 py-1 shadow-xs text-[11.5px] font-medium text-[#4F4C45]">
            <button
              type="button"
              onClick={() => setZoomLevel((z) => Math.max(85, z - 5))}
              className="h-6 w-6 rounded-full hover:bg-[#F4F1EA] flex items-center justify-center"
              aria-label="Zoom out"
            >
              <Minus className="h-3 w-3" />
            </button>
            <span className="px-1.5 tabular-nums">{zoomLevel}%</span>
            <button
              type="button"
              onClick={() => setZoomLevel((z) => Math.min(110, z + 5))}
              className="h-6 w-6 rounded-full hover:bg-[#F4F1EA] flex items-center justify-center"
              aria-label="Zoom in"
            >
              <Plus className="h-3 w-3" />
            </button>
            <button
              type="button"
              onClick={() => setZoomLevel(100)}
              className="ml-0.5 rounded-full px-2 py-0.5 text-[11px] hover:bg-[#F4F1EA] text-[#1A1A18]"
            >
              Fit
            </button>
          </div>
        </div>
      </section>

      {/* Interactive Dotted-Grid Prototype Focus Overlay (like the attached video) */}
      {activeProto && activeIndex !== null && (
        <div
          className="fixed inset-0 z-50 bg-dotted-canvas flex flex-col animate-modal-enter"
          role="dialog"
          aria-modal="true"
          aria-label={activeProto.title}
        >
          {/* Top Focus Header Bar */}
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-black/8 bg-[#FAF8F4]/90 backdrop-blur-xs px-3.5 sm:px-8 py-3">
            <div className="flex items-center gap-3 min-w-0">
              <span className="h-2 w-2 rounded-full bg-[#2F5BFF] shrink-0" />
              <span className="text-[14px] font-semibold text-[#1A1A18] truncate">
                {activeProto.title}
              </span>
              <span className="hidden sm:inline text-[12px] text-[#7D786E]">
                · {activeProto.category}
              </span>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() =>
                  setActiveIndex(
                    (activeIndex - 1 + PLAYGROUND_PROTOTYPES.length) % PLAYGROUND_PROTOTYPES.length
                  )
                }
                className="h-8 w-8 rounded-full border border-black/10 bg-white flex items-center justify-center text-[#1A1A18] hover:bg-[#F3EFE6]"
                aria-label="Previous prototype"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <span className="px-2 text-[12px] font-mono text-[#5D5A52] tabular-nums">
                {activeIndex + 1} / {PLAYGROUND_PROTOTYPES.length}
              </span>
              <button
                type="button"
                onClick={() => setActiveIndex((activeIndex + 1) % PLAYGROUND_PROTOTYPES.length)}
                className="h-8 w-8 rounded-full border border-black/10 bg-white flex items-center justify-center text-[#1A1A18] hover:bg-[#F3EFE6]"
                aria-label="Next prototype"
              >
                <ChevronRight className="h-4 w-4" />
              </button>

              <button
                type="button"
                onClick={() => setActiveIndex(null)}
                className="ml-2 inline-flex items-center gap-1.5 rounded-full border border-black/10 bg-white px-3.5 py-1.5 text-[12px] font-medium text-[#1A1A18] hover:bg-[#F3EFE6]"
              >
                <X className="h-3.5 w-3.5" />
                <span>Close</span>
                <span className="hidden sm:inline rounded bg-[#ECE8DF] px-1.5 py-0.5 text-[9.5px] font-mono text-[#6B675E]">
                  Esc
                </span>
              </button>
            </div>
          </div>

          {/* Centered Interactive Stage */}
          <div className="flex-1 overflow-y-auto p-3.5 pb-[max(1.25rem,env(safe-area-inset-bottom))] sm:p-10 flex items-start sm:items-center justify-center">
            {activeProto.id === 'hakuna' && <HakunaPrototype />}
            {activeProto.id === 'khaata' && <KhaataPrototype />}
            {activeProto.id === 'designday' && <DesignDayToolsPrototype />}
            {activeProto.id === 'voice' && <VoiceCapturePrototype />}
            {activeProto.id === 'spending' && <SpendingPrototype />}
            {activeProto.id === 'pay' && <FriendPayPrototype />}
            {activeProto.id === 'reader' && <PullRefreshPrototype />}
            {activeProto.id === 'stay' && <StayPickerPrototype />}
            {activeProto.id === 'route' && <EvRoutePrototype />}
            {activeProto.id === 'multiplayer' && <MultiplayerPrototype />}
          </div>
        </div>
      )}
    </div>
  );
}
