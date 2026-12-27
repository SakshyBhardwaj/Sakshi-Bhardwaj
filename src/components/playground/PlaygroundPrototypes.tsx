import {
  AlertTriangle,
  ArrowLeftRight,
  ArrowRight,
  ArrowUpRight,
  BatteryCharging,
  Calendar,
  Check,
  Delete,
  Flower2,
  MapPin,
  Mic,
  Minus,
  Navigation,
  Plus,
  RefreshCw,
  RotateCcw,
  Send,
  Sparkles,
  Square,
  Star,
  Users,
  Wind,
  X,
} from 'lucide-react';
import { useEffect, useRef, useState } from 'react';

export type PrototypeId =
  | 'hakuna'
  | 'khaata'
  | 'designday'
  | 'voice'
  | 'spending'
  | 'pay'
  | 'reader'
  | 'stay'
  | 'route'
  | 'multiplayer';

export interface PrototypeMeta {
  id: PrototypeId;
  title: string;
  subtitle: string;
  category: string;
  externalUrl?: string;
}

export const PLAYGROUND_PROTOTYPES: PrototypeMeta[] = [
  {
    id: 'designday',
    title: 'DesignDay Tools',
    subtitle: 'My curated hub of daily design resources & utilities',
    category: 'Resources & Tools',
    externalUrl: 'https://designdaytools.netlify.app/',
  },
  {
    id: 'hakuna',
    title: 'Hakuna',
    subtitle: 'Health companion for symptoms, lab decoding & doctor prep',
    category: 'Health AI App',
    externalUrl: 'https://hakuna.ai.studio/',
  },
  {
    id: 'khaata',
    title: 'Khaata',
    subtitle: 'Monthly household bill & expense ledger in one calm view',
    category: 'Finance App',
    externalUrl: 'https://mothlykhaata.ai.studio/',
  },
  {
    id: 'voice',
    title: 'Voice-first capture',
    subtitle: 'Streamed voice transcript sorted into expenses & reminders',
    category: 'Multimodal AI',
  },
  {
    id: 'spending',
    title: 'Where the money went',
    subtitle: 'Week / Month / Year spending curves & category breakdown',
    category: 'Data Visualization',
  },
  {
    id: 'pay',
    title: 'Paying a friend back',
    subtitle: 'Press-and-hold radial transfer confirmation & live balance',
    category: 'Micro-interaction',
  },
  {
    id: 'reader',
    title: 'Pull to refresh',
    subtitle: 'Elastic pull tension reader revealing fresh dispatches',
    category: 'Tactile Physics',
  },
  {
    id: 'stay',
    title: 'Pick your dates',
    subtitle: 'AI price-shift suggestion & interactive stay calendar',
    category: 'Booking Flow',
  },
  {
    id: 'route',
    title: 'Route with a charging stop',
    subtitle: 'Live EV rerouting when mid-trip chargers fill up',
    category: 'Context-Aware AI',
  },
  {
    id: 'multiplayer',
    title: 'Multiplayer presence',
    subtitle: 'Live critique canvas with sticky notes, cursors & chat',
    category: 'Collaboration',
  },
];

/* -------------------------------------------------------------------------- */
/* 1. Generative Meadow Lab (Preserved existing lab)                          */
/* -------------------------------------------------------------------------- */

interface GardenFlower {
  id: number;
  x: number;
  y: number;
  petals: number;
  color: string;
  centerColor: string;
  scale: number;
  tilt: number;
}

const FLOWER_PALETTES = [
  { name: 'Blossom Pink', petal: '#F29BC0', center: '#F6C85F' },
  { name: 'Sunbeam Gold', petal: '#F4C95D', center: '#78552F' },
  { name: 'Cobalt Periwinkle', petal: '#6E85FF', center: '#FDF6DC' },
  { name: 'Wild Poppy', petal: '#EE7A89', center: '#4B341F' },
];

