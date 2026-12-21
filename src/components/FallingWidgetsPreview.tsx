import { Lock } from 'lucide-react';
import type { CSSProperties } from 'react';
import { CaseStudyId } from '../data/portfolioData';

interface FallingWidgetItem {
  title: string;
  meta: string;
  dotColor: string;
  tilt: string;
  positionClass: string;
  delayMs: number;
}

interface StageConfig {
  badge: string;
  badgeYear: string;
  canvasBg: string;
  widgets: FallingWidgetItem[];
}

const STAGE_DATA: Record<CaseStudyId, StageConfig> = {
  fennel: {
    badge: 'Fennel',
    badgeYear: 'AI NUTRITION',
    canvasBg: 'bg-gradient-to-b from-[#171326] via-[#201A36] to-[#2B2346]',
    widgets: [],
  },
  neo: {
    badge: 'Neo Workspace',
    badgeYear: 'PORTAL · 2024',
    canvasBg: 'bg-gradient-to-b from-[#07140E] via-[#0B1E15] to-[#132E22]',
    widgets: [
      {
        title: 'Figma Design System',
        meta: '48 Tokens · Synced',
        dotColor: '#2F5BFF',
        tilt: '-13deg',
        positionClass: 'top-3 left-3',
        delayMs: 0,
      },
      {
        title: '2 Pending Approvals',
        meta: 'Squad Leads · Ready',
        dotColor: '#D99A26',
        tilt: '11deg',
        positionClass: 'top-3 right-3.5',
        delayMs: 70,
      },
      {
        title: '⌘K Search 14 Tools',
        meta: '-47% Switch Time',
        dotColor: '#10B981',
        tilt: '-6deg',
        positionClass: 'top-[38%] left-[29%]',
        delayMs: 110,
      },
      {
        title: 'IT Helpdesk Intake',
        meta: '2.1x Faster Fix',
        dotColor: '#A8CBE4',
        tilt: '8deg',
        positionClass: 'bottom-2.5 left-3',
        delayMs: 170,
      },
      {
        title: '96% Weekly Active',
        meta: '1,400+ Employees',
        dotColor: '#22C55E',
        tilt: '-7deg',
        positionClass: 'bottom-2.5 right-3',
        delayMs: 230,
      },
    ],
  },
  ryanair: {
    badge: 'Ryanair UX',
    badgeYear: 'WEB + iOS',
    canvasBg: 'bg-gradient-to-b from-[#0B1B33] via-[#122A4D] to-[#1B3C6B]',
    widgets: [],
  },
  'ai-design-ops': {
    badge: 'AI Design Ops',
    badgeYear: 'NDA · LOCKED',
    canvasBg: 'bg-gradient-to-b from-[#0A1826] via-[#102235] to-[#172F47]',
    widgets: [],
  },
};

