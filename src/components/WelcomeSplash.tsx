import {
  ArrowRight,
  ChevronDown,
  Frame,
  Hash,
  MessageSquare,
  MousePointer2,
  PenTool,
  Play,
  Square,
  Type,
} from 'lucide-react';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';

const SPLASH_SESSION_KEY = 'sakshi_figma_intro_v2_seen';
const FRAME_NAME_TARGET = 'Sakshi Bhardwaj — Portfolio';

interface WelcomeSplashProps {
  replayToken?: number;
  onActiveChange?: (active: boolean) => void;
}

const TOTAL_DURATION = 5100; // ms

// Easing helpers
function easeOutCubic(t: number): number {
  const c = Math.max(0, Math.min(1, t));
  return 1 - Math.pow(1 - c, 3);
}

function easeInOutCubic(t: number): number {
  const c = Math.max(0, Math.min(1, t));
  return c < 0.5 ? 4 * c * c * c : 1 - Math.pow(-2 * c + 2, 3) / 2;
}

function clamp01(t: number): number {
  return Math.max(0, Math.min(1, t));
}

function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

const CHILD_LAYERS = [
  { name: 'Menu bar', revealMs: 2250 },
  { name: 'Greeting header', revealMs: 2450 },
  { name: 'Latest Work', revealMs: 2680 },
  { name: 'Highlights & Lab', revealMs: 2920 },
  { name: 'Dock', revealMs: 3140 },
];