export function MeadowPrototype({
  trailEnabled,
  onToggleTrail,
  compact = false,
}: {
  trailEnabled: boolean;
  onToggleTrail: () => void;
  compact?: boolean;
}) {
  const [selectedPaletteIdx, setSelectedPaletteIdx] = useState(0);
  const [breezeStrength, setBreezeStrength] = useState(1);
  const [flowers, setFlowers] = useState<GardenFlower[]>([
    { id: 1, x: 22, y: 68, petals: 6, color: '#F29BC0', centerColor: '#F6C85F', scale: 1.05, tilt: -3 },
    { id: 2, x: 48, y: 55, petals: 5, color: '#6E85FF', centerColor: '#FDF6DC', scale: 1.15, tilt: 2 },
    { id: 3, x: 74, y: 62, petals: 6, color: '#EE7A89', centerColor: '#4B341F', scale: 0.95, tilt: -2 },
  ]);

  const handleCanvasClick = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = Math.min(92, Math.max(8, ((e.clientX - rect.left) / rect.width) * 100));
    const y = Math.min(86, Math.max(20, ((e.clientY - rect.top) / rect.height) * 100));
    const pal = FLOWER_PALETTES[selectedPaletteIdx];
    const newFlower: GardenFlower = {
      id: Date.now() + Math.random(),
      x,
      y,
      petals: 5 + Math.floor(Math.random() * 2),
      color: pal.petal,
      centerColor: pal.center,
      scale: 0.85 + Math.random() * 0.4,
      tilt: (Math.random() - 0.5) * 8,
    };
    setFlowers((prev) => [...prev.slice(-17), newFlower]);
  };

  return (
    <div className="w-full max-w-[720px] space-y-3">
      {/* Controls Bar */}
      <div className="rounded-2xl border border-[#E6E1D6] bg-[#FAF8F4] p-3 flex flex-wrap items-center justify-between gap-2.5 shadow-xs">
        <div className="flex flex-wrap items-center gap-1.5">
          {FLOWER_PALETTES.map((p, idx) => (
            <button
              key={p.name}
              type="button"
              onClick={() => setSelectedPaletteIdx(idx)}
              className={`inline-flex items-center gap-1.5 rounded-xl px-2.5 py-1.5 text-[11.5px] font-medium transition-all ${
                selectedPaletteIdx === idx
                  ? 'bg-[#11251B] text-white'
                  : 'bg-white text-[#4F4D46] border border-[#E5DFD2] hover:bg-[#F5F2EB]'
              }`}
            >
              <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: p.petal }} />
              <span>{p.name}</span>
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2.5">
          <label className="inline-flex items-center gap-1.5 text-[11.5px] text-[#5D5A52]">
            <Wind className="h-3.5 w-3.5 text-[#2F5BFF]" />
            <span>Breeze</span>
            <input
              type="range"
              min={0.5}
              max={2}
              step={0.25}
              value={breezeStrength}
              onChange={(e) => setBreezeStrength(Number(e.target.value))}
              className="w-16 accent-[#2F5BFF]"
            />
          </label>

          <button
            type="button"
            onClick={onToggleTrail}
            className={`inline-flex items-center gap-1 rounded-xl px-2.5 py-1.5 text-[11.5px] font-medium border transition-colors ${
              trailEnabled
                ? 'bg-[#E3EAFF] border-[#B6C7FF] text-[#2F5BFF]'
                : 'bg-white border-[#DFD9CC] text-[#4F4D46]'
            }`}
          >
            <Sparkles className="h-3 w-3" />
            <span>Petal Trail: {trailEnabled ? 'On' : 'Off'}</span>
          </button>

          <button
            type="button"
            onClick={() => setFlowers([])}
            className="inline-flex items-center gap-1 rounded-xl border border-[#DFD9CC] bg-white px-2.5 py-1.5 text-[11.5px] font-medium text-[#4F4D46] hover:bg-[#F5F2EB]"
          >
            <RotateCcw className="h-3 w-3" />
            <span>Clear</span>
          </button>
        </div>
      </div>

      {/* Meadow Canvas */}
      <div
        onClick={handleCanvasClick}
        data-cursor="Plant"
        className={`relative ${
          compact ? 'h-[260px]' : 'h-[350px]'
        } w-full overflow-hidden rounded-[22px] border border-[#D8E2E8] bg-gradient-to-b from-[#DDE8F0] via-[#EEF3F0] to-[#DCE4D0] shadow-inner cursor-crosshair select-none`}
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-16 right-8 h-52 w-52 rounded-full bg-[#FFE9B8]/45 blur-3xl"
        />
        <div className="pointer-events-none relative z-10 p-5 sm:p-6 max-w-md">
          <div className="font-serif italic text-[20px] sm:text-[24px] leading-snug text-[#253B48]">
            &ldquo;Sometimes the quietest mornings carry the softest reminders that you are still growing.&rdquo;
          </div>
          <div className="mt-1.5 text-[12px] text-[#4C6472]">
            Click anywhere below to plant wildflowers ({flowers.length}/18 blooms)
          </div>
        </div>

        {flowers.map((f) => {
          const stemHeight = Math.max(40, (98 - f.y) * 2.1);
          return (
            <div
              key={f.id}
              style={{
                left: `${f.x}%`,
                bottom: '0%',
                height: `${stemHeight}px`,
                transform: `translateX(-50%) scale(${f.scale})`,
                transformOrigin: 'bottom center',
              }}
              className="pointer-events-none absolute"
            >
              <div
                className="flower-stem h-full w-12 flex items-start justify-center"
                style={{
                  animationDuration: `${(5.2 / breezeStrength).toFixed(2)}s`,
                  transform: `rotate(${f.tilt}deg)`,
                }}
              >
                <svg viewBox="0 0 48 120" fill="none" className="h-full w-full overflow-visible" preserveAspectRatio="none">
                  <path d="M24 120 Q21 70 24 22" stroke="#63784C" strokeWidth="2.2" strokeLinecap="round" />
                  <path d="M23 76 Q14 70 12 63 Q19 64 23 71" fill="#7D9460" />
                  <g className="flower-head">
                    {Array.from({ length: f.petals }).map((_, idx) => {
                      const angle = (idx * 360) / f.petals;
                      return (
                        <ellipse
                          key={idx}
                          cx="24"
                          cy="13"
                          rx="4.2"
                          ry="7.5"
                          fill={f.color}
                          transform={`rotate(${angle} 24 22)`}
                        />
                      );
                    })}
                    <circle cx="24" cy="22" r="4.2" fill={f.centerColor} />
                  </g>
                </svg>
              </div>
            </div>
          );
        })}

        {flowers.length === 0 && (
          <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
            <div className="inline-flex items-center gap-2 rounded-2xl bg-white/80 px-4 py-2 text-[12.5px] font-medium text-[#2F4754] shadow-xs">
              <Flower2 className="h-4 w-4 text-[#2F5BFF]" />
              <span>Tap anywhere to plant your first wildflower</span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 2. Voice-First AI Capture                                                  */
/* -------------------------------------------------------------------------- */

interface CaptureEntry {
  id: number;
  kind: 'expense' | 'reminder' | 'note';
  label: string;
  sub: string;
  time: string;
}

const VOICE_SCENARIOS = [
  {
    id: 'groceries',
    buttonLabel: 'Groceries & call',
    transcript:
      "Paid ₹2,400 for groceries at Nature's Basket, remind me to call Priya about Saturday, and an idea: onboarding checklists.",
    parsed: [
      { id: 101, kind: 'expense' as const, label: '₹2,400', sub: "Groceries · Nature's Basket" },
      { id: 102, kind: 'reminder' as const, label: 'Call Priya', sub: 'Saturday, about the weekend' },
    ],
  },
  {
    id: 'plumber',
    buttonLabel: 'Plumber quote',
    transcript:
      'The plumber quoted ₹3,000 for the bathroom tiles, and remind me to water the plants tomorrow morning.',
    parsed: [
      { id: 201, kind: 'expense' as const, label: '₹3,000', sub: 'Home · Plumber' },
      { id: 202, kind: 'reminder' as const, label: 'Water the plants', sub: 'Tomorrow, 8:00 am' },
    ],
  },
];

export function VoiceCapturePrototype() {
  const [phase, setPhase] = useState<'idle' | 'listening' | 'sorting' | 'review'>('idle');
  const [scenarioIdx, setScenarioIdx] = useState(0);
  const [typedWords, setTypedWords] = useState(0);
  const [elapsedSec, setElapsedSec] = useState(0);
  const [draftCards, setDraftCards] = useState<
    Array<{ id: number; kind: 'expense' | 'reminder' | 'note'; label: string; sub: string }>
  >([]);
  const [entries, setEntries] = useState<CaptureEntry[]>([
    { id: 1, kind: 'reminder', label: 'Pick up the dry cleaning', sub: 'Errands', time: '8:52 am' },
    { id: 2, kind: 'expense', label: '₹180 · Chai and toast', sub: 'Cafe', time: '8:14 am' },
  ]);

  const scenario = VOICE_SCENARIOS[scenarioIdx];
  const words = scenario.transcript.split(' ');

  useEffect(() => {
    if (phase !== 'listening') return;
    setTypedWords(0);
    setElapsedSec(0);

    const wordTimer = window.setInterval(() => {
      setTypedWords((prev) => {
        if (prev + 1 >= words.length) {
          window.clearInterval(wordTimer);
          setPhase('sorting');
          return words.length;
        }
        return prev + 1;
      });
    }, 150);

    const secTimer = window.setInterval(() => {
      setElapsedSec((s) => s + 1);
    }, 1000);

    return () => {
      window.clearInterval(wordTimer);
      window.clearInterval(secTimer);
    };
  }, [phase, scenarioIdx, words.length]);

  useEffect(() => {
    if (phase !== 'sorting') return;
    const t = window.setTimeout(() => {
      setDraftCards(scenario.parsed);
      setPhase('review');
    }, 750);
    return () => window.clearTimeout(t);
  }, [phase, scenario]);

  const startRecording = (idx?: number) => {
    if (typeof idx === 'number') {
      setScenarioIdx(idx);
    } else {
      setScenarioIdx((prev) => (prev + 1) % VOICE_SCENARIOS.length);
    }
    setPhase('listening');
  };

  const commitDrafts = () => {
    const nowTime = 'Just now';
    const newItems: CaptureEntry[] = draftCards.map((c) => ({
      id: Date.now() + c.id,
      kind: c.kind,
      label: c.kind === 'expense' ? `${c.label} · ${c.sub.split('·')[0].trim()}` : c.label,
      sub: c.sub,
      time: nowTime,
    }));
    setEntries((prev) => [...newItems, ...prev]);
    setDraftCards([]);
    setPhase('idle');
  };

  const toggleExpenseToNote = (cardId: number) => {
    setDraftCards((prev) =>
      prev.map((c) =>
        c.id === cardId
          ? {
              ...c,
              kind: c.kind === 'expense' ? 'note' : 'expense',
            }
          : c
      )
    );
  };

  return (
    <div className="w-full max-w-[332px] sm:max-w-[356px] rounded-[28px] sm:rounded-[34px] bg-[#FBF9F4] border border-black/10 shadow-[0_24px_60px_rgba(26,26,24,0.14)] p-4 sm:p-5 flex flex-col justify-between min-h-[480px] sm:min-h-[510px]">
      <div>
        {/* Header */}
        <div className="flex items-start justify-between">
          <div>
            <h3 className="font-serif text-[23px] font-semibold text-[#1A1A18] leading-none">
              Capture
            </h3>
            <p className="text-[11px] text-[#7A756B] mt-1">Tuesday, 29 September</p>
          </div>
          <span className="rounded-full bg-[#ECE8DF] px-2.5 py-1 text-[10.5px] font-medium text-[#4F4C45] tabular-nums">
            {entries.length} today
          </span>
        </div>

        {/* Dynamic Body */}
        {phase === 'idle' && (
          <div className="mt-5">
            <h4 className="font-serif text-[20px] leading-snug text-[#1A1A18]">
              Say it the way it comes out.
            </h4>
            <p className="mt-1 text-[11.5px] text-[#706B60] leading-relaxed">
              Spending, reminders and stray ideas get sorted for you, after you talk.
            </p>

            {/* Quick Voice Scenario Starters */}
            <div className="mt-3 flex flex-wrap gap-1.5">
              {VOICE_SCENARIOS.map((sc, idx) => (
                <button
                  key={sc.id}
                  type="button"
                  onClick={() => startRecording(idx)}
                  className="rounded-lg border border-[#E2DDD1] bg-white px-2.5 py-1 text-[10.5px] font-medium text-[#4D4940] hover:border-[#E05A2B] hover:text-[#E05A2B] transition-colors"
                >
                  Try &ldquo;{sc.buttonLabel}&rdquo;
                </button>
              ))}
            </div>

            <div className="mt-4">
              <div className="text-[9.5px] font-mono tracking-wider uppercase text-[#8E897E] mb-2">
                Today
              </div>
              <div className="space-y-2 max-h-[200px] overflow-y-auto pr-0.5">
                {entries.map((entry) => (
                  <div
                    key={entry.id}
                    className="flex items-center justify-between rounded-xl bg-white border border-black/6 px-3 py-2.5 shadow-2xs"
                  >
                    <div className="flex items-center gap-2 min-w-0">
                      <span
                        className={`h-2 w-2 rounded-full shrink-0 ${
                          entry.kind === 'expense'
                            ? 'bg-[#22A06B]'
                            : entry.kind === 'note'
                              ? 'bg-[#D99A26]'
                              : 'bg-[#2F5BFF]'
                        }`}
                      />
                      <span className="text-[12px] font-medium text-[#1A1A18] truncate">
                        {entry.label}
                      </span>
                    </div>
                    <span className="text-[10px] text-[#8E897E] shrink-0 ml-2 tabular-nums">
                      {entry.time}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {(phase === 'listening' || phase === 'sorting') && (
          <div className="mt-6">
            <div className="min-h-[160px] text-[19px] font-serif leading-relaxed text-[#1A1A18]">
              <span>{words.slice(0, typedWords).join(' ')}</span>
              {phase === 'listening' && (
                <span className="inline-block w-0.5 h-5 bg-[#E05A2B] ml-1 align-middle animate-pulse" />
              )}
            </div>
          </div>
        )}

        {phase === 'review' && (
          <div className="mt-4 space-y-2.5">
            <div className="rounded-xl bg-[#EEF2FA] px-3 py-2 text-[12px] text-[#3B4252] leading-snug">
              {scenario.transcript}
            </div>
            {draftCards.map((card) => (
              <div
                key={card.id}
                className="rounded-2xl bg-white border border-black/8 p-3 shadow-sm space-y-2"
              >
                <div className="flex items-start gap-2.5">
                  <span
                    className={`mt-0.5 inline-flex h-7 w-7 items-center justify-center rounded-lg text-[12px] font-semibold shrink-0 ${
                      card.kind === 'expense'
                        ? 'bg-[#E3F5EB] text-[#1D7F53]'
                        : card.kind === 'note'
                          ? 'bg-[#FFF3D6] text-[#9A6700]'
                          : 'bg-[#E6ECFF] text-[#2F5BFF]'
                    }`}
                  >
                    {card.kind === 'expense' ? '₹' : card.kind === 'note' ? '✎' : '◷'}
                  </span>
                  <div className="min-w-0">
                    <div className="text-[9.5px] font-mono uppercase tracking-wider text-[#8C877C]">
                      {card.kind}
                    </div>
                    <div className="text-[14.5px] font-semibold text-[#1A1A18] tabular-nums">
                      {card.label}
                    </div>
                    <div className="text-[11px] text-[#7A756B]">{card.sub}</div>
                  </div>
                </div>
                {card.kind !== 'reminder' && (
                  <div className="pt-1 border-t border-black/5 flex items-center justify-between text-[10.5px]">
                    <span className="text-[#8C877C]">
                      {card.kind === 'expense' ? 'Not an expense?' : 'Convert back?'}
                    </span>
                    <button
                      type="button"
                      onClick={() => toggleExpenseToNote(card.id)}
                      className="font-medium text-[#E05A2B] hover:underline"
                    >
                      {card.kind === 'expense' ? 'Move to notes' : 'Mark as expense'}
                    </button>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Bottom Mic Bar */}
      <div className="pt-4 mt-4 border-t border-black/6">
        {phase === 'idle' && (
          <div className="flex flex-col items-center gap-2.5">
            <p className="text-[10.5px] text-[#8C877C]">Tap the microphone to try voice AI sorting</p>
            <button
              type="button"
              onClick={() => startRecording()}
              className="h-12 w-12 rounded-full bg-[#1A1A18] text-white flex items-center justify-center shadow-md hover:scale-105 transition-transform"
              aria-label="Start voice capture"
            >
              <Mic className="h-5 w-5" />
            </button>
          </div>
        )}

        {phase === 'listening' && (
          <div className="flex flex-col items-center gap-3">
            <div className="flex items-center gap-2 text-[11px] font-medium text-[#D9381E] tabular-nums">
              <span className="h-2 w-2 rounded-full bg-[#D9381E] animate-pulse" />
              <span>0:0{elapsedSec} · Listening, tap stop to sort</span>
            </div>
            <div className="flex items-center gap-1 h-5">
              {[0.4, 0.9, 0.5, 1, 0.7, 0.95, 0.55, 0.85, 0.45].map((h, i) => (
                <span
                  key={i}
                  style={{ height: `${Math.round(h * 18)}px`, animationDelay: `${i * 75}ms` }}
                  className="w-1 rounded-full bg-[#D9381E] animate-eq-2"
                />
              ))}
            </div>
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => setPhase('idle')}
                className="h-10 w-10 rounded-full border border-black/10 bg-white flex items-center justify-center text-[#5D5A52] hover:text-[#1A1A18]"
                aria-label="Cancel recording"
              >
                <X className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => setPhase('sorting')}
                className="h-12 w-12 rounded-full bg-[#D9381E] text-white flex items-center justify-center shadow-md hover:scale-105 transition-transform"
                aria-label="Stop and sort"
              >
                <Square className="h-4 w-4 fill-current" />
              </button>
            </div>
          </div>
        )}

        {phase === 'sorting' && (
          <div className="flex flex-col items-center gap-2 py-2">
            <div className="text-[11.5px] font-medium text-[#6B675E]">Sorting into expenses &amp; tasks…</div>
            <div className="h-1 w-32 rounded-full bg-[#E6E1D6] overflow-hidden">
              <div className="h-full w-2/3 bg-[#1A1A18] rounded-full animate-pulse" />
            </div>
          </div>
        )}

        {phase === 'review' && (
          <div className="flex items-center justify-center gap-3">
            <button
              type="button"
              onClick={() => startRecording()}
              className="h-11 w-11 rounded-full bg-[#1A1A18] text-white flex items-center justify-center hover:bg-[#33332E]"
              aria-label="Record again"
            >
              <Mic className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={commitDrafts}
              className="inline-flex items-center gap-1.5 h-11 rounded-full bg-white border border-black/12 px-5 text-[12.5px] font-semibold text-[#1A1A18] shadow-xs hover:bg-[#F3EFE6]"
            >
              <Check className="h-4 w-4 text-[#1D7F53]" />
              <span>Save to Today</span>
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 3. Where the Money Went (Spending Lens)                                    */
/* -------------------------------------------------------------------------- */

type SpendingRange = 'week' | 'month' | 'year';

interface SpendingDataset {
  subtitle: string;
  spent: string;
  delta: string;
  deltaUp: boolean;
  budgetLabel: string;
  budgetValue: string;
  budgetSub: string;
  avgLabel: string;
  avgValue: string;
  avgSub: string;
  countLabel: string;
  curvePath: string;
  budgetLineY: number;
  overAlert?: string;
  categories: Array<{ name: string; amount: string; pct: number; color: string }>;
}

const SPENDING_DATA: Record<SpendingRange, SpendingDataset> = {
  week: {
    subtitle: 'Spent, last 7 days',
    spent: '₹7,480',
    delta: '12.7% vs previous 7 days',
    deltaUp: false,
    budgetLabel: 'Left to spend',
    budgetValue: '₹520',
    budgetSub: '93% of ₹8,000',
    avgLabel: 'Daily average',
    avgValue: '₹1,069',
    avgSub: 'Biggest: BigBasket ₹3,180',
    countLabel: '14 payments',
    curvePath: 'M 10 138 Q 68 124 125 104 T 235 66 T 345 48',
    budgetLineY: 42,
    categories: [
      { name: 'Food & dining', amount: '₹3,120', pct: 42, color: '#EA580C' },
      { name: 'Groceries', amount: '₹3,610', pct: 48, color: '#EAB308' },
      { name: 'Travel', amount: '₹750', pct: 10, color: '#0EA5E9' },
      { name: 'Rent & bills', amount: '₹0', pct: 0, color: '#6366F1' },
      { name: 'Shopping', amount: '₹0', pct: 0, color: '#D946EF' },
    ],
  },
  month: {
    subtitle: 'Spent, September',
    spent: '₹64,707',
    delta: '12.6% vs Aug ₹74k',
    deltaUp: false,
    budgetLabel: 'Over budget',
    budgetValue: '₹4,707',
    budgetSub: '108% of ₹60,000',
    avgLabel: 'Daily average',
    avgValue: '₹2,231',
    avgSub: 'Biggest: Rent ₹22,000',
    countLabel: '67 payments',
    curvePath: 'M 10 140 Q 82 118 148 96 T 250 74 L 345 36',
    budgetLineY: 68,
    overAlert: 'Over since 22 Sep',
    categories: [
      { name: 'Rent & bills', amount: '₹25,228', pct: 39, color: '#6366F1' },
      { name: 'Food & dining', amount: '₹11,990', pct: 19, color: '#EA580C' },
      { name: 'Groceries', amount: '₹7,910', pct: 12, color: '#EAB308' },
      { name: 'Travel', amount: '₹7,070', pct: 11, color: '#0EA5E9' },
      { name: 'Shopping', amount: '₹4,432', pct: 7, color: '#D946EF' },
      { name: 'Health & other', amount: '₹8,077', pct: 12, color: '#22C55E' },
    ],
  },
  year: {
    subtitle: 'Spent, 12 months',
    spent: '₹6,94,829',
    delta: 'Oct 2025 to Sep 2026',
    deltaUp: true,
    budgetLabel: 'Left to spend',
    budgetValue: '₹25,171',
    budgetSub: '97% of ₹7,20,000',
    avgLabel: 'Monthly average',
    avgValue: '₹57,902',
    avgSub: 'Biggest: Rent ₹2,64,000',
    countLabel: '741 payments',
    curvePath: 'M 10 142 Q 95 110 185 82 T 345 45',
    budgetLineY: 36,
    categories: [
      { name: 'Rent & bills', amount: '₹2,77,200', pct: 40, color: '#6366F1' },
      { name: 'Food & dining', amount: '₹1,23,600', pct: 18, color: '#EA580C' },
      { name: 'Groceries', amount: '₹86,100', pct: 12, color: '#EAB308' },
      { name: 'Travel', amount: '₹64,220', pct: 9, color: '#0EA5E9' },
      { name: 'Shopping', amount: '₹54,209', pct: 8, color: '#D946EF' },
      { name: 'Health & other', amount: '₹89,500', pct: 13, color: '#22C55E' },
    ],
  },
};

export function SpendingPrototype() {
  const [range, setRange] = useState<SpendingRange>('month');
  const [activeCat, setActiveCat] = useState<string | null>(null);
  const d = SPENDING_DATA[range];

  // Calculate SVG donut segments
  const radius = 38;
  const circumference = 2 * Math.PI * radius;
  let cumulative = 0;

  return (
    <div className="w-full max-w-[760px] rounded-[24px] bg-[#FAF9F6] border border-black/10 shadow-[0_24px_60px_rgba(26,26,24,0.12)] p-5 sm:p-6">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-black/6">
        <div>
          <h3 className="text-[20px] font-semibold text-[#1A1A18] tracking-tight">Spending</h3>
          <p className="text-[11.5px] text-[#7D786E]">All accounts · HDFC, ICICI, UPI</p>
        </div>

        <div className="inline-flex rounded-xl bg-[#ECE8DF] p-1 gap-0.5">
          {(['week', 'month', 'year'] as SpendingRange[]).map((r) => (
            <button
              key={r}
              type="button"
              onClick={() => setRange(r)}
              className={`rounded-lg px-3.5 py-1.5 text-[12px] font-medium capitalize transition-all ${
                range === r ? 'bg-white text-[#1A1A18] shadow-2xs' : 'text-[#6B675E] hover:text-[#1A1A18]'
              }`}
            >
              {r}
            </button>
          ))}
        </div>
      </div>

      {/* Main Grid */}
      <div className="mt-5 grid grid-cols-1 md:grid-cols-12 gap-5">
        {/* Left Chart & KPIs */}
        <div className="md:col-span-7 space-y-4">
          <div className="grid grid-cols-3 gap-3">
            <div>
              <div className="text-[10.5px] text-[#7D786E]">{d.subtitle}</div>
              <div className="text-[20px] sm:text-[23px] font-semibold text-[#1A1A18] tabular-nums">
                {d.spent}
              </div>
              <div className="text-[10px] text-[#1D7F53]">{d.delta}</div>
            </div>
            <div>
              <div className="text-[10.5px] text-[#7D786E]">{d.budgetLabel}</div>
              <div
                className={`text-[17px] sm:text-[19px] font-semibold tabular-nums ${
                  d.overAlert ? 'text-[#D9381E]' : 'text-[#1A1A18]'
                }`}
              >
                {d.budgetValue}
              </div>
              <div className="text-[10px] text-[#7D786E] tabular-nums">{d.budgetSub}</div>
            </div>
            <div>
              <div className="text-[10.5px] text-[#7D786E]">{d.avgLabel}</div>
              <div className="text-[17px] sm:text-[19px] font-semibold text-[#1A1A18] tabular-nums">
                {d.avgValue}
              </div>
              <div className="text-[10px] text-[#7D786E] truncate">{d.avgSub}</div>
            </div>
          </div>

          <div className="rounded-2xl bg-white border border-black/6 p-4">
            <div className="flex items-center justify-between text-[11px] mb-2">
              <span className="font-medium text-[#1A1A18]">Running total</span>
              <span className="text-[#8C877C]">Dashed = monthly budget</span>
            </div>
            <svg viewBox="0 0 360 155" className="w-full h-[145px] overflow-visible">
              {/* Budget dashed line */}
              <line
                x1="10"
                y1={d.budgetLineY}
                x2="350"
                y2={d.budgetLineY}
                stroke="#C5C0B5"
                strokeDasharray="4 4"
                strokeWidth="1.2"
              />
              {/* Curve */}
              <path
                d={d.curvePath}
                fill="none"
                stroke={d.overAlert ? '#D9381E' : '#1A1A18'}
                strokeWidth="2.4"
                strokeLinecap="round"
              />
              <circle
                cx="345"
                cy={d.overAlert ? 36 : range === 'week' ? 48 : 45}
                r="4"
                fill={d.overAlert ? '#D9381E' : '#1A1A18'}
              />
              {d.overAlert && (
                <g transform="translate(152, 86)">
                  <rect width="102" height="20" rx="10" fill="#1A1A18" />
                  <text
                    x="51"
                    y="13.5"
                    textAnchor="middle"
                    fill="#FFFFFF"
                    fontSize="9.5"
                    fontWeight="600"
                  >
                    {d.overAlert}
                  </text>
                </g>
              )}
            </svg>
          </div>
        </div>

        {/* Right Donut & Categories */}
        <div className="md:col-span-5 rounded-2xl bg-white border border-black/6 p-4 flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="text-[12px] font-semibold text-[#1A1A18]">Categories</span>
            <span className="text-[10.5px] text-[#8C877C] tabular-nums">{d.countLabel}</span>
          </div>

          <div className="my-3 flex items-center justify-center relative">
            <svg viewBox="0 0 100 100" className="h-[112px] w-[112px] -rotate-90">
              {d.categories.map((cat) => {
                const dash = (cat.pct / 100) * circumference;
                const offset = -cumulative;
                cumulative += dash;
                if (cat.pct === 0) return null;
                return (
                  <circle
                    key={cat.name}
                    cx="50"
                    cy="50"
                    r={radius}
                    fill="none"
                    stroke={cat.color}
                    strokeWidth={activeCat === cat.name ? 11 : 8.5}
                    strokeDasharray={`${Math.max(0, dash - 2)} ${circumference}`}
                    strokeDashoffset={offset}
                    className="transition-all duration-200"
                  />
                );
              })}
            </svg>
            <div className="absolute text-center pointer-events-none">
              <div className="text-[13px] font-semibold text-[#1A1A18] tabular-nums">{d.spent}</div>
              <div className="text-[9px] text-[#8C877C]">total</div>
            </div>
          </div>

          <div className="space-y-1.5">
            {d.categories.map((cat) => (
              <div
                key={cat.name}
                onMouseEnter={() => setActiveCat(cat.name)}
                onMouseLeave={() => setActiveCat(null)}
                className="flex items-center justify-between text-[11px] rounded-lg px-1.5 py-0.5 hover:bg-[#F7F4ED] transition-colors cursor-default"
              >
                <div className="flex items-center gap-2 min-w-0">
                  <span className="h-2 w-2 rounded-full shrink-0" style={{ backgroundColor: cat.color }} />
                  <span className="text-[#4F4C45] truncate">{cat.name}</span>
                </div>
                <div className="flex items-center gap-2 tabular-nums shrink-0">
                  <span className="font-medium text-[#1A1A18]">{cat.amount}</span>
                  <span className="text-[#8C877C] w-7 text-right">{cat.pct}%</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 4. Tap & Hold Friend Pay                                                   */
/* -------------------------------------------------------------------------- */

export function FriendPayPrototype() {
  const [amountStr, setAmountStr] = useState('125');
  const [balance, setBalance] = useState(8420.5);
  const [holdProgress, setHoldProgress] = useState(0);
  const [isHolding, setIsHolding] = useState(false);
  const [stage, setStage] = useState<'input' | 'sending' | 'sent'>('input');
  const [bankStep, setBankStep] = useState(0);

  const amountVal = Number(amountStr) || 0;
  const canPay = amountVal > 0 && amountVal <= balance;
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    if (!isHolding || !canPay || stage !== 'input') return;
    const start = Date.now();
    const duration = 950;
    timerRef.current = window.setInterval(() => {
      const pct = Math.min(100, ((Date.now() - start) / duration) * 100);
      setHoldProgress(pct);
      if (pct >= 100) {
        if (timerRef.current) window.clearInterval(timerRef.current);
        setIsHolding(false);
        setStage('sending');
        setBankStep(0);
      }
    }, 20);
    return () => {
      if (timerRef.current) window.clearInterval(timerRef.current);
    };
  }, [isHolding, canPay, stage]);

  useEffect(() => {
    if (stage !== 'sending') return;
    const t1 = window.setTimeout(() => setBankStep(1), 500);
    const t2 = window.setTimeout(() => setBankStep(2), 1050);
    const t3 = window.setTimeout(() => {
      setBalance((b) => Math.max(0, Number((b - amountVal).toFixed(2))));
      setStage('sent');
    }, 1600);
    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
      window.clearTimeout(t3);
    };
  }, [stage, amountVal]);

  const stopHolding = () => {
    setIsHolding(false);
    setHoldProgress(0);
  };

  const tapDigit = (d: string) => {
    setAmountStr((prev) => {
      if (prev === '0') return d;
      if (prev.length >= 5) return prev;
      return prev + d;
    });
  };

  const formattedBalance = balance.toLocaleString('en-IN', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });

  return (
    <div className="w-full max-w-[332px] sm:max-w-[356px] rounded-[28px] sm:rounded-[34px] bg-[#FBF9F4] border border-black/10 shadow-[0_24px_60px_rgba(26,26,24,0.14)] p-4 sm:p-5 flex flex-col justify-between min-h-[480px] sm:min-h-[510px]">
      {/* Recipient & Transfer Path Header */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="h-9 w-9 rounded-full bg-[#DCE6FA] text-[#2F5BFF] text-[12px] font-bold flex items-center justify-center">
              RM
            </div>
            <div>
              <div className="text-[13.5px] font-semibold text-[#1A1A18]">Rohan Mehta</div>
              <div className="text-[10.5px] text-[#7D786E]">rohan.mehta@okaxis</div>
            </div>
          </div>
          <span className="rounded-md bg-[#ECE8DF] px-2 py-0.5 text-[9.5px] font-mono text-[#5D5A52]">
            {stage === 'sent' ? 'SENT' : stage === 'sending' ? 'LIVE' : 'UPI'}
          </span>
        </div>

        {/* Status Rail */}
        <div className="rounded-2xl bg-white border border-black/6 px-3.5 py-2.5">
          <div className="flex items-center justify-between text-[9.5px] text-[#7D786E]">
            {['Idle', 'Amount', 'Confirm', 'Sending', 'Sent'].map((label, idx) => {
              const activeIdx = stage === 'sent' ? 4 : stage === 'sending' ? 3 : amountVal > 0 ? 1 : 0;
              const isActive = idx <= activeIdx;
              return (
                <div key={label} className="flex flex-col items-center gap-1">
                  <span
                    className={`h-2 w-2 rounded-full ${
                      stage === 'sent' && idx === 4
                        ? 'bg-[#1D7F53]'
                        : isActive
                          ? 'bg-[#D9381E]'
                          : 'bg-[#DFDAD0]'
                    }`}
                  />
                  <span>{label}</span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Split Quick Fill */}
        {stage === 'input' && (
          <div className="flex items-center justify-between rounded-2xl bg-white border border-black/6 px-3 py-2.5">
            <div className="min-w-0">
              <div className="text-[11.5px] font-medium text-[#1A1A18] truncate">
                Dinner at Bombay Canteen
              </div>
              <div className="text-[10px] text-[#7D786E]">Split 4 ways</div>
            </div>
            <button
              type="button"
              onClick={() => setAmountStr('1240')}
              className="rounded-lg bg-[#FFF2E8] px-2.5 py-1 text-right hover:bg-[#FFE3D0] transition-colors shrink-0"
            >
              <div className="text-[9px] text-[#B84A24]">Your share</div>
              <div className="text-[11.5px] font-semibold text-[#B84A24] tabular-nums">₹1,240</div>
            </button>
          </div>
        )}
      </div>

      {/* Main Content */}
      {stage === 'input' && (
        <>
          <div className="my-3 text-center">
            <div className="text-[36px] font-semibold text-[#1A1A18] tracking-tight tabular-nums">
              ₹{Number(amountStr || '0').toLocaleString('en-IN')}
            </div>
            <div className="text-[11px] text-[#7D786E] tabular-nums">Balance ₹{formattedBalance}</div>
          </div>

          {/* Numeric Keypad */}
          <div className="grid grid-cols-3 gap-1.5 text-[18px] font-medium text-[#1A1A18] mb-3">
            {['1', '2', '3', '4', '5', '6', '7', '8', '9'].map((digit) => (
              <button
                key={digit}
                type="button"
                onClick={() => tapDigit(digit)}
                className="h-10 rounded-xl hover:bg-black/5 active:bg-black/10 transition-colors tabular-nums"
              >
                {digit}
              </button>
            ))}
            <button
              type="button"
              onClick={() => setAmountStr('0')}
              className="h-10 rounded-xl text-[13px] text-[#7D786E] hover:bg-black/5"
            >
              Clear
            </button>
            <button
              type="button"
              onClick={() => tapDigit('0')}
              className="h-10 rounded-xl hover:bg-black/5 active:bg-black/10 tabular-nums"
            >
              0
            </button>
            <button
              type="button"
              onClick={() => setAmountStr((p) => (p.length > 1 ? p.slice(0, -1) : '0'))}
              className="h-10 rounded-xl flex items-center justify-center text-[#5D5A52] hover:bg-black/5"
              aria-label="Delete digit"
            >
              <Delete className="h-4 w-4" />
            </button>
          </div>

          {/* Press & Hold CTA */}
          <button
            type="button"
            disabled={!canPay}
            onMouseDown={() => canPay && setIsHolding(true)}
            onMouseUp={stopHolding}
            onMouseLeave={stopHolding}
            onTouchStart={() => canPay && setIsHolding(true)}
            onTouchEnd={stopHolding}
            className={`relative h-12 w-full rounded-full flex items-center justify-center gap-2.5 text-[13px] font-semibold transition-colors select-none ${
              canPay
                ? 'bg-[#1A1A18] text-white cursor-pointer'
                : 'bg-[#E5E1D8] text-[#9B968B] cursor-not-allowed'
            }`}
          >
            {canPay && (
              <svg viewBox="0 0 24 24" className="h-5 w-5 -rotate-90">
                <circle cx="12" cy="12" r="9" fill="none" stroke="rgba(255,255,255,0.25)" strokeWidth="2.4" />
                <circle
                  cx="12"
                  cy="12"
                  r="9"
                  fill="none"
                  stroke="#E05A2B"
                  strokeWidth="2.4"
                  strokeDasharray={56.5}
                  strokeDashoffset={56.5 - (holdProgress / 100) * 56.5}
                />
              </svg>
            )}
            <span>
              {!canPay
                ? 'Enter an amount'
                : isHolding
                  ? 'Keep holding…'
                  : `Hold to pay ₹${amountVal.toLocaleString('en-IN')}`}
            </span>
          </button>
        </>
      )}

      {stage === 'sending' && (
        <div className="my-auto py-8 space-y-4">
          <div className="text-center">
            <div className="text-[28px] font-semibold text-[#1A1A18] tabular-nums">
              ₹{amountVal.toLocaleString('en-IN')}
            </div>
            <div className="text-[11.5px] text-[#7D786E]">to Rohan Mehta · HDFC Bank</div>
          </div>
          <div className="rounded-2xl bg-white border border-black/8 p-3.5 space-y-2.5 text-[12px]">
            {[
              'Checking with your bank',
              "Sending to Rohan's bank",
              "Rohan's bank confirms",
            ].map((stepText, idx) => (
              <div key={stepText} className="flex items-center gap-2.5">
                {bankStep > idx ? (
                  <span className="h-4 w-4 rounded-full bg-[#1D7F53] text-white flex items-center justify-center">
                    <Check className="h-2.5 w-2.5" />
                  </span>
                ) : bankStep === idx ? (
                  <span className="h-4 w-4 rounded-full border-2 border-[#D9381E] border-t-transparent animate-spin" />
                ) : (
                  <span className="h-4 w-4 rounded-full border border-[#D4CFC4]" />
                )}
                <span className={bankStep >= idx ? 'text-[#1A1A18] font-medium' : 'text-[#8C877C]'}>
                  {stepText}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}

      {stage === 'sent' && (
        <div className="my-auto space-y-4 pt-2">
          <div className="text-center space-y-1.5">
            <div className="mx-auto h-12 w-12 rounded-full bg-[#E3F5EB] text-[#1D7F53] flex items-center justify-center">
              <Check className="h-6 w-6" />
            </div>
            <div className="text-[26px] font-semibold text-[#1A1A18] tabular-nums">
              ₹{amountVal.toLocaleString('en-IN')} sent
            </div>
            <div className="text-[11.5px] text-[#7D786E]">
              to Rohan Mehta. Rohan will see it now.
            </div>
          </div>

          <div className="rounded-2xl bg-white border border-black/8 p-3.5 space-y-2 text-[11px]">
            <div className="flex justify-between">
              <span className="text-[#8C877C]">Reference</span>
              <span className="font-mono text-[#1A1A18]">4271 9083 7730</span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#8C877C]">From</span>
              <span className="text-[#1A1A18]">HDFC, ending 4821</span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#8C877C]">Balance now</span>
              <span className="font-semibold text-[#1A1A18] tabular-nums">₹{formattedBalance}</span>
            </div>
          </div>

          <button
            type="button"
            onClick={() => {
              setAmountStr('0');
              setStage('input');
            }}
            className="h-11 w-full rounded-full bg-[#1A1A18] text-white text-[13px] font-semibold hover:bg-[#33332E]"
          >
            Done
          </button>
        </div>
      )}
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 5. Pull-to-Refresh Reader                                                  */
/* -------------------------------------------------------------------------- */

const INITIAL_ARTICLES = [
  { id: 1, tag: 'M', color: '#E8E3B5', title: 'The quiet redesign of the Mumbai local ticket', meta: 'Mint Lounge · 7 min', read: false },
  { id: 2, tag: 'K', color: '#F3D2CE', title: 'Why every new cafe in Pune looks the same', meta: 'The Ken · 8 min', read: false },
  { id: 3, tag: 'M', color: '#DDE1DF', title: 'What UPI error screens get right about blame', meta: 'Medianama · 6 min', read: false },
  { id: 4, tag: 'T', color: '#CBE1DA', title: 'A field guide to Goa in the monsoon', meta: 'Traveller · 5 min', read: false },
  { id: 5, tag: 'Ty', color: '#ECE8DF', title: 'Setting Devanagari for small screens', meta: 'Typotheque · 11 min', read: true },
];

const FRESH_ARTICLES = [
  { id: 10, tag: 'M', color: '#F3D2CE', title: 'Inside the kitchen at Bombay Canteen', meta: 'Mint Lounge · 4 min', read: false },
  { id: 11, tag: 'K', color: '#DDE8F2', title: 'Designing for a city that floods every July', meta: 'The Ken · 12 min', read: false },
];

export function PullRefreshPrototype() {
  const [articles, setArticles] = useState(INITIAL_ARTICLES);
  const [pullAmt, setPullAmt] = useState(0);
  const [refreshing, setRefreshing] = useState(false);
  const [refreshed, setRefreshed] = useState(false);

  const triggerRefresh = () => {
    if (refreshing) return;
    setPullAmt(72);
    setRefreshing(true);
    window.setTimeout(() => {
      if (!refreshed) {
        setArticles((prev) => [...FRESH_ARTICLES, ...prev]);
        setRefreshed(true);
      }
      setRefreshing(false);
      setPullAmt(0);
    }, 950);
  };

  const unreadCount = articles.filter((a) => !a.read).length;

  return (
    <div className="w-full max-w-[332px] sm:max-w-[356px] rounded-[28px] sm:rounded-[34px] bg-[#FBF9F4] border border-black/10 shadow-[0_24px_60px_rgba(26,26,24,0.14)] p-4 sm:p-5 flex flex-col min-h-[480px] sm:min-h-[510px]">
      <div className="text-[10.5px] text-[#8C877C]">Tuesday, 29 September</div>
      <div className="mt-1 flex items-center justify-between">
        <h3 className="font-serif text-[26px] font-semibold text-[#1A1A18] leading-none">
          Reading list
        </h3>
        <button
          type="button"
          onClick={triggerRefresh}
          className="h-8 w-8 rounded-full border border-black/8 bg-white flex items-center justify-center text-[#5D5A52] hover:text-[#1A1A18]"
          aria-label="Pull to refresh"
        >
          <RefreshCw className={`h-3.5 w-3.5 ${refreshing ? 'animate-spin text-[#D9381E]' : ''}`} />
        </button>
      </div>
      <div className="mt-1 text-[11px] text-[#7D786E] tabular-nums">
        {unreadCount} unread · {refreshed ? '2 new · Updated just now' : 'Updated 9:12 am'}
      </div>

      {/* Interactive Pull Tension Strip */}
      <div
        className="mt-3 rounded-2xl bg-[#EAE5DA] overflow-hidden transition-all duration-300 flex flex-col items-center justify-center text-center"
        style={{ height: refreshing ? '76px' : pullAmt > 0 ? `${Math.max(36, pullAmt)}px` : '44px' }}
      >
        {refreshing ? (
          <div className="flex flex-col items-center gap-1.5">
            <span className="h-6 w-6 rounded-full bg-[#D9381E] text-white flex items-center justify-center animate-spin">
              <RefreshCw className="h-3.5 w-3.5" />
            </span>
            <span className="text-[10.5px] font-medium text-[#5D5A52]">Checking dispatches…</span>
          </div>
        ) : (
          <div className="w-full px-3 flex items-center justify-between gap-2">
            <input
              type="range"
              min={0}
              max={100}
              value={pullAmt}
              onChange={(e) => {
                const v = Number(e.target.value);
                setPullAmt(v);
                if (v >= 85) triggerRefresh();
              }}
              onMouseUp={() => {
                if (pullAmt < 85) setPullAmt(0);
              }}
              className="w-24 accent-[#D9381E] cursor-grab"
              aria-label="Drag right to simulate pull-to-refresh"
            />
            <button
              type="button"
              onClick={triggerRefresh}
              className="text-[10.5px] font-medium text-[#4D4940] hover:text-[#D9381E] whitespace-nowrap"
            >
              {pullAmt >= 50 ? 'Release to refresh →' : 'Pull or tap to refresh'}
            </button>
          </div>
        )}
      </div>

      {/* Editorial Dispatch List */}
      <div className="mt-3 space-y-2.5 flex-1 overflow-y-auto pr-0.5 max-h-[340px]">
        {articles.map((art) => (
          <button
            key={art.id}
            type="button"
            onClick={() =>
              setArticles((prev) =>
                prev.map((p) => (p.id === art.id ? { ...p, read: !p.read } : p))
              )
            }
            className={`w-full text-left flex items-center gap-3 rounded-2xl p-2.5 border transition-colors ${
              art.read ? 'bg-[#F5F2EA] border-black/4 opacity-65' : 'bg-white border-black/6 shadow-2xs hover:border-[#2F5BFF]/30'
            }`}
          >
            <div
              className="h-10 w-10 rounded-xl flex items-center justify-center font-serif text-[14px] font-semibold text-[#1A1A18] shrink-0"
              style={{ backgroundColor: art.color }}
            >
              {art.tag}
            </div>
            <div className="min-w-0">
              <div className="text-[12.5px] font-medium text-[#1A1A18] leading-snug">
                {art.title}
              </div>
              <div className="text-[10px] text-[#7D786E] mt-0.5">{art.meta}</div>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 6. AI Stay Date Picker (Casa Susegad)                                      */
/* -------------------------------------------------------------------------- */

const BOOKED_DAYS = new Set([2, 3, 14, 15, 21, 22]);

export function StayPickerPrototype() {
  const [checkIn, setCheckIn] = useState<number | null>(16);
  const [checkOut, setCheckOut] = useState<number | null>(18);
  const [guests, setGuests] = useState(2);
  const [bookingState, setBookingState] = useState<'pick' | 'reserving' | 'confirmed'>('pick');

  const selectDay = (day: number) => {
    if (BOOKED_DAYS.has(day)) return;
    if (!checkIn || (checkIn && checkOut)) {
      setCheckIn(day);
      setCheckOut(null);
      return;
    }
    if (day > checkIn) {
      // Ensure no booked day in range
      for (let d = checkIn; d <= day; d += 1) {
        if (BOOKED_DAYS.has(d)) {
          setCheckIn(day);
          setCheckOut(null);
          return;
        }
      }
      setCheckOut(day);
    } else {
      setCheckIn(day);
      setCheckOut(null);
    }
  };

  const nights = checkIn && checkOut ? checkOut - checkIn : 0;
  const nightlyRate = checkIn === 15 ? 7800 : 8700;
  const subtotal = nights * nightlyRate;
  const extraGuestFee = Math.max(0, guests - 2) * 900 * Math.max(1, nights);
  const cleaningFee = nights > 0 ? 1500 : 0;
  const taxes = nights > 0 ? Math.round((subtotal + extraGuestFee + cleaningFee) * 0.12) : 0;
  const total = subtotal + extraGuestFee + cleaningFee + taxes;

  const handleReserve = () => {
    if (!nights) return;
    setBookingState('reserving');
    window.setTimeout(() => setBookingState('confirmed'), 800);
  };

  return (
    <div className="w-full max-w-[338px] sm:max-w-[366px] rounded-[28px] sm:rounded-[34px] bg-[#FBF9F4] border border-black/10 shadow-[0_24px_60px_rgba(26,26,24,0.14)] overflow-hidden flex flex-col min-h-[480px] sm:min-h-[510px]">
      {/* Heritage Villa Hero */}
      <div className="relative h-28 bg-gradient-to-br from-[#2B3D32] via-[#405646] to-[#74654A] p-4 flex flex-col justify-end text-white">
        <div className="flex items-end justify-between">
          <div>
            <h3 className="font-serif text-[20px] font-semibold leading-tight">Casa Susegad</h3>
            <p className="text-[11px] text-white/80 flex items-center gap-1">
              <MapPin className="h-3 w-3" />
              Assagao, North Goa · <Star className="h-2.5 w-2.5 fill-amber-300 text-amber-300" /> 4.92
            </p>
          </div>
          {bookingState === 'confirmed' && (
            <span className="h-9 w-9 rounded-full bg-[#1D7F53] text-white flex items-center justify-center shadow-md">
              <Check className="h-5 w-5" />
            </span>
          )}
        </div>
      </div>

      {bookingState === 'confirmed' ? (
        <div className="p-5 flex-1 flex flex-col justify-between">
          <div className="space-y-4">
            <div>
              <div className="text-[10.5px] font-mono uppercase tracking-wider text-[#1D7F53]">
                Reservation confirmed · Goa
              </div>
              <h4 className="font-serif text-[24px] text-[#1A1A18] mt-0.5">
                You&rsquo;re going to Assagao.
              </h4>
            </div>
            <div className="rounded-2xl bg-white border border-black/8 p-4 space-y-2.5 text-[12px]">
              <div className="flex justify-between">
                <span className="text-[#7D786E]">Dates</span>
                <span className="font-medium text-[#1A1A18] tabular-nums">
                  {checkIn} Oct – {checkOut} Oct ({nights} nights)
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#7D786E]">Guests</span>
                <span className="font-medium text-[#1A1A18] tabular-nums">{guests} guests</span>
              </div>
              <div className="flex justify-between pt-2 border-t border-black/6">
                <span className="text-[#7D786E]">Total paid</span>
                <span className="font-semibold text-[#1A1A18] tabular-nums">
                  ₹{total.toLocaleString('en-IN')}
                </span>
              </div>
            </div>
          </div>
          <button
            type="button"
            onClick={() => setBookingState('pick')}
            className="h-11 w-full rounded-full border border-black/15 bg-white text-[12.5px] font-semibold text-[#1A1A18] hover:bg-[#F3EFE6]"
          >
            Change dates
          </button>
        </div>
      ) : (
        <div className="p-4 flex-1 flex flex-col justify-between space-y-3">
          <div className="flex items-center justify-between text-[11px]">
            <span className="font-semibold text-[#1A1A18] flex items-center gap-1.5">
              <Calendar className="h-3.5 w-3.5 text-[#E05A2B]" />
              October 2026
            </span>
            <button
              type="button"
              onClick={() => {
                setCheckIn(null);
                setCheckOut(null);
              }}
              className="text-[#7D786E] hover:text-[#1A1A18] underline"
            >
              Clear dates
            </button>
          </div>

          {/* Calendar Grid */}
          <div className="grid grid-cols-7 gap-1 text-center text-[11px] tabular-nums">
            {['M', 'T', 'W', 'T', 'F', 'S', 'S'].map((d, i) => (
              <div key={i} className="text-[9.5px] text-[#8C877C] pb-1">
                {d}
              </div>
            ))}
            {[null, null, null, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25].map(
              (day, idx) => {
                if (!day) return <div key={`empty-${idx}`} />;
                const isBooked = BOOKED_DAYS.has(day);
                const isEdge = day === checkIn || day === checkOut;
                const isBetween = checkIn && checkOut && day > checkIn && day < checkOut;
                return (
                  <button
                    key={day}
                    type="button"
                    disabled={isBooked}
                    onClick={() => selectDay(day)}
                    className={`h-8 rounded-lg flex flex-col items-center justify-center leading-none transition-colors ${
                      isBooked
                        ? 'text-[#B9B4AA] line-through bg-[#F1EDE4] cursor-not-allowed'
                        : isEdge
                          ? 'bg-[#D94E28] text-white font-semibold'
                          : isBetween
                            ? 'bg-[#FCE3DA] text-[#A23516] font-medium'
                            : 'bg-white text-[#1A1A18] hover:border-[#D94E28] border border-black/5'
                    }`}
                  >
                    <span>{day}</span>
                  </button>
                );
              }
            )}
          </div>

          {/* AI Shift Tip */}
          {checkIn === 16 && checkOut === 18 && (
            <div className="flex items-center justify-between gap-2 rounded-xl bg-white border border-black/8 px-3 py-2 text-[11px]">
              <span className="text-[#4D4940]">Shift 1 day earlier (15–17) &amp; save ₹1,800</span>
              <button
                type="button"
                onClick={() => {
                  setCheckIn(15);
                  setCheckOut(17);
                }}
                className="rounded-lg bg-[#1A1A18] px-2.5 py-1 text-[10.5px] font-semibold text-white shrink-0"
              >
                Shift
              </button>
            </div>
          )}

          {/* Guests & Reserve Footer */}
          <div className="pt-2 border-t border-black/6 space-y-2.5">
            <div className="flex items-center justify-between text-[11.5px]">
              <span className="text-[#4D4940] tabular-nums">
                {nights > 0 ? `${checkIn}–${checkOut} Oct (${nights} nights)` : 'Pick check-in & out'}
              </span>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setGuests((g) => Math.max(1, g - 1))}
                  className="h-6 w-6 rounded-full border border-black/15 flex items-center justify-center"
                >
                  <Minus className="h-3 w-3" />
                </button>
                <span className="tabular-nums font-medium">{guests} guests</span>
                <button
                  type="button"
                  onClick={() => setGuests((g) => Math.min(5, g + 1))}
                  className="h-6 w-6 rounded-full border border-black/15 flex items-center justify-center"
                >
                  <Plus className="h-3 w-3" />
                </button>
              </div>
            </div>

            <div className="flex items-center justify-between gap-3">
              <div>
                <div className="text-[19px] font-semibold text-[#1A1A18] tabular-nums">
                  ₹{total.toLocaleString('en-IN')}
                </div>
                <div className="text-[9.5px] text-[#7D786E]">includes taxes &amp; cleaning</div>
              </div>
              <button
                type="button"
                disabled={!nights || bookingState === 'reserving'}
                onClick={handleReserve}
                className={`h-10 rounded-full px-6 text-[12.5px] font-semibold transition-colors ${
                  nights
                    ? 'bg-[#D94E28] text-white hover:bg-[#BF401E]'
                    : 'bg-[#E5E1D8] text-[#9B968B] cursor-not-allowed'
                }`}
              >
                {bookingState === 'reserving' ? 'Reserving…' : 'Reserve'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 7. EV Route Planner (Mumbai -> Goa)                                        */
/* -------------------------------------------------------------------------- */

type RouteMode = 'fastest' | 'fewer' | 'fuller';

const ROUTE_MODES: Record<
  RouteMode,
  { duration: string; stops: string; arrivalPct: number; arrivalTime: string; station1: string; station2: string }
> = {
  fastest: {
    duration: '10h 05m',
    stops: '2 stops · 26 min charging',
    arrivalPct: 23,
    arrivalTime: '18:35',
    station1: 'Tata Power EZ Charge, Satara (150 kW)',
    station2: 'Statiq, Belagavi (120 kW)',
  },
  fewer: {
    duration: '10h 22m',
    stops: '1 stop · 34 min charging',
    arrivalPct: 16,
    arrivalTime: '18:52',
    station1: 'Zeon Fast Hub, Kolhapur (180 kW)',
    station2: 'Direct to Goa arrival',
  },
  fuller: {
    duration: '10h 38m',
    stops: '2 stops · 42 min charging',
    arrivalPct: 36,
    arrivalTime: '19:08',
    station1: 'Shell Recharge, Pune (150 kW)',
    station2: 'Statiq, Belagavi (120 kW)',
  },
};

export function EvRoutePrototype() {
  const [mode, setMode] = useState<RouteMode>('fastest');
  const [navActive, setNavActive] = useState(false);
  const [rerouted, setRerouted] = useState(false);
  const [sataraAlert, setSataraAlert] = useState(false);

  const info = ROUTE_MODES[mode];

  useEffect(() => {
    if (!navActive || rerouted) return;
    const t = window.setTimeout(() => setSataraAlert(true), 1800);
    return () => window.clearTimeout(t);
  }, [navActive, rerouted]);

  return (
    <div className="w-full max-w-[338px] sm:max-w-[376px] rounded-[28px] sm:rounded-[34px] bg-[#FBF9F4] border border-black/10 shadow-[0_24px_60px_rgba(26,26,24,0.14)] overflow-hidden flex flex-col min-h-[480px] sm:min-h-[510px]">
      {/* Map Area */}
      <div className="relative h-[220px] bg-[#EDE9DF] p-4 flex flex-col justify-between overflow-hidden">
        <div className="relative z-10 flex items-start justify-between">
          <div>
            <h3 className="font-serif text-[20px] font-semibold text-[#1A1A18] leading-tight">
              Mumbai to Goa
            </h3>
            <p className="text-[10.5px] text-[#6B675E] tabular-nums">
              580 km · Leave 08:30 · 82% charged
            </p>
          </div>
          <span className="rounded-full bg-white/90 px-2.5 py-0.5 text-[10px] font-medium text-[#1D7F53] shadow-2xs">
            Live chargers
          </span>
        </div>

        {/* SVG Map Route */}
        <svg viewBox="0 0 320 150" className="w-full h-[135px] overflow-visible">
          <path
            d="M 45 20 C 90 36, 132 52, 162 72 C 185 90, 212 110, 232 132"
            fill="none"
            stroke="#D9381E"
            strokeWidth="3.5"
            strokeLinecap="round"
          />
          <circle cx="45" cy="20" r="4.5" fill="#1A1A18" />
          <text x="54" y="23" fontSize="10" fill="#1A1A18" fontWeight="600">Mumbai</text>
          <circle cx="110" cy="44" r="3.5" fill="#1A1A18" />
          <text x="118" y="42" fontSize="9.5" fill="#5D5A52">Pune</text>
          <circle cx="152" cy="68" r="7" fill={rerouted ? '#1D7F53' : '#D9381E'} />
          <text x="148" y="71.5" fontSize="9" fill="#FFFFFF" fontWeight="700">1</text>
          <text x="164" y="71" fontSize="9.5" fill="#1A1A18" fontWeight="600">
            {rerouted ? 'Umbraj' : 'Satara'}
          </text>
          <circle cx="204" cy="106" r="7" fill="#D9381E" />
          <text x="200.5" y="109.5" fontSize="9" fill="#FFFFFF" fontWeight="700">2</text>
          <text x="216" y="109" fontSize="9.5" fill="#5D5A52">Belagavi</text>
          <circle cx="232" cy="132" r="5" fill="#1D7F53" />
          <text x="242" y="135" fontSize="10" fill="#1A1A18" fontWeight="600">Goa</text>
        </svg>

        {navActive && (
          <div className="relative z-10 rounded-xl bg-[#1A1A18] text-white px-3 py-2 flex items-center justify-between text-[11px]">
            <div className="flex items-center gap-2">
              <Navigation className="h-3.5 w-3.5 text-amber-300" />
              <span>1.2 km · Keep right onto Mumbai–Pune Expy</span>
            </div>
            <button
              type="button"
              onClick={() => {
                setNavActive(false);
                setSataraAlert(false);
              }}
              className="rounded-md bg-white/15 px-2 py-0.5 text-[10px]"
            >
              End
            </button>
          </div>
        )}
      </div>

      {/* Mode Switch & Stops */}
      <div className="p-4 flex-1 flex flex-col justify-between space-y-3">
        <div className="grid grid-cols-3 rounded-xl bg-[#ECE8DF] p-1 gap-1">
          {(
            [
              { id: 'fastest', label: 'Fastest' },
              { id: 'fewer', label: 'Fewer stops' },
              { id: 'fuller', label: 'Arrive fuller' },
            ] as Array<{ id: RouteMode; label: string }>
          ).map((m) => (
            <button
              key={m.id}
              type="button"
              onClick={() => setMode(m.id)}
              className={`rounded-lg py-1.5 text-[11px] font-medium transition-colors ${
                mode === m.id ? 'bg-[#1A1A18] text-white' : 'text-[#5D5A52] hover:text-[#1A1A18]'
              }`}
            >
              {m.label}
            </button>
          ))}
        </div>

        <div className="flex items-end justify-between">
          <div>
            <div className="text-[22px] font-semibold text-[#1A1A18] tabular-nums">{info.duration}</div>
            <div className="text-[11px] text-[#7D786E]">{info.stops}</div>
          </div>
          <div className="text-right">
            <div className="text-[20px] font-semibold text-[#1D7F53] tabular-nums flex items-center justify-end gap-1">
              <BatteryCharging className="h-4 w-4" />
              {rerouted ? info.arrivalPct : info.arrivalPct}%
            </div>
            <div className="text-[10.5px] text-[#7D786E] tabular-nums">on arrival, {info.arrivalTime}</div>
          </div>
        </div>

        {/* Live Reroute Alert */}
        {sataraAlert && !rerouted ? (
          <div className="rounded-2xl border border-[#F5C2B4] bg-[#FFF5F2] p-3 space-y-2">
            <div className="flex items-start gap-2 text-[11.5px] text-[#9B2C16]">
              <AlertTriangle className="h-4 w-4 shrink-0 mt-0.5" />
              <div>
                <div className="font-semibold">Satara charger just filled up</div>
                <div className="text-[10.5px] text-[#7A3B2E]">
                  3 vehicles waiting · ChargeZone in Umbraj has 2/4 open stalls
                </div>
              </div>
            </div>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => {
                  setRerouted(true);
                  setSataraAlert(false);
                }}
                className="flex-1 rounded-full bg-[#1A1A18] py-1.5 text-[11px] font-semibold text-white"
              >
                Switch to Umbraj (+3 min)
              </button>
              <button
                type="button"
                onClick={() => setSataraAlert(false)}
                className="rounded-full bg-white border border-black/10 px-3 py-1.5 text-[11px] text-[#5D5A52]"
              >
                Dismiss
              </button>
            </div>
          </div>
        ) : (
          <div className="space-y-2 text-[11.5px]">
            <div className="rounded-xl bg-white border border-black/6 px-3 py-2 flex items-center justify-between">
              <span className="font-medium text-[#1A1A18] truncate">
                1. {rerouted ? 'ChargeZone, Umbraj (120 kW · 2 open)' : info.station1}
              </span>
              <span className="text-[10px] text-[#1D7F53] shrink-0 ml-2">24m</span>
            </div>
            <div className="rounded-xl bg-white border border-black/6 px-3 py-2 flex items-center justify-between">
              <span className="font-medium text-[#1A1A18] truncate">2. {info.station2}</span>
              <span className="text-[10px] text-[#7D786E] shrink-0 ml-2">14m</span>
            </div>
          </div>
        )}

        <button
          type="button"
          onClick={() => {
            setNavActive(true);
            setSataraAlert(false);
          }}
          className="h-11 w-full rounded-full bg-[#D9381E] text-white text-[12.5px] font-semibold hover:bg-[#B82D16] flex items-center justify-center gap-2"
        >
          <span>{navActive ? 'Driving · Live Reroute Active' : 'Start live trip simulation'}</span>
          <ArrowRight className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 8. Multiplayer Critique Canvas                                             */
/* -------------------------------------------------------------------------- */

export function MultiplayerPrototype() {
  const [screenMode, setScreenMode] = useState<'pass' | 'topup'>('pass');
  const [stickyText, setStickyText] = useState('Can the first screen ask one question, not four?');
  const [comments, setComments] = useState<Array<{ id: number; author: string; text: string }>>([
    { id: 1, author: 'Maya', text: 'CTA feels lighter now!' },
  ]);
  const [draftMsg, setDraftMsg] = useState('');
  const [activePeer, setActivePeer] = useState('Maya');

  const postComment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!draftMsg.trim()) return;
    setComments((prev) => [...prev.slice(-2), { id: Date.now(), author: 'You', text: draftMsg.trim() }]);
    setDraftMsg('');
  };

  return (
    <div className="w-full max-w-[760px] rounded-[24px] bg-[#FBF9F4] border border-black/10 shadow-[0_24px_60px_rgba(26,26,24,0.12)] p-5 sm:p-6">
      {/* Canvas Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-black/6">
        <div className="flex items-center gap-2">
          <Users className="h-4 w-4 text-[#2F5BFF]" />
          <span className="text-[13px] font-semibold text-[#1A1A18]">Pune Transit · Onboarding, round 3</span>
        </div>

        {/* Live Peer Avatars */}
        <div className="flex items-center gap-1.5">
          {[
            { name: 'Maya', color: '#E05A2B' },
            { name: 'Anirudh', color: '#1A1A18' },
            { name: 'Dev', color: '#1D7F53' },
            { name: 'Riya', color: '#2F5BFF' },
          ].map((peer) => (
            <button
              key={peer.name}
              type="button"
              onClick={() => setActivePeer(peer.name)}
              className={`rounded-full px-2.5 py-1 text-[10.5px] font-semibold text-white transition-transform ${
                activePeer === peer.name ? 'scale-105 ring-2 ring-[#2F5BFF]/40' : 'opacity-80 hover:opacity-100'
              }`}
              style={{ backgroundColor: peer.color }}
            >
              {peer.name}
            </button>
          ))}
        </div>
      </div>

      {/* Critique Canvas Stage */}
      <div className="mt-5 grid grid-cols-1 md:grid-cols-12 gap-5 items-center">
        {/* Left: Sticky + Heading + CTA */}
        <div className="md:col-span-6 space-y-4">
          <div>
            <h3 className="font-serif text-[26px] font-semibold text-[#1A1A18] leading-tight">
              Onboarding, round 3
            </h3>
            <p className="text-[12.5px] text-[#6B675E] mt-1">
              Three screens, one decision. Edit the critique note live below:
            </p>
          </div>

          <div className="rounded-xl bg-[#FDF298] border border-[#E5D55B] p-4 shadow-sm -rotate-1">
            <textarea
              value={stickyText}
              onChange={(e) => setStickyText(e.target.value)}
              rows={2}
              className="w-full bg-transparent text-[13px] font-medium text-[#2A2611] focus:outline-none resize-none"
              aria-label="Critique sticky note"
            />
            <div className="mt-2 flex items-center justify-between text-[10px] text-[#6E6728]">
              <span>{activePeer} · 2 replies</span>
              <span>Editable sticky</span>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => setScreenMode((s) => (s === 'pass' ? 'topup' : 'pass'))}
              className="inline-flex items-center gap-2 rounded-full bg-[#1A1A18] px-5 py-2.5 text-[12.5px] font-semibold text-white hover:bg-[#33332E]"
            >
              <span>{screenMode === 'pass' ? 'Preview Top-up' : 'Back to Pass'}</span>
              <ArrowLeftRight className="h-3.5 w-3.5" />
            </button>
            <span className="rounded-full bg-[#E3F5EB] px-2.5 py-1 text-[10.5px] font-medium text-[#1D7F53]">
              Synced live
            </span>
          </div>
        </div>

        {/* Right: Mobile Frame + Live Comment Box */}
        <div className="md:col-span-6 flex flex-col items-center gap-3">
          <div className="w-[260px] rounded-[24px] bg-white border border-black/10 p-4 shadow-md space-y-3">
            {screenMode === 'pass' ? (
              <>
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-[13px] font-semibold text-[#1A1A18]">Namaste, Riya</div>
                    <div className="text-[10px] text-[#7D786E]">Your Pune pass</div>
                  </div>
                  <span className="rounded-full bg-[#E3F5EB] px-2 py-0.5 text-[9.5px] font-semibold text-[#1D7F53]">
                    ACTIVE
                  </span>
                </div>
                <div className="rounded-xl bg-[#F4F2EC] p-3">
                  <div className="text-[22px] font-semibold text-[#1A1A18] tabular-nums">₹1,240</div>
                  <div className="mt-1.5 h-1.5 rounded-full bg-[#DFDAD0] overflow-hidden">
                    <div className="h-full w-3/4 bg-[#1D7F53] rounded-full" />
                  </div>
                </div>
                <div className="space-y-1.5 text-[11px]">
                  <div className="flex justify-between">
                    <span className="text-[#5D5A52]">Metro Line 3</span>
                    <span className="font-medium tabular-nums">₹30</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#5D5A52]">Bus 108</span>
                    <span className="font-medium tabular-nums">₹15</span>
                  </div>
                </div>
              </>
            ) : (
              <div className="py-4 text-center space-y-2.5">
                <div className="text-[12px] font-semibold text-[#1A1A18]">Quick Top-up Pass</div>
                <div className="text-[26px] font-semibold text-[#2F5BFF] tabular-nums">+₹500</div>
                <div className="text-[11px] text-[#7D786E]">Instant NCMC tap sync</div>
              </div>
            )}

            <button
              type="button"
              onClick={() => setScreenMode((s) => (s === 'pass' ? 'topup' : 'pass'))}
              className="w-full rounded-full bg-[#1A1A18] py-2 text-[11.5px] font-semibold text-white"
            >
              {screenMode === 'pass' ? 'Top-up' : 'Apply Top-up'}
            </button>
          </div>

          {/* Live Critique Comment Bar */}
          <form onSubmit={postComment} className="w-full max-w-[290px] space-y-1.5">
            <div className="flex flex-wrap gap-1">
              {comments.map((c) => (
                <span
                  key={c.id}
                  className="inline-flex items-center gap-1 rounded-full bg-[#ECE8DF] px-2.5 py-0.5 text-[10px] text-[#1A1A18]"
                >
                  <strong className="text-[#2F5BFF]">{c.author}:</strong>
                  <span>{c.text}</span>
                </span>
              ))}
            </div>
            <div className="flex items-center gap-1.5 rounded-full border border-black/12 bg-white px-3 py-1">
              <input
                type="text"
                value={draftMsg}
                onChange={(e) => setDraftMsg(e.target.value)}
                placeholder="Drop a live critique reply…"
                className="flex-1 bg-transparent text-[11px] text-[#1A1A18] focus:outline-none"
              />
              <button type="submit" className="text-[#2F5BFF] hover:opacity-80" aria-label="Post reply">
                <Send className="h-3.5 w-3.5" />
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 9. DesignDay Tools (Live Embedded Resources & Tools Site)                  */
/* -------------------------------------------------------------------------- */

export function DesignDayToolsPrototype() {
  return (
    <div className="w-full max-w-[1040px] rounded-[24px] border border-[#E2DDD0] bg-[#FAF8F4] shadow-[0_24px_60px_rgba(26,26,24,0.14)] overflow-hidden flex flex-col h-[72vh] min-h-[480px]">
      <div className="flex flex-wrap items-center justify-between gap-3 px-4 sm:px-5 py-3 border-b border-[#E6E1D6] bg-[#F4F1EA]">
        <div className="flex items-center gap-2 min-w-0">
          <div className="flex items-center gap-1.5" aria-hidden="true">
            <span className="h-2.5 w-2.5 rounded-full bg-[#DF5B4E]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#E5AD3E]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#245C42]" />
          </div>
          <span className="ml-2 rounded-lg bg-white border border-[#E2DDD0] px-2.5 py-1 font-mono text-[11px] text-[#5D5A52] truncate">
            https://designdaytools.netlify.app/
          </span>
        </div>

        <a
          href="https://designdaytools.netlify.app/"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 rounded-lg bg-[#2F5BFF] px-3 py-1.5 text-[12px] font-semibold text-white hover:bg-[#1F47D9] transition-colors whitespace-nowrap shrink-0"
        >
          <span>Open in new tab</span>
          <ArrowUpRight className="h-3.5 w-3.5" />
        </a>
      </div>

      <iframe
        src="https://designdaytools.netlify.app/"
        title="DesignDay Tools — Resources and Tools"
        className="w-full flex-1 border-0 bg-white"
        loading="lazy"
      />
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 10. Hakuna — Health Companion (Live External App Showcase)                 */
/* -------------------------------------------------------------------------- */

export function HakunaPrototype() {
  return (
    <div className="w-full max-w-[760px] rounded-[24px] border border-[#D7E6DD] bg-[#FAF8F4] shadow-[0_24px_60px_rgba(26,26,24,0.14)] overflow-hidden">
      <div className="flex flex-wrap items-center justify-between gap-3 px-4 sm:px-5 py-3 border-b border-[#E3ECE6] bg-[#EFF6F2]">
        <div className="flex items-center gap-2 min-w-0">
          <div className="flex items-center gap-1.5" aria-hidden="true">
            <span className="h-2.5 w-2.5 rounded-full bg-[#DF5B4E]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#E5AD3E]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#245C42]" />
          </div>
          <span className="ml-2 rounded-lg bg-white border border-[#D7E6DD] px-2.5 py-1 font-mono text-[11px] text-[#4E6357] truncate">
            https://hakuna.ai.studio/
          </span>
        </div>

        <a
          href="https://hakuna.ai.studio/"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 rounded-lg bg-[#116A47] px-3.5 py-1.5 text-[12px] font-semibold text-white hover:bg-[#0D5438] transition-colors whitespace-nowrap shrink-0"
        >
          <span>Open Hakuna</span>
          <ArrowUpRight className="h-3.5 w-3.5" />
        </a>
      </div>

      <div className="p-6 sm:p-8 space-y-6">
        <div className="space-y-2">
          <div className="text-[11px] font-mono uppercase tracking-[0.14em] text-[#116A47]">
            Health AI Companion
          </div>
          <h3 className="font-serif text-[30px] sm:text-[34px] font-semibold tracking-tight text-[#1A1A18] leading-tight">
            Hakuna — Health Companion
          </h3>
          <p className="text-[14px] leading-relaxed text-[#5D5A52] max-w-xl">
            Log daily symptoms without overwhelm, translate confusing lab reports into calm plain language, and walk into your next doctor visit with a clear checklist.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
          <div className="rounded-2xl border border-[#DCEEE4] bg-white p-4">
            <div className="text-[12px] font-semibold text-[#116A47]">Daily Check-In</div>
            <p className="mt-1 text-[12px] leading-relaxed text-[#5D5A52]">
              Quick symptom &amp; energy logging tuned for low-friction routines.
            </p>
          </div>
          <div className="rounded-2xl border border-[#DCE4FF] bg-white p-4">
            <div className="text-[12px] font-semibold text-[#2F5BFF]">Decode Labs</div>
            <p className="mt-1 text-[12px] leading-relaxed text-[#5D5A52]">
              Breaks down biomarker ranges in warm, understandable terms.
            </p>
          </div>
          <div className="rounded-2xl border border-[#F0E1BF] bg-white p-4">
            <div className="text-[12px] font-semibold text-[#8A6216]">Doctor Prep</div>
            <p className="mt-1 text-[12px] leading-relaxed text-[#5D5A52]">
              Turns your notes into focused questions before an appointment.
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-[#E6E1D6]">
          <span className="text-[12px] text-[#7D786E]">
            Runs on hakuna.ai.studio · Opens in a new tab
          </span>
          <a
            href="https://hakuna.ai.studio/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-xl bg-[#1A1A18] px-5 py-2.5 text-[13px] font-semibold text-[#FAF8F4] hover:bg-[#33332E] transition-colors"
          >
            <span>Launch Hakuna</span>
            <ArrowUpRight className="h-4 w-4" />
          </a>
        </div>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 11. Khaata — Household Bill Companion (Live External App Showcase)         */
/* -------------------------------------------------------------------------- */

export function KhaataPrototype() {
  const bills = [
    { name: 'Electricity & Utilities', cycle: 'Monthly', status: 'Paid', tone: 'text-[#116A47] bg-[#EAF5EF]' },
    { name: 'Fiber Internet', cycle: 'Monthly', status: 'Due Soon', tone: 'text-[#9A6700] bg-[#FAF1D9]' },
    { name: 'Household Essentials', cycle: 'Ongoing', status: 'Tracked', tone: 'text-[#2F5BFF] bg-[#E8EEFF]' },
  ];

  return (
    <div className="w-full max-w-[760px] rounded-[24px] border border-[#E6DFD1] bg-[#FAF8F4] shadow-[0_24px_60px_rgba(26,26,24,0.14)] overflow-hidden">
      <div className="flex flex-wrap items-center justify-between gap-3 px-4 sm:px-5 py-3 border-b border-[#E6E1D6] bg-[#F5F0E6]">
        <div className="flex items-center gap-2 min-w-0">
          <div className="flex items-center gap-1.5" aria-hidden="true">
            <span className="h-2.5 w-2.5 rounded-full bg-[#DF5B4E]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#E5AD3E]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#245C42]" />
          </div>
          <span className="ml-2 rounded-lg bg-white border border-[#E2DDD0] px-2.5 py-1 font-mono text-[11px] text-[#5D5A52] truncate">
            https://mothlykhaata.ai.studio/
          </span>
        </div>

        <a
          href="https://mothlykhaata.ai.studio/"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 rounded-lg bg-[#9A6700] px-3.5 py-1.5 text-[12px] font-semibold text-white hover:bg-[#7F5400] transition-colors whitespace-nowrap shrink-0"
        >
          <span>Open Khaata</span>
          <ArrowUpRight className="h-3.5 w-3.5" />
        </a>
      </div>

      <div className="p-6 sm:p-8 space-y-6">
        <div className="space-y-2">
          <div className="text-[11px] font-mono uppercase tracking-[0.14em] text-[#9A6700]">
            Monthly Household Ledger
          </div>
          <h3 className="font-serif text-[30px] sm:text-[34px] font-semibold tracking-tight text-[#1A1A18] leading-tight">
            Khaata — Household Bill Companion
          </h3>
          <p className="text-[14px] leading-relaxed text-[#5D5A52] max-w-xl">
            Keep recurring monthly bills, everyday household expenses, and upcoming due dates organized together in one calm, readable ledger.
          </p>
        </div>

        <div className="rounded-2xl border border-[#E6E1D6] bg-white divide-y divide-[#F0ECE2]">
          {bills.map((bill) => (
            <div key={bill.name} className="flex items-center justify-between px-4 py-3.5">
              <div>
                <div className="text-[13.5px] font-semibold text-[#1A1A18]">{bill.name}</div>
                <div className="text-[11.5px] text-[#7D786E]">{bill.cycle}</div>
              </div>
              <span className={`rounded-lg px-2.5 py-1 font-mono text-[11px] font-medium ${bill.tone}`}>
                {bill.status}
              </span>
            </div>
          ))}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-[#E6E1D6]">
          <span className="text-[12px] text-[#7D786E]">
            Runs on mothlykhaata.ai.studio · Opens in a new tab
          </span>
          <a
            href="https://mothlykhaata.ai.studio/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-xl bg-[#1A1A18] px-5 py-2.5 text-[13px] font-semibold text-[#FAF8F4] hover:bg-[#33332E] transition-colors"
          >
            <span>Launch Khaata</span>
            <ArrowUpRight className="h-4 w-4" />
          </a>
        </div>
      </div>
    </div>
  );
}