function FennelBowlVisual({ size }: { size: 'compact' | 'card' | 'featured' }) {
  const scaleClass =
    size === 'compact'
      ? 'scale-100'
      : size === 'featured'
        ? 'scale-[1.35]'
        : 'scale-[1.18]';

  return (
    <div
      className={`relative z-20 pointer-events-none flex items-center justify-center transition-transform duration-300 group-hover:scale-105 ${scaleClass}`}
    >
      <div className="animate-bowl-float relative flex flex-col items-center">
        {/* Warm Steam Wisps */}
        <svg
          viewBox="0 0 96 34"
          className="h-7 w-20 overflow-visible -mb-2.5"
          aria-hidden="true"
        >
          <path
            d="M30 28 C26 20, 34 14, 29 5"
            stroke="rgba(255,244,230,0.65)"
            strokeWidth="2.2"
            strokeLinecap="round"
            fill="none"
            className="animate-steam-1"
          />
          <path
            d="M48 30 C44 20, 52 13, 48 2"
            stroke="rgba(255,220,190,0.75)"
            strokeWidth="2.4"
            strokeLinecap="round"
            fill="none"
            className="animate-steam-2"
          />
          <path
            d="M66 28 C62 20, 70 14, 65 5"
            stroke="rgba(255,244,230,0.60)"
            strokeWidth="2.1"
            strokeLinecap="round"
            fill="none"
            className="animate-steam-3"
          />
        </svg>

        {/* Nourish Bowl Illustration */}
        <svg
          viewBox="0 0 120 74"
          className="w-[114px] h-[70px] drop-shadow-[0_12px_24px_rgba(0,0,0,0.45)]"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="bowlBodyGrad" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#FAF6EE" />
              <stop offset="100%" stopColor="#E6DDD0" />
            </linearGradient>
            <linearGradient id="bowlRimGrad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#26233D" />
              <stop offset="100%" stopColor="#19162B" />
            </linearGradient>
          </defs>

          <ellipse cx="60" cy="28" rx="37" ry="12" fill="#E8D2A6" />
          <ellipse cx="38" cy="26" rx="13" ry="7" transform="rotate(-14 38 26)" fill="#34A853" />
          <ellipse cx="44" cy="22" rx="10" ry="6" transform="rotate(10 44 22)" fill="#52C472" />
          <ellipse cx="77" cy="25" rx="12" ry="6.5" transform="rotate(15 77 25)" fill="#7BD177" />
          <ellipse cx="76" cy="26" rx="7" ry="3.5" transform="rotate(15 76 26)" fill="#C5EA9A" />
          <rect
            x="47"
            y="18"
            width="24"
            height="13"
            rx="5.5"
            transform="rotate(-5 59 24)"
            fill="#FF7A55"
          />
          <path d="M51 22 L57 27 M58 20 L64 26 M64 19 L69 24" stroke="#FFD0C2" strokeWidth="1.4" strokeLinecap="round" />
          <circle cx="34" cy="30" r="3.4" fill="#EF4444" />
          <circle cx="67" cy="32" r="3.1" fill="#F59E0B" />
          <circle cx="52" cy="32" r="1.1" fill="#FFFDF8" />
          <circle cx="60" cy="29" r="1.1" fill="#FFFDF8" />

          <path
            d="M17 30 C17 55, 34 65, 60 65 C86 65, 103 55, 103 30 Z"
            fill="url(#bowlBodyGrad)"
          />
          <ellipse cx="60" cy="30" rx="43" ry="9" fill="none" stroke="url(#bowlRimGrad)" strokeWidth="2.5" />
          <path d="M44 63.5 L76 63.5" stroke="#C8BEAF" strokeWidth="3.2" strokeLinecap="round" />
          <path
            d="M27 38 C29 48, 36 55, 46 58"
            stroke="rgba(255,255,255,0.75)"
            strokeWidth="2.2"
            strokeLinecap="round"
            fill="none"
          />
        </svg>
      </div>
    </div>
  );
}

function RyanairFlightVisual({ size }: { size: 'compact' | 'card' | 'featured' }) {
  const widthClass =
    size === 'compact'
      ? 'w-[205px]'
      : size === 'featured'
        ? 'w-[280px] scale-110'
        : 'w-[240px]';

  return (
    <div
      className={`relative z-20 pointer-events-none flex items-center justify-center transition-transform duration-300 group-hover:scale-105 ${widthClass}`}
    >
      <svg viewBox="0 0 220 76" className="w-full h-[68px] overflow-visible" aria-hidden="true">
        <ellipse cx="110" cy="48" rx="86" ry="15" fill="rgba(56, 189, 248, 0.12)" />

        {/* Origin & Destination beacons */}
        <circle cx="26" cy="52" r="4" fill="#FFC62E" />
        <circle cx="26" cy="52" r="9" fill="#FFC62E" fillOpacity="0.22" />
        <circle cx="194" cy="52" r="4" fill="#38BDF8" />
        <circle cx="194" cy="52" r="9" fill="#38BDF8" fillOpacity="0.22" />

        <text
          x="26"
          y="67"
          textAnchor="middle"
          fill="rgba(255,255,255,0.72)"
          fontSize="8.5"
          fontFamily="monospace"
          fontWeight="600"
        >
          STN
        </text>
        <text
          x="194"
          y="67"
          textAnchor="middle"
          fill="rgba(255,255,255,0.72)"
          fontSize="8.5"
          fontFamily="monospace"
          fontWeight="600"
        >
          BCN
        </text>

        {/* Curved Flight Arc */}
        <path
          d="M 26 52 Q 110 6 194 52"
          fill="none"
          stroke="rgba(255,255,255,0.34)"
          strokeWidth="1.8"
          strokeDasharray="4 4"
          className="animate-dash-flow"
        />

        {/* Animated Gliding Airplane */}
        <g transform="translate(110, 26)">
          <g className="animate-plane-cruise">
            <path
              d="M -28 5 L -11 1"
              stroke="rgba(255, 198, 46, 0.72)"
              strokeWidth="2"
              strokeLinecap="round"
            />
            <path
              d="M 13 0 L -2 -3.4 L -8.5 -10.5 L -11.5 -10.5 L -8 -2 L -13.5 -1.5 L -16.5 -5.2 L -18.5 -5.2 L -17 0 L -18.5 5.2 L -16.5 5.2 L -13.5 1.5 L -8 2 L -11.5 10.5 L -8.5 10.5 L -2 3.4 Z"
              fill="#FFFFFF"
              className="drop-shadow-[0_4px_12px_rgba(0,0,0,0.45)]"
            />
          </g>
        </g>
      </svg>
    </div>
  );
}