export function WelcomeSplash({ replayToken = 0, onActiveChange }: WelcomeSplashProps) {
  const [visible, setVisible] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return false;
    // Let mobile visitors land directly on the portfolio for instant first load (still replayable anytime)
    if (window.innerWidth < 640) return false;
    try {
      return window.sessionStorage.getItem(SPLASH_SESSION_KEY) !== '1';
    } catch {
      return true;
    }
  });
  const [elapsed, setElapsed] = useState(0);
  const [exiting, setExiting] = useState(false);
  const rafRef = useRef<number>(0);
  const startRef = useRef<number>(0);
  const exitTimerRef = useRef<number>(0);
  const doneRef = useRef(false);
  const prevReplayRef = useRef(replayToken);
  const canvasRef = useRef<HTMLDivElement>(null);
  const playBtnRef = useRef<HTMLButtonElement>(null);
  const [targets, setTargets] = useState({
    frameStartX: 280,
    frameStartY: 110,
    frameEndX: 1140,
    frameEndY: 740,
    playX: 1320,
    playY: 24,
    startX: 900,
    startY: 640,
  });

  const measureTargets = useCallback(() => {
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const canvasRect = canvasRef.current?.getBoundingClientRect();
    const playRect = playBtnRef.current?.getBoundingClientRect();

    const frameStartX = canvasRect ? canvasRect.left + canvasRect.width * 0.06 : vw * 0.2;
    const frameStartY = canvasRect ? canvasRect.top + canvasRect.height * 0.09 : vh * 0.14;
    const frameEndX = canvasRect ? canvasRect.left + canvasRect.width * 0.94 : vw * 0.8;
    const frameEndY = canvasRect ? canvasRect.top + canvasRect.height * 0.89 : vh * 0.84;

    setTargets({
      frameStartX,
      frameStartY,
      frameEndX,
      frameEndY,
      playX: playRect ? playRect.left + playRect.width / 2 : vw - 102,
      playY: playRect ? playRect.top + playRect.height / 2 : 24,
      startX: canvasRect ? canvasRect.left + canvasRect.width * 0.62 : vw * 0.62,
      startY: canvasRect ? canvasRect.top + canvasRect.height * 0.78 : vh * 0.78,
    });
  }, []);

  const finishIntro = useCallback(() => {
    if (doneRef.current) return;
    doneRef.current = true;
    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    setExiting(true);
    try {
      window.sessionStorage.setItem(SPLASH_SESSION_KEY, '1');
    } catch {
      // Ignore private browsing storage restrictions
    }
    exitTimerRef.current = window.setTimeout(() => {
      setVisible(false);
      setExiting(false);
    }, 520);
  }, []);

  // Trigger replay when user selects File -> Replay Intro
  useEffect(() => {
    if (replayToken > prevReplayRef.current) {
      prevReplayRef.current = replayToken;
      if (exitTimerRef.current) window.clearTimeout(exitTimerRef.current);
      doneRef.current = false;
      setExiting(false);
      setElapsed(0);
      setVisible(true);
    }
  }, [replayToken]);

  useEffect(() => {
    onActiveChange?.(visible && !exiting);
  }, [visible, exiting, onActiveChange]);

  useEffect(() => {
    if (!visible) return;

    measureTargets();
    window.addEventListener('resize', measureTargets);

    try {
      window.sessionStorage.setItem(SPLASH_SESSION_KEY, '1');
    } catch {
      // Ignore storage access errors
    }

    startRef.current = performance.now();

    const tick = (now: number) => {
      if (doneRef.current) return;
      const ms = now - startRef.current;
      setElapsed(ms);

      if (ms >= 4450) {
        finishIntro();
        return;
      }

      if (ms < TOTAL_DURATION) {
        rafRef.current = requestAnimationFrame(tick);
      }
    };

    rafRef.current = requestAnimationFrame(tick);

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        finishIntro();
      }
    };
    window.addEventListener('keydown', handleKey);

    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      if (exitTimerRef.current) window.clearTimeout(exitTimerRef.current);
      window.removeEventListener('keydown', handleKey);
      window.removeEventListener('resize', measureTargets);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [visible, replayToken]);

  // Derived timeline animation values
  const frameProgress = useMemo(() => {
    // Frame starts drawing at 720ms and completes around 2120ms
    if (elapsed < 720) return 0;
    return easeInOutCubic((elapsed - 720) / 1400);
  }, [elapsed]);

  const contentProgress = useMemo(() => {
    // Portfolio content fades into the drawn frame between 2200ms and 3150ms
    return easeOutCubic(clamp01((elapsed - 2200) / 780));
  }, [elapsed]);

  const typedFrameName = useMemo(() => {
    if (elapsed < 1850) return 'Frame 1';
    const progress = clamp01((elapsed - 1850) / 680);
    const chars = Math.max(1, Math.round(progress * FRAME_NAME_TARGET.length));
    return FRAME_NAME_TARGET.slice(0, chars);
  }, [elapsed]);

  // Live Figma canvas dimensions readout
  const displayW = Math.round(lerp(0, 1440, frameProgress));
  const displayH = Math.round(lerp(0, 900, frameProgress));

  // Cursor choreography using measured viewport pixel coordinates
  const cursor = useMemo(() => {
    const restX = lerp(targets.frameStartX, targets.frameEndX, 0.62);
    const restY = lerp(targets.frameStartY, targets.frameEndY, 0.56);

    // Stage 0 (0–720ms): glide from canvas lower-right up to top-left corner of frame
    if (elapsed < 720) {
      const t = easeInOutCubic(elapsed / 720);
      return {
        x: lerp(targets.startX, targets.frameStartX, t),
        y: lerp(targets.startY, targets.frameStartY, t),
        isCrosshair: t > 0.78,
        clicking: false,
      };
    }
    // Stage 1 (720–2120ms): drag frame corner from top-left to bottom-right
    if (elapsed < 2120) {
      return {
        x: lerp(targets.frameStartX, targets.frameEndX, frameProgress),
        y: lerp(targets.frameStartY, targets.frameEndY, frameProgress),
        isCrosshair: true,
        clicking: true,
      };
    }
    // Stage 2 (2120–3450ms): pause briefly then drift onto artboard while content renders
    if (elapsed < 3450) {
      const t = easeInOutCubic(clamp01((elapsed - 2120) / 900));
      return {
        x: lerp(targets.frameEndX, restX, t),
        y: lerp(targets.frameEndY, restY, t),
        isCrosshair: false,
        clicking: false,
      };
    }
    // Stage 3 (3450–4450ms): glide straight onto top-right Play (▶) button and click
    const t = easeInOutCubic(clamp01((elapsed - 3450) / 680));
    return {
      x: lerp(restX, targets.playX, t),
      y: lerp(restY, targets.playY, t),
      isCrosshair: false,
      clicking: elapsed >= 4120 && elapsed <= 4340,
    };
  }, [elapsed, frameProgress, targets]);

  if (!visible) return null;

  const frameDrawn = elapsed >= 720;
  const frameActive = frameProgress > 0.02;
  const showLayers = elapsed >= 760;
  const toolActiveFrame = elapsed >= 420 && elapsed < 2280;
  const playPulse = elapsed >= 4120;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Portfolio intro animation"
      className={`fixed inset-0 z-[10000] flex flex-col overflow-hidden bg-[#F2F2F2] text-[#1E1E1E] select-none transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
        exiting ? 'pointer-events-none' : ''
      }`}
      style={{
        opacity: exiting ? 0 : 1,
      }}
    >
      {/* Top Figma Toolbar */}
      <div
        className="relative z-20 flex h-12 shrink-0 items-center justify-between border-b border-[#E5E5E5] bg-white px-3.5 sm:px-4 transition-all duration-[400ms]"
        style={{
          opacity: exiting ? 0 : 1,
          transform: exiting ? 'translate3d(0, -100%, 0)' : 'translate3d(0, 0, 0)',
        }}
      >
        {/* Left breadcrumb */}
        <div className="flex items-center gap-2 text-[12px] min-w-0">
          <div className="flex h-6 w-6 items-center justify-center rounded-md bg-[#1E1E1E] text-white shrink-0">
            <Hash className="h-3.5 w-3.5" />
          </div>
          <span className="font-semibold text-[#1E1E1E] truncate">Portfolio</span>
          <span className="hidden sm:inline text-[#B3B3B3]">/</span>
          <span className="hidden sm:inline text-[#7D7D7D]">Drafts</span>
        </div>

        {/* Center Skip intro button */}
        <button
          type="button"
          onClick={finishIntro}
          className="inline-flex items-center gap-2 rounded-full bg-[#111110] px-4 py-1.5 text-[12px] font-medium text-white shadow-sm hover:bg-[#2A2A27] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0D99FF]"
        >
          <span>Skip intro</span>
          <ArrowRight className="h-3 w-3 opacity-80" />
          <kbd className="hidden sm:inline rounded bg-white/15 px-1.5 py-0.5 font-mono text-[9.5px] text-white/80">
            esc
          </kbd>
        </button>

        {/* Right avatar + Play + Share */}
        <div className="flex items-center gap-2 shrink-0">
          <div
            className="hidden sm:flex h-7 w-7 items-center justify-center rounded-full bg-[#7B61FF] text-[11px] font-bold text-white"
            aria-hidden="true"
          >
            S
          </div>
          <button
            ref={playBtnRef}
            type="button"
            onClick={finishIntro}
            aria-label="Present portfolio"
            className={`relative flex h-7 w-7 items-center justify-center rounded-md border transition-all duration-150 cursor-pointer ${
              elapsed >= 3950
                ? 'border-[#0D99FF] bg-[#E8F4FF] text-[#0D99FF] scale-105'
                : 'border-transparent text-[#3A3A3A] hover:bg-[#F2F2F2]'
            } ${playPulse ? 'scale-95 bg-[#0D99FF] text-white' : ''}`}
          >
            <Play className="h-3.5 w-3.5 fill-current ml-0.5" />
            {playPulse && (
              <span className="pointer-events-none absolute inset-0 rounded-md ring-4 ring-[#0D99FF]/35 animate-ping" />
            )}
          </button>
          <button
            type="button"
            onClick={finishIntro}
            className="hidden sm:inline-flex items-center rounded-md bg-[#0D99FF] px-3 py-1.5 text-[11.5px] font-semibold text-white hover:bg-[#0B87E0] transition-colors cursor-pointer"
          >
            Share
          </button>
        </div>
      </div>

      {/* Workspace Body */}
      <div className="relative flex flex-1 min-h-0 overflow-hidden">
        {/* Left Layers Sidebar */}
        <aside
          className="hidden md:flex w-[220px] shrink-0 flex-col border-r border-[#E5E5E5] bg-white px-3 py-3 text-[11.5px] transition-all duration-[400ms]"
          style={{
            opacity: exiting ? 0 : 1,
            transform: exiting ? 'translate3d(-100%, 0, 0)' : 'translate3d(0, 0, 0)',
          }}
        >
          <div className="flex items-center justify-between px-1.5 pb-2">
            <span className="font-semibold text-[#1E1E1E]">Pages</span>
            <ChevronDown className="h-3 w-3 text-[#8E8E8E]" />
          </div>
          <div className="space-y-0.5 pb-4 border-b border-[#EFEFEF]">
            <div className="rounded-md bg-[#E6F3FF] px-2 py-1.5 font-medium text-[#1E1E1E]">
              Home
            </div>
            <div className="rounded-md px-2 py-1.5 text-[#666666]">Case studies</div>
            <div className="rounded-md px-2 py-1.5 text-[#666666]">AI Playground</div>
          </div>

          <div className="pt-3.5 px-1.5 pb-2 font-semibold text-[#1E1E1E]">Layers</div>
          {showLayers ? (
            <div className="space-y-0.5">
              <div className="flex items-center gap-1.5 rounded-md bg-[#E6F3FF] px-2 py-1.5 font-medium text-[#0A6FCC]">
                <Frame className="h-3 w-3 shrink-0" />
                <span className="truncate">{typedFrameName}</span>
              </div>
              <div className="pl-3.5 space-y-0.5 pt-0.5">
                {CHILD_LAYERS.map((layer) => {
                  const shown = elapsed >= layer.revealMs;
                  return (
                    <div
                      key={layer.name}
                      className="flex items-center gap-1.5 rounded px-2 py-1 text-[11px] text-[#4E4E4E] transition-all duration-300"
                      style={{
                        opacity: shown ? 1 : 0,
                        transform: shown ? 'translate3d(0, 0, 0)' : 'translate3d(-6px, 0, 0)',
                      }}
                    >
                      <span className="h-1.5 w-1.5 rounded-[2px] bg-[#0D99FF]/70 shrink-0" />
                      <span className="truncate">{layer.name}</span>
                    </div>
                  );
                })}
              </div>
            </div>
          ) : (
            <div className="px-2 py-1 text-[11px] text-[#A0A0A0]">Empty canvas</div>
          )}
        </aside>

        {/* Center Figma Canvas */}
        <div ref={canvasRef} className="relative flex-1 overflow-hidden bg-[#F5F5F5]">
          {/* Subtle Figma dot grid */}
          <div
            className="absolute inset-0"
            style={{
              backgroundImage: 'radial-gradient(circle, rgba(0,0,0,0.085) 1px, transparent 1px)',
              backgroundSize: '20px 20px',
            }}
          />

          {/* The Live-Drawn Frame Artboard */}
          {frameDrawn && (
            <div
              className="absolute transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
              style={
                exiting
                  ? {
                      left: '0%',
                      top: '0%',
                      width: '100%',
                      height: '100%',
                      transform: 'scale(1.06)',
                      opacity: 0,
                    }
                  : {
                      left: '6%',
                      top: '9%',
                      width: `${Math.max(1, frameProgress * 88)}%`,
                      height: `${Math.max(1, frameProgress * 80)}%`,
                    }
              }
            >
              {/* Blue Frame Name Label */}
              {frameActive && !exiting && (
                <div className="absolute -top-5 left-0 flex items-center gap-1 text-[11px] font-medium text-[#0D99FF] whitespace-nowrap">
                  <span>{typedFrameName}</span>
                </div>
              )}

              {/* Artboard surface */}
              <div
                className="relative h-full w-full overflow-hidden bg-white shadow-[0_14px_40px_rgba(0,0,0,0.07)]"
                style={{
                  border: exiting ? 'none' : '1.5px solid #0D99FF',
                }}
              >
                {/* Scaled Aurora Desktop Preview Inside Artboard */}
                <div
                  className="absolute inset-0 flex flex-col justify-between transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
                  style={{
                    opacity: contentProgress,
                    transform: `scale(${lerp(0.97, 1, contentProgress)})`,
                    backgroundColor: '#F6EEE6',
                    backgroundImage: [
                      'radial-gradient(ellipse 68% 64% at 4% 8%, rgba(255, 224, 148, 0.86) 0%, rgba(255, 224, 148, 0) 68%)',
                      'radial-gradient(ellipse 62% 68% at 10% 94%, rgba(255, 166, 138, 0.82) 0%, rgba(255, 166, 138, 0) 66%)',
                      'radial-gradient(ellipse 62% 64% at 92% 10%, rgba(164, 212, 255, 0.85) 0%, rgba(164, 212, 255, 0) 66%)',
                      'radial-gradient(ellipse 68% 72% at 88% 92%, rgba(167, 139, 255, 0.88) 0%, rgba(167, 139, 255, 0) 68%)',
                      'linear-gradient(125deg, #FFF1CF 0%, #FAF6EF 48%, #E6EBFF 100%)',
                    ].join(', '),
                  }}
                >
                  {/* Mini macOS Top Menu Bar */}
                  <div className="flex h-7 shrink-0 items-center justify-between border-b border-black/5 bg-white/55 px-3 text-[9.5px] text-[#1A1A18] backdrop-blur-md">
                    <div className="flex items-center gap-2.5">
                      <span className="font-bold">Sakshi OS</span>
                      <span className="hidden sm:inline opacity-75">File</span>
                      <span className="hidden sm:inline opacity-75">View</span>
                      <span className="hidden sm:inline opacity-75">Window</span>
                      <span className="hidden sm:inline opacity-75">Help</span>
                    </div>
                    <span className="text-[8.5px] opacity-70 tabular-nums">Sat, Dec 26</span>
                  </div>

                  {/* Mini Desktop Canvas with Left/Right Icons & Center Hero */}
                  <div className="relative flex-1 flex items-center justify-center px-5 sm:px-20 overflow-hidden">
                    {/* Mini left icons */}
                    <div className="hidden sm:flex flex-col gap-3 absolute left-4 top-5">
                      <span className="h-6 w-8 rounded-md bg-gradient-to-b from-[#72C2FF] to-[#3B9BFF] shadow-xs" />
                      <span className="h-6 w-8 rounded-md bg-gradient-to-b from-[#72C2FF] to-[#3B9BFF] shadow-xs" />
                      <span className="h-6 w-6 rounded-md bg-[#0A66C2] ml-1 shadow-xs" />
                    </div>
                    {/* Mini right icons */}
                    <div className="hidden sm:flex flex-col gap-3 absolute right-4 top-5 items-center">
                      <span className="h-6 w-7 rounded-md bg-white border border-[#E5E5E5] shadow-xs" />
                      <span className="h-6 w-6 rounded-md bg-gradient-to-br from-[#FBE0A8] to-[#E58D45] shadow-xs" />
                      <span className="h-7 w-6 rounded-sm bg-white border border-[#E5E5E5] shadow-xs" />
                    </div>

                    {/* Mini Center Hero */}
                    <div className="max-w-[340px] text-left">
                      <div className="font-signature text-[16px] sm:text-[22px] font-normal tracking-[-0.03em] leading-[1.15] text-[#141413] pr-1">
                        Sakshi Bhardwaj
                      </div>
                      <div className="mt-1.5 text-[15px] sm:text-[23px] font-normal tracking-[-0.03em] leading-[1.15] text-[#111110]">
                        I design scalable products and lead teams that ship real impact.
                      </div>
                      <div className="mt-3 flex flex-wrap items-center gap-2">
                        <span className="rounded-full bg-[#0B0B0A] px-3 py-1 text-[8.5px] sm:text-[9.5px] font-medium text-white">
                          Selected Work →
                        </span>
                        <span className="rounded-full bg-white/90 px-3 py-1 text-[8.5px] sm:text-[9.5px] font-medium text-[#1A1A18] border border-white">
                          60-second summary
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Mini macOS Floating Bottom Dock */}
                  <div className="pb-2.5 flex justify-center">
                    <div className="inline-flex items-center gap-1.5 rounded-full border border-white/85 bg-white/85 px-2.5 py-1.5 shadow-[0_8px_22px_rgba(26,26,24,0.12)] backdrop-blur-md">
                      <span className="h-5 w-5 sm:h-6 sm:w-6 rounded-[6px] bg-gradient-to-b from-[#7C96FF] to-[#2650FF]" />
                      <span className="h-5 w-5 sm:h-6 sm:w-6 rounded-[6px] bg-white border border-[#E5E5E5]" />
                      <span className="h-5 w-5 sm:h-6 sm:w-6 rounded-[6px] bg-[#232428]" />
                      <span className="h-5 w-5 sm:h-6 sm:w-6 rounded-[6px] bg-white border border-[#E5E5E5] overflow-hidden flex flex-col">
                        <span className="h-[34%] bg-[#FF4D47]" />
                      </span>
                      <span className="h-5 w-5 sm:h-6 sm:w-6 rounded-[6px] bg-gradient-to-b from-[#CBE0FF] to-[#8EC0FF]" />
                      <span className="h-5 w-5 sm:h-6 sm:w-6 rounded-[6px] bg-gradient-to-b from-[#72B1FF] to-[#3B8EFF]" />
                      <span className="h-5 w-5 sm:h-6 sm:w-6 rounded-[6px] bg-[#0B0C0B] flex items-center justify-center">
                        <span className="h-3 w-3 rounded-full bg-[#1ED760]" />
                      </span>
                      <span className="h-5 w-5 sm:h-6 sm:w-6 rounded-[6px] bg-gradient-to-b from-[#D3D5DB] to-[#90949C]" />
                      <span className="mx-0.5 h-4 w-px bg-[#1A1A18]/15" />
                      <span className="h-5 w-5 sm:h-6 sm:w-6 rounded-[6px] bg-[#0A66C2]" />
                      <span className="h-5 w-5 sm:h-6 sm:w-6 rounded-[6px] bg-[#F4F5F8] border border-[#C6C9D2]" />
                    </div>
                  </div>
                </div>
              </div>

              {/* 4 Corner Selection Handles */}
              {frameActive && !exiting && (
                <>
                  <span className="absolute -top-[4px] -left-[4px] h-2 w-2 border border-[#0D99FF] bg-white" />
                  <span className="absolute -top-[4px] -right-[4px] h-2 w-2 border border-[#0D99FF] bg-white" />
                  <span className="absolute -bottom-[4px] -left-[4px] h-2 w-2 border border-[#0D99FF] bg-white" />
                  <span className="absolute -bottom-[4px] -right-[4px] h-2 w-2 border border-[#0D99FF] bg-white" />
                </>
              )}

              {/* Live Dimension Pill below frame */}
              {frameActive && !exiting && (
                <div className="absolute -bottom-6 left-1/2 -translate-x-1/2 rounded bg-[#0D99FF] px-1.5 py-0.5 font-mono text-[10px] font-semibold text-white tabular-nums whitespace-nowrap shadow-xs">
                  {displayW} × {displayH}
                </div>
              )}
            </div>
          )}

          {/* Bottom Floating Figma Tool Dock */}
          <div
            className="absolute bottom-3.5 left-1/2 -translate-x-1/2 z-20 flex items-center gap-1 rounded-xl border border-[#E5E5E5] bg-white px-2 py-1.5 shadow-[0_8px_24px_rgba(0,0,0,0.08)] transition-all duration-[400ms]"
            style={{
              opacity: exiting ? 0 : 1,
              transform: exiting
                ? 'translate3d(-50%, 140%, 0)'
                : 'translate3d(-50%, 0, 0)',
            }}
          >
            <span
              className={`flex h-7 w-7 items-center justify-center rounded-lg transition-colors ${
                !toolActiveFrame ? 'bg-[#0D99FF] text-white' : 'text-[#4A4A4A]'
              }`}
            >
              <MousePointer2 className="h-3.5 w-3.5" />
            </span>
            <span
              className={`flex h-7 w-7 items-center justify-center rounded-lg transition-colors ${
                toolActiveFrame ? 'bg-[#0D99FF] text-white' : 'text-[#4A4A4A]'
              }`}
            >
              <Hash className="h-3.5 w-3.5" />
            </span>
            <span className="flex h-7 w-7 items-center justify-center rounded-lg text-[#4A4A4A]">
              <Square className="h-3.5 w-3.5" />
            </span>
            <span className="flex h-7 w-7 items-center justify-center rounded-lg text-[#4A4A4A]">
              <PenTool className="h-3.5 w-3.5" />
            </span>
            <span className="flex h-7 w-7 items-center justify-center rounded-lg text-[#4A4A4A]">
              <Type className="h-3.5 w-3.5" />
            </span>
            <span className="flex h-7 w-7 items-center justify-center rounded-lg text-[#4A4A4A]">
              <MessageSquare className="h-3.5 w-3.5" />
            </span>
          </div>
        </div>

        {/* Right Design Inspector Panel */}
        <aside
          className="hidden lg:flex w-[228px] shrink-0 flex-col border-l border-[#E5E5E5] bg-white px-3.5 py-3 text-[11px] transition-all duration-[400ms]"
          style={{
            opacity: exiting ? 0 : 1,
            transform: exiting ? 'translate3d(100%, 0, 0)' : 'translate3d(0, 0, 0)',
          }}
        >
          <div className="flex items-center gap-4 border-b border-[#EFEFEF] pb-2.5 text-[11.5px]">
            <span className="font-semibold text-[#1E1E1E]">Design</span>
            <span className="text-[#8E8E8E]">Prototype</span>
          </div>

          <div className="py-3 border-b border-[#EFEFEF] space-y-2.5">
            <div className="font-semibold text-[#1E1E1E]">Frame</div>
            <div className="grid grid-cols-2 gap-2 font-mono text-[10.5px] tabular-nums">
              <div className="flex items-center gap-2 rounded bg-[#F5F5F5] px-2 py-1">
                <span className="text-[#8E8E8E]">X</span>
                <span>0</span>
              </div>
              <div className="flex items-center gap-2 rounded bg-[#F5F5F5] px-2 py-1">
                <span className="text-[#8E8E8E]">Y</span>
                <span>0</span>
              </div>
              <div className="flex items-center gap-2 rounded bg-[#F5F5F5] px-2 py-1">
                <span className="text-[#8E8E8E]">W</span>
                <span>{displayW}</span>
              </div>
              <div className="flex items-center gap-2 rounded bg-[#F5F5F5] px-2 py-1">
                <span className="text-[#8E8E8E]">H</span>
                <span>{displayH}</span>
              </div>
            </div>
          </div>

          <div className="py-3 space-y-2.5">
            <div className="font-semibold text-[#1E1E1E]">Fill</div>
            <div className="flex items-center justify-between rounded bg-[#F5F5F5] px-2 py-1.5 font-mono text-[10.5px]">
              <div className="flex items-center gap-2">
                <span
                  className="h-3.5 w-3.5 rounded-[3px] border border-[#D4D4D4] transition-colors duration-300"
                  style={{
                    backgroundColor: contentProgress > 0.2 ? '#FAF8F4' : '#FFFFFF',
                  }}
                />
                <span>{contentProgress > 0.2 ? 'FAF8F4' : 'FFFFFF'}</span>
              </div>
              <span className="text-[#6E6E6E]">100%</span>
            </div>
          </div>
        </aside>
      </div>

      {/* Animated Multiplayer Figma Cursor */}
      {!exiting && (
        <div
          aria-hidden="true"
          className="pointer-events-none fixed top-0 left-0 z-30"
          style={{
            transform: `translate3d(${cursor.x}px, ${cursor.y}px, 0) scale(${cursor.clicking ? 0.92 : 1})`,
          }}
        >
          {cursor.isCrosshair ? (
            <svg
              width="20"
              height="20"
              viewBox="0 0 20 20"
              className="-translate-x-1/2 -translate-y-1/2 drop-shadow-sm"
            >
              <line x1="10" y1="2" x2="10" y2="18" stroke="#1E1E1E" strokeWidth="1.6" />
              <line x1="2" y1="10" x2="18" y2="10" stroke="#1E1E1E" strokeWidth="1.6" />
            </svg>
          ) : (
            <svg
              width="18"
              height="18"
              viewBox="0 0 18 18"
              fill="none"
              className="drop-shadow-sm"
            >
              <path
                d="M2.2 1.8L14.8 7.5L8.9 9.4L6.7 15.2L2.2 1.8Z"
                fill="#7B61FF"
                stroke="#FFFFFF"
                strokeWidth="1.3"
                strokeLinejoin="round"
              />
            </svg>
          )}
          <div className="ml-3.5 -mt-1 inline-flex items-center rounded-md bg-[#7B61FF] px-2 py-0.5 text-[10.5px] font-semibold text-white shadow-sm whitespace-nowrap">
            Sakshi Bhardwaj
          </div>
        </div>
      )}
    </div>
  );
}