function LockedNdaVisual({ size }: { size: 'compact' | 'card' | 'featured' }) {
  const isCompact = size === 'compact';

  return (
    <div className="relative z-20 pointer-events-none flex flex-col items-center justify-center w-full h-full px-4">
      {/* Subtle redacted document silhouettes behind the lock */}
      <div
        aria-hidden="true"
        className="absolute inset-4 grid grid-cols-2 gap-2.5 opacity-25 blur-[2px]"
      >
        <div className="rounded-lg border border-white/15 bg-white/8 p-2.5 space-y-1.5 -rotate-3">
          <div className="h-2 w-12 rounded-full bg-white/40" />
          <div className="h-1.5 w-full rounded-full bg-white/25" />
          <div className="h-1.5 w-3/4 rounded-full bg-white/20" />
        </div>
        <div className="rounded-lg border border-white/15 bg-white/8 p-2.5 space-y-1.5 rotate-2 translate-y-2">
          <div className="h-2 w-10 rounded-full bg-[#D99A26]/60" />
          <div className="h-1.5 w-full rounded-full bg-white/25" />
          <div className="h-1.5 w-2/3 rounded-full bg-white/20" />
        </div>
        <div className="rounded-lg border border-white/15 bg-white/8 p-2.5 space-y-1.5 rotate-1">
          <div className="h-2 w-14 rounded-full bg-[#A7E6C5]/45" />
          <div className="h-1.5 w-5/6 rounded-full bg-white/20" />
        </div>
        <div className="rounded-lg border border-white/15 bg-white/8 p-2.5 space-y-1.5 -rotate-2">
          <div className="h-2 w-9 rounded-full bg-white/35" />
          <div className="h-1.5 w-full rounded-full bg-white/20" />
        </div>
      </div>

      {/* Centered Lock Emblem */}
      <div className="relative flex flex-col items-center gap-2 transition-transform duration-300 group-hover:scale-105">
        <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-[#D99A26]/45 bg-[#0B1F16]/85 shadow-[0_12px_28px_rgba(0,0,0,0.42)] backdrop-blur-sm">
          <Lock className="h-5 w-5 text-[#F5D799]" />
        </div>
        {!isCompact && (
          <div className="text-center">
            <div className="font-mono text-[10px] font-semibold tracking-[0.16em] uppercase text-[#F5D799]">
              Protected · Under NDA
            </div>
            <div className="mt-0.5 text-[11px] text-white/65">
              Shared on request only
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

interface FallingWidgetsPreviewProps {
  id: CaseStudyId;
  size?: 'compact' | 'card' | 'featured';
}

export function FallingWidgetsPreview({
  id,
  size = 'card',
}: FallingWidgetsPreviewProps) {
  const cfg = STAGE_DATA[id];
  const isCompact = size === 'compact';
  const heightClass =
    size === 'featured'
      ? 'h-[248px]'
      : size === 'card'
        ? 'h-[192px]'
        : 'h-[108px]';

  return (
    <div
      className={`relative w-full ${heightClass} rounded-[12px] ${cfg.canvasBg} overflow-hidden flex items-center justify-center`}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_48%,rgba(255,255,255,0.10),transparent_65%)]"
      />

      {/* Falling Tilted Widget Pills (Neo & AI Design Ops only) */}
      {cfg.widgets.map((w) => (
        <div
          key={w.title}
          style={
            {
              '--tilt': w.tilt,
              animationDelay: `${w.delayMs}ms`,
            } as CSSProperties
          }
          className={`falling-widget pointer-events-none absolute ${w.positionClass} z-10 flex items-center gap-1.5 rounded-lg bg-white px-2 py-1 shadow-[0_8px_20px_rgba(0,0,0,0.42)] border border-black/5 ${
            isCompact ? 'max-w-[118px]' : 'max-w-[148px]'
          }`}
        >
          <span
            className="h-2.5 w-2.5 rounded-[3px] shrink-0"
            style={{ backgroundColor: w.dotColor }}
          />
          <div className="min-w-0 leading-tight">
            <div
              className={`font-semibold text-[#1A1A18] truncate ${
                isCompact ? 'text-[8.5px]' : 'text-[9.5px]'
              }`}
            >
              {w.title}
            </div>
            {!isCompact && (
              <div className="text-[7.5px] text-[#6B675E] truncate">{w.meta}</div>
            )}
          </div>
        </div>
      ))}

      {/* Fennel: Bowl animation only */}
      {id === 'fennel' && <FennelBowlVisual size={size} />}

      {/* Ryanair: Aeroplane flight animation only */}
      {id === 'ryanair' && <RyanairFlightVisual size={size} />}

      {/* AI Design Ops: Locked NDA visual */}
      {id === 'ai-design-ops' && <LockedNdaVisual size={size} />}
    </div>
  );
}
