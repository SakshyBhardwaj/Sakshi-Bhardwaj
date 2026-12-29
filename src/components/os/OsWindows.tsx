import {
  ArrowRight,
  Copy,
  Download,
  ExternalLink,
  FileText,
  Inbox,
  Mail,
  MessageSquareHeart,
  Monitor,
  Palette,
  Plus,
  Search,
  Send,
  Sliders,
  Sparkles,
} from 'lucide-react';
import { ChangeEvent, CSSProperties, lazy, PointerEvent as ReactPointerEvent, ReactNode, Suspense, useRef, useState } from 'react';
import { CASE_STUDIES, CaseStudy, EXPERIENCE_COMPANIES, NavSectionId } from '../../data/portfolioData';
import { OpenWindowEntry, OsWindowId, SettingsTabId, useOs } from './OsContext';
import { ACCENT_COLORS, CURSOR_COLORS, WALLPAPERS } from './wallpapers';

const GuestbookWindow = lazy(() =>
  import('./GuestbookWindow').then((m) => ({ default: m.GuestbookWindow })),
);
const InboxWindow = lazy(() =>
  import('./InboxWindow').then((m) => ({ default: m.InboxWindow })),
);
const CalendarWindow = lazy(() =>
  import('./CalendarWindow').then((m) => ({ default: m.CalendarWindow })),
);

const MY_EMAIL = 'work.sakshibhardwaj@gmail.com';

interface OsWindowsProps {
  onOpenCaseStudy: (study: CaseStudy) => void;
  onNavigate: (section: NavSectionId) => void;
  onNotify: (msg: string) => void;
}

const ABOUT_QA: Array<{ q: string; a: string }> = [
  {
    q: 'How did you get into design?',
    a: 'I started curious about how interfaces shape everyday calm. Over 13+ years, that curiosity grew into leading end-to-end UX, enterprise design systems, and multi-designer squads.',
  },
  {
    q: 'What have you worked on?',
    a: 'Enterprise US SaaS platforms at Gemini Solutions, AI health guidance (Fennel), travel booking redesigns (Ryanair UX), and AI Design Ops governance — 40+ shipped products across 5 industries.',
  },
  {
    q: 'What tools do you use?',
    a: 'Figma for systems and prototypes, Claude / Lovable / Figma Make for fast interactive exploration, plus user research synthesis and HEART measurement frameworks.',
  },
  {
    q: 'What do you do outside work?',
    a: 'Traveling to new cities, curating music playlists on rotation, mentoring upcoming designers on LinkedIn, and tinkering with tiny web experiments.',
  },
  {
    q: 'What matters most to you?',
    a: 'Clarity over noise, measurable user outcomes, and building design cultures where teams feel safe to critique, experiment, and ship craft they are proud of.',
  },
];

function WindowChrome({
  entry,
  isFocused,
  defaultSizeClass,
  titleRight,
  children,
}: {
  entry: OpenWindowEntry;
  isFocused: boolean;
  defaultSizeClass: string;
  titleRight?: ReactNode;
  children: ReactNode;
}) {
  const { closeWindow, minimizeWindow, toggleZoomWindow, focusWindow, moveWindow, resizeWindow } = useOs();
  const [dragging, setDragging] = useState(false);
  const [resizing, setResizing] = useState(false);
  const winRef = useRef<HTMLDivElement>(null);
  const dragRef = useRef<{
    startX: number;
    startY: number;
    origX: number;
    origY: number;
  } | null>(null);
  const resizeRef = useRef<{
    edge: 'right' | 'left' | 'bottom' | 'br' | 'bl';
    startX: number;
    startY: number;
    origW: number;
    origH: number;
    origOffsetX: number;
  } | null>(null);

  const handleTitlePointerDown = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (entry.zoomed || e.button !== 0) return;
    const target = e.target as HTMLElement;
    if (target.closest('button, a, input, select, textarea')) return;
    if (window.innerWidth < 640) return;
    focusWindow(entry.id);
    dragRef.current = {
      startX: e.clientX,
      startY: e.clientY,
      origX: entry.offsetX,
      origY: entry.offsetY,
    };
    setDragging(true);
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handleTitlePointerMove = (e: ReactPointerEvent<HTMLDivElement>) => {
    const state = dragRef.current;
    if (!state) return;
    const maxOffsetX = Math.max(120, Math.round(window.innerWidth * 0.42));
    const minOffsetY = -Math.round(window.innerHeight * 0.08 - 44);
    const maxOffsetY = Math.max(180, Math.round(window.innerHeight - 170));
    const nextX = Math.max(-maxOffsetX, Math.min(maxOffsetX, state.origX + (e.clientX - state.startX)));
    const nextY = Math.max(minOffsetY, Math.min(maxOffsetY, state.origY + (e.clientY - state.startY)));
    moveWindow(entry.id, nextX, nextY);
  };

  const handleTitlePointerUp = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (!dragRef.current) return;
    dragRef.current = null;
    setDragging(false);
    try {
      e.currentTarget.releasePointerCapture(e.pointerId);
    } catch {
      // Ignore if already released
    }
  };

  const startResize = (
    edge: 'right' | 'left' | 'bottom' | 'br' | 'bl',
    e: ReactPointerEvent<HTMLDivElement>,
  ) => {
    if (entry.zoomed || e.button !== 0 || window.innerWidth < 640) return;
    e.stopPropagation();
    const rect = winRef.current?.getBoundingClientRect();
    if (!rect) return;
    focusWindow(entry.id);
    resizeRef.current = {
      edge,
      startX: e.clientX,
      startY: e.clientY,
      origW: rect.width,
      origH: rect.height,
      origOffsetX: entry.offsetX,
    };
    setResizing(true);
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const moveResize = (e: ReactPointerEvent<HTMLDivElement>) => {
    const state = resizeRef.current;
    if (!state) return;
    const dx = e.clientX - state.startX;
    const dy = e.clientY - state.startY;
    const maxW = Math.min(1180, window.innerWidth - 36);
    const maxH = Math.max(340, window.innerHeight - 120);
    let nextW = state.origW;
    let nextH = state.origH;
    let nextOffsetX = state.origOffsetX;

    if (state.edge === 'right' || state.edge === 'br') {
      nextW = Math.max(380, Math.min(maxW, state.origW + dx));
      nextOffsetX = state.origOffsetX + (nextW - state.origW) / 2;
    } else if (state.edge === 'left' || state.edge === 'bl') {
      nextW = Math.max(380, Math.min(maxW, state.origW - dx));
      nextOffsetX = state.origOffsetX - (nextW - state.origW) / 2;
    }

    if (state.edge === 'bottom' || state.edge === 'br' || state.edge === 'bl') {
      nextH = Math.max(280, Math.min(maxH, state.origH + dy));
    }

    resizeWindow(entry.id, Math.round(nextW), Math.round(nextH));
    if (nextOffsetX !== state.origOffsetX) {
      moveWindow(entry.id, Math.round(nextOffsetX), entry.offsetY);
    }
  };

  const endResize = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (!resizeRef.current) return;
    resizeRef.current = null;
    setResizing(false);
    try {
      e.currentTarget.releasePointerCapture(e.pointerId);
    } catch {
      // Ignore
    }
  };

  const positionStyle: CSSProperties = entry.zoomed
    ? { zIndex: 50 + Math.min(entry.zOrder, 40) }
    : ({
        zIndex: 50 + Math.min(entry.zOrder, 40),
        '--win-x': `${entry.offsetX}px`,
        '--win-y': `${entry.offsetY}px`,
        ...(entry.width ? { '--win-w': `${entry.width}px`, '--win-ml': `-${Math.round(entry.width / 2)}px` } : {}),
        ...(entry.height ? { '--win-h': `${entry.height}px` } : {}),
      } as CSSProperties);

  const motionClass = entry.closing
    ? 'animate-window-close pointer-events-none'
    : entry.minimizing
      ? 'animate-window-minimize pointer-events-none'
      : 'animate-window-spring';

  const customSizeClasses =
    !entry.zoomed && (entry.width || entry.height)
      ? `${entry.width ? 'sm:w-[var(--win-w)] sm:ml-[var(--win-ml)]' : ''} ${
          entry.height ? 'sm:h-[var(--win-h)] sm:max-h-none' : ''
        }`
      : '';

  return (
    <div
      ref={winRef}
      onMouseDown={() => focusWindow(entry.id)}
      style={positionStyle}
      className={`os-window-chrome ${motionClass} fixed inset-x-3 sm:inset-x-auto sm:left-1/2 flex flex-col overflow-hidden rounded-[20px] border border-black/10 dark:border-white/14 bg-white/95 dark:bg-[#191B20]/94 text-[#1A1A18] dark:text-[#F4F3EE] backdrop-blur-2xl ${
        dragging || resizing ? '' : 'transition-[box-shadow,opacity,border-color,width,height,top,bottom] duration-200'
      } ${
        isFocused
          ? 'shadow-[0_28px_72px_rgba(0,0,0,0.24)] ring-1 ring-black/5 dark:ring-white/10'
          : 'shadow-[0_18px_42px_rgba(0,0,0,0.16)] opacity-[0.96]'
      } ${
        entry.zoomed
          ? 'top-11 bottom-[calc(5.75rem+env(safe-area-inset-bottom))] sm:w-[92vw] sm:max-w-[1180px] sm:-translate-x-1/2'
          : `top-[48px] sm:top-[8vh] max-h-[calc(100dvh-146px-env(safe-area-inset-bottom))] sm:[transform:translate3d(var(--win-x,0px),var(--win-y,0px),0)] ${
              entry.width ? '' : defaultSizeClass
            } ${customSizeClasses}`
      }`}
    >
      {/* macOS Draggable Titlebar */}
      <div
        onPointerDown={handleTitlePointerDown}
        onPointerMove={handleTitlePointerMove}
        onPointerUp={handleTitlePointerUp}
        onDoubleClick={(e) => {
          const target = e.target as HTMLElement;
          if (target.closest('button, a')) return;
          toggleZoomWindow(entry.id);
        }}
        className={`flex h-11 shrink-0 items-center justify-between border-b border-black/7 dark:border-white/10 bg-[#F7F6F3]/88 dark:bg-[#21242B]/88 px-4 select-none ${
          entry.zoomed ? 'cursor-default' : dragging ? 'sm:cursor-grabbing' : 'sm:cursor-grab'
        }`}
      >
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              closeWindow(entry.id);
            }}
            aria-label={`Close ${entry.title}`}
            className="h-3 w-3 rounded-full bg-[#FF5F57] border border-[#E0443E]/40 hover:brightness-95 transition-all"
          />
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              minimizeWindow(entry.id);
            }}
            aria-label={`Minimize ${entry.title}`}
            className="h-3 w-3 rounded-full bg-[#FEBC2E] border border-[#DEA123]/40 hover:brightness-95 transition-all"
          />
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              toggleZoomWindow(entry.id);
            }}
            aria-label={`Zoom ${entry.title}`}
            className="h-3 w-3 rounded-full bg-[#28C840] border border-[#1AAB29]/40 hover:brightness-95 transition-all"
          />
        </div>

        <span className="inline-flex items-center gap-1.5 text-[12.5px] font-semibold text-[#3A3832] dark:text-white/85 truncate px-2">
          {entry.id === 'summary' && <FileText className="h-3.5 w-3.5 text-[#7A756B] dark:text-white/50 shrink-0" />}
          {entry.id === 'guestbook' && <MessageSquareHeart className="h-3.5 w-3.5 text-[var(--os-accent)] shrink-0" />}
          {entry.id === 'inbox' && <Inbox className="h-3.5 w-3.5 text-[var(--os-accent)] shrink-0" />}
          <span className="truncate">{entry.title}</span>
        </span>

        <div className="flex items-center justify-end min-w-[52px]">{titleRight}</div>
      </div>

      {/* Window Body */}
      <div className="flex-1 min-h-0 overflow-y-auto">{children}</div>

      {/* Desktop Edge & Corner Resize Handles */}
      {!entry.zoomed && (
        <>
          <div
            onPointerDown={(e) => startResize('right', e)}
            onPointerMove={moveResize}
            onPointerUp={endResize}
            aria-hidden="true"
            className="hidden sm:block absolute top-11 bottom-3 right-0 w-1.5 cursor-ew-resize"
          />
          <div
            onPointerDown={(e) => startResize('left', e)}
            onPointerMove={moveResize}
            onPointerUp={endResize}
            aria-hidden="true"
            className="hidden sm:block absolute top-11 bottom-3 left-0 w-1.5 cursor-ew-resize"
          />
          <div
            onPointerDown={(e) => startResize('bottom', e)}
            onPointerMove={moveResize}
            onPointerUp={endResize}
            aria-hidden="true"
            className="hidden sm:block absolute bottom-0 left-3 right-3 h-1.5 cursor-ns-resize"
          />
          <div
            onPointerDown={(e) => startResize('br', e)}
            onPointerMove={moveResize}
            onPointerUp={endResize}
            aria-hidden="true"
            className="hidden sm:block absolute bottom-0 right-0 h-3.5 w-3.5 cursor-nwse-resize"
          />
          <div
            onPointerDown={(e) => startResize('bl', e)}
            onPointerMove={moveResize}
            onPointerUp={endResize}
            aria-hidden="true"
            className="hidden sm:block absolute bottom-0 left-0 h-3.5 w-3.5 cursor-nesw-resize"
          />
        </>
      )}
    </div>
  );
}

export function OsWindows({ onOpenCaseStudy, onNavigate, onNotify }: OsWindowsProps) {
  const {
    windows,
    activeWindowId,
    openWindow,
    closeWindow,
    prefs,
    updatePref,
    settingsTab,
    setSettingsTab,
    tidyIcons,
    mailDraft,
    setMailDraft,
  } = useOs();

  const [qaHistory, setQaHistory] = useState<Array<{ q: string; a: string }>>([]);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const visibleWindows = windows.filter((w) => !w.minimized);
  if (visibleWindows.length === 0) return null;

  const handlePrintResumePdf = () => {
    const html = `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <title>Sakshi Bhardwaj — Resume</title>
  <link href="https://fonts.googleapis.com/css2?family=Pinyon+Script&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap" rel="stylesheet" />
  <style>
    @page { margin: 18mm 16mm; }
    body { font-family: "Plus Jakarta Sans", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif; color: #1A1A18; margin: 0; line-height: 1.5; font-size: 12.5px; }
    h1 { font-family: "Snell Roundhand", "Pinyon Script", cursive; font-size: 40px; font-weight: 400; margin: 0 0 2px; line-height: 1.15; letter-spacing: -0.03em; }
    .sub { color: #5D5A52; font-size: 13.5px; margin-top: 3px; font-weight: 500; }
    .meta { color: #6B675E; font-size: 12px; margin-top: 8px; padding-bottom: 14px; border-bottom: 1.5px solid #E6E1D6; }
    h2 { font-size: 10px; font-weight: 700; letter-spacing: 0.14em; text-transform: uppercase; color: #2F5BFF; margin: 20px 0 8px; }
    .company { margin-bottom: 14px; }
    .role-head { display: flex; justify-content: space-between; font-weight: 700; font-size: 13.5px; }
    .subrole { display: flex; justify-content: space-between; font-size: 12px; color: #524F47; margin-top: 2px; }
    p { font-size: 12px; color: #3A3832; margin: 5px 0 0; }
  </style>
</head>
<body>
  <h1>Sakshi Bhardwaj</h1>
  <div class="sub">Product Design Leader &amp; Design Manager</div>
  <div class="meta">${MY_EMAIL} &nbsp;&middot;&nbsp; linkedin.com/in/sakshi-bhardwaj</div>
  <h2>About</h2>
  <p>Product Design Leader with 13+ years across SaaS, enterprise, and consumer platforms. I lead end-to-end UX, build scalable design systems, and mentor teams to ship work that measurably moves the needle.</p>
  <h2>Experience</h2>
  ${EXPERIENCE_COMPANIES.map(
    (c) => `<div class="company">
      <div class="role-head"><span>${c.company}</span><span>${c.period}</span></div>
      ${c.subRoles.map((r) => `<div class="subrole"><span>${r.title}</span><span>${r.period}</span></div>`).join('')}
      <p>${c.learned}</p>
    </div>`,
  ).join('')}
  <script>window.onload = function(){ window.print(); };</script>
</body>
</html>`;
    const blob = new Blob([html], { type: 'text/html' });
    const url = URL.createObjectURL(blob);
    const iframe = document.createElement('iframe');
    iframe.style.position = 'fixed';
    iframe.style.width = '0';
    iframe.style.height = '0';
    iframe.style.border = '0';
    iframe.src = url;
    document.body.appendChild(iframe);
    onNotify('Opening print preview for résumé.pdf');
    window.setTimeout(() => {
      URL.revokeObjectURL(url);
      iframe.remove();
    }, 60000);
  };

  const handleUploadWallpaper = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        updatePref('customWallpaper', reader.result);
        updatePref('wallpaper', 'custom');
        onNotify('Custom wallpaper applied');
      }
    };
    reader.readAsDataURL(file);
  };

  const renderWindowBody = (id: OsWindowId) => {
    switch (id) {
      case 'about-os':
        return (
          <div className="p-6 sm:p-7 flex flex-col sm:flex-row items-center gap-6">
            <img
              src="/assets/about/sakshi_profile.jpg"
              alt="Portrait of Sakshi Bhardwaj, Product Design Leader"
              className="h-32 w-28 sm:h-36 sm:w-32 rounded-2xl object-cover object-top shadow-md border border-black/8 dark:border-white/10 shrink-0"
            />
            <div className="flex-1 w-full">
              <h2 className="font-signature text-[34px] sm:text-[40px] font-normal tracking-[-0.03em] leading-[1.15] pr-1">
                Sakshi Bhardwaj
              </h2>
              <p className="text-[12.5px] text-[#6B675E] dark:text-white/60 mt-0.5">
                Product Design Leader · Version 2026
              </p>

              <dl className="mt-4 space-y-1.5 text-[12px]">
                {[
                  ['Role', 'Design Manager · Gemini Solutions'],
                  ['Experience', '13+ years'],
                  ['Focus', 'SaaS, fintech'],
                  ['Toolkit', 'Figma'],
                ].map(([label, val]) => (
                  <div key={label} className="grid grid-cols-[96px_1fr] gap-2">
                    <dt className="text-right font-semibold text-[#6B675E] dark:text-white/55">
                      {label}
                    </dt>
                    <dd className="text-[#1A1A18] dark:text-white/90">{val}</dd>
                  </div>
                ))}
              </dl>

              <div className="mt-5 flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => openWindow('about-txt')}
                  className="rounded-full bg-[#111110] dark:bg-white text-white dark:text-[#111110] px-4 py-1.5 text-[12px] font-medium hover:opacity-90 transition-opacity"
                >
                  More Info...
                </button>
                <button
                  type="button"
                  onClick={() => {
                    closeWindow('about-os');
                    onNavigate('about');
                  }}
                  className="rounded-full border border-black/12 dark:border-white/20 px-4 py-1.5 text-[12px] font-medium hover:bg-black/5 dark:hover:bg-white/10 transition-colors"
                >
                  Open full About page
                </button>
              </div>
            </div>
          </div>
        );

      case 'about-txt':
        return (
          <div className="p-5 sm:p-6 flex flex-col justify-between gap-4 min-h-[400px] sm:min-h-[460px]">
            <div className="flex flex-col gap-5">
              <div className="flex items-center gap-4">
                <img
                  src="/assets/about/sakshi_profile.jpg"
                  alt="Portrait of Sakshi Bhardwaj, Product Design Leader"
                  className="h-14 w-14 rounded-full object-cover object-top border border-black/10 shrink-0"
                />
                <div>
                  <h2 className="text-[20px] sm:text-[22px] font-semibold tracking-tight leading-snug">
                    Hi, you can call me Sakshi{' '}
                    <span className="animate-wave-hand-loop select-none" aria-hidden="true">
                      👋
                    </span>
                  </h2>
                  <p className="text-[13px] text-[#6B675E] dark:text-white/65">
                    Product designer
                  </p>
                </div>
              </div>

              <div className="space-y-3 border-t border-black/7 dark:border-white/10 pt-4">
                <div className="inline-block rounded-2xl bg-[#F2F1EE] dark:bg-white/10 px-4 py-2 text-[13px] text-[#2C2A25] dark:text-white/90">
                  Ask me anything below. I don&apos;t bite 🙂
                </div>

              {qaHistory.map((item, idx) => (
                <div key={idx} className="space-y-2">
                  <div className="flex justify-end">
                    <span
                      style={{ backgroundColor: prefs.accentColor }}
                      className="rounded-2xl rounded-br-sm px-3.5 py-2 text-[12.5px] font-medium text-white max-w-[85%]"
                    >
                      {item.q}
                    </span>
                  </div>
                  <div className="flex justify-start">
                    <span className="rounded-2xl rounded-bl-sm bg-[#F2F1EE] dark:bg-white/10 px-3.5 py-2 text-[12.5px] leading-relaxed text-[#2C2A25] dark:text-white/90 max-w-[88%]">
                      {item.a}
                    </span>
                  </div>
                </div>
              ))}

              <div className="flex flex-wrap justify-end gap-1.5 pt-1">
                {ABOUT_QA.map((item) => (
                  <button
                    key={item.q}
                    type="button"
                    onClick={() => setQaHistory((prev) => [...prev, item])}
                    className="rounded-full border border-[#2F5BFF]/30 bg-[#EDF3FF] dark:bg-[#2F5BFF]/20 px-3 py-1.5 text-[12px] font-medium text-[#2F5BFF] dark:text-[#93B4FF] hover:bg-[#2F5BFF] hover:text-white transition-colors"
                  >
                    {item.q}
                  </button>
                ))}
                <button
                  type="button"
                  onClick={() => setQaHistory(ABOUT_QA)}
                  className="rounded-full border border-[#2F5BFF]/30 bg-[#EDF3FF] dark:bg-[#2F5BFF]/20 px-3 py-1.5 text-[12px] font-medium text-[#2F5BFF] dark:text-[#93B4FF] hover:bg-[#2F5BFF] hover:text-white transition-colors"
                >
                  Show me everything
                </button>
              </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2 border-t border-black/7 dark:border-white/10 pt-4 mt-auto shrink-0">
              <button
                type="button"
                onClick={() => openWindow('resume')}
                className="rounded-full bg-[#111110] dark:bg-white text-white dark:text-[#111110] px-4 py-2 text-[12.5px] font-medium hover:opacity-90 transition-opacity"
              >
                Résumé
              </button>
              <button
                type="button"
                onClick={() => openWindow('mail')}
                className="rounded-full border border-black/14 dark:border-white/20 px-4 py-2 text-[12.5px] font-medium hover:bg-black/5 dark:hover:bg-white/10 transition-colors"
              >
                Say hello
              </button>
            </div>
          </div>
        );

      case 'resume':
        return (
          <div className="p-6 sm:p-9 space-y-6 bg-[#FAF9F7] dark:bg-[#14161A]">
            <header className="pb-5 border-b border-black/10 dark:border-white/12">
              <h2 className="font-signature text-[42px] sm:text-[48px] font-normal tracking-[-0.03em] leading-[1.15] pb-0.5 pr-1">
                Sakshi Bhardwaj
              </h2>
              <p className="mt-1.5 text-[13.5px] font-medium text-[#5D5A52] dark:text-white/65">
                Product Design Leader &amp; Design Manager · 13+ years
              </p>
              <div className="mt-2.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-[12px] text-[#6B675E] dark:text-white/55">
                <a href={`mailto:${MY_EMAIL}`} className="underline underline-offset-2 hover:text-[var(--os-accent)]">
                  {MY_EMAIL}
                </a>
                <span>·</span>
                <a
                  href="https://www.linkedin.com/in/sakshi-bhardwaj/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 underline underline-offset-2 hover:text-[var(--os-accent)]"
                >
                  <span>linkedin.com/in/sakshi-bhardwaj</span>
                  <ExternalLink className="h-3 w-3" />
                </a>
              </div>
            </header>

            <p className="text-[13.5px] leading-relaxed text-[#3A3832] dark:text-white/80">
              Product Design Leader with 13+ years across SaaS, enterprise, and consumer platforms.
              I lead end-to-end UX, scale design systems, and mentor 20+ designers to ship products
              that measurably move business and user outcomes.
            </p>

            <div className="space-y-4">
              <div className="text-[10.5px] font-bold uppercase tracking-[0.14em] text-[#6B675E] dark:text-white/50">
                Experience
              </div>
              {EXPERIENCE_COMPANIES.map((company) => (
                <div
                  key={company.id}
                  className="pb-4 border-b border-black/6 dark:border-white/8 last:border-none"
                >
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="text-[14.5px] font-semibold">{company.company}</h3>
                    <span className="font-mono text-[11.5px] text-[#6B675E] dark:text-white/50 tabular-nums">
                      {company.period}
                    </span>
                  </div>
                  <div className="mt-1 space-y-0.5 text-[12.5px] text-[#524F47] dark:text-white/65">
                    {company.subRoles.map((r) => (
                      <div key={r.title} className="flex justify-between gap-2">
                        <span>{r.title}</span>
                        <span className="font-mono text-[11px] opacity-75">{r.period}</span>
                      </div>
                    ))}
                  </div>
                  <p className="mt-2 text-[12.5px] leading-relaxed text-[#4A4740] dark:text-white/75">
                    {company.learned}
                  </p>
                </div>
              ))}
            </div>
          </div>
        );

      case 'mail': {
        const mailtoHref = `mailto:${MY_EMAIL}?subject=${encodeURIComponent(
          mailDraft.subject,
        )}&body=${encodeURIComponent(mailDraft.body)}`;
        return (
          <div className="p-5 sm:p-6 flex flex-col gap-3">
            <div className="flex items-center gap-2 border-b border-black/8 dark:border-white/10 pb-2.5 text-[13px]">
              <span className="text-[#6B675E] dark:text-white/55 w-14">To</span>
              <span className="rounded-md bg-[#F2F1EE] dark:bg-white/12 px-2.5 py-0.5 text-[12.5px] font-medium">
                Sakshi Bhardwaj &lt;{MY_EMAIL}&gt;
              </span>
            </div>

            <div className="flex items-center gap-2 border-b border-black/8 dark:border-white/10 pb-2.5 text-[13px]">
              <label htmlFor="os-mail-subject" className="text-[#6B675E] dark:text-white/55 w-14">
                Subject
              </label>
              <input
                id="os-mail-subject"
                type="text"
                value={mailDraft.subject}
                onChange={(e) => setMailDraft({ ...mailDraft, subject: e.target.value })}
                className="flex-1 bg-transparent text-[13px] font-medium focus:outline-none"
              />
            </div>

            <textarea
              rows={8}
              value={mailDraft.body}
              onChange={(e) => setMailDraft({ ...mailDraft, body: e.target.value })}
              className="w-full resize-none bg-transparent text-[13.5px] leading-relaxed focus:outline-none pt-1"
              placeholder="Write a quick note..."
            />

            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-black/8 dark:border-white/10 pt-3">
              <div className="flex flex-wrap gap-1.5">
                {[
                  {
                    label: "We're hiring",
                    subject: "We're hiring — Product Design Leader",
                    body: "Hi Sakshi,\n\nWe're hiring for a design leadership role and thought your background would be a great fit. ",
                  },
                  {
                    label: 'Walk us through a case',
                    subject: 'Portfolio walkthrough request',
                    body: 'Hi Sakshi,\n\nCould we schedule 30 minutes for you to walk us through one of your recent case studies? ',
                  },
                  {
                    label: 'Just saying hi',
                    subject: 'Hello from your portfolio!',
                    body: 'Hi Sakshi,\n\nLoved exploring your portfolio — just wanted to say hello! ',
                  },
                ].map((tpl) => (
                  <button
                    key={tpl.label}
                    type="button"
                    onClick={() => setMailDraft({ subject: tpl.subject, body: tpl.body })}
                    className="rounded-full bg-[#F2F1EE] dark:bg-white/10 px-3 py-1 text-[11.5px] font-medium text-[#4F4D46] dark:text-white/80 hover:bg-black/10 dark:hover:bg-white/18 transition-colors"
                  >
                    {tpl.label}
                  </button>
                ))}
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={async () => {
                    try {
                      await navigator.clipboard.writeText(
                        `To: ${MY_EMAIL}\nSubject: ${mailDraft.subject}\n\n${mailDraft.body}`,
                      );
                      onNotify('Email draft copied to clipboard');
                    } catch {
                      onNotify(MY_EMAIL);
                    }
                  }}
                  className="inline-flex items-center gap-1 rounded-full border border-black/12 dark:border-white/20 px-3 py-1.5 text-[12px] font-medium hover:bg-black/5 dark:hover:bg-white/10 transition-colors"
                >
                  <Copy className="h-3 w-3" />
                  <span>Copy</span>
                </button>
                <a
                  href={mailtoHref}
                  onClick={() => onNotify('Opening your mail app →')}
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#111110] dark:bg-white text-white dark:text-[#111110] px-4 py-1.5 text-[12px] font-semibold hover:opacity-90 transition-opacity"
                >
                  <span>Send</span>
                  <Send className="h-3 w-3" />
                </a>
              </div>
            </div>
          </div>
        );
      }

      case 'settings': {
        const tabs: Array<{ id: SettingsTabId; label: string; icon: typeof Palette; bg: string }> = [
          { id: 'wallpaper', label: 'Wallpaper', icon: Monitor, bg: '#2F5BFF' },
          { id: 'appearance', label: 'Appearance', icon: Palette, bg: '#7B61FF' },
          { id: 'dock', label: 'Desktop & Dock', icon: Sliders, bg: '#16A34A' },
          { id: 'playground', label: 'Playground', icon: Sparkles, bg: '#F97316' },
        ];

        const grouped = ['Classic', 'Hills', 'Paintings', 'Design Stories'] as const;

        return (
          <div className="flex flex-col sm:flex-row min-h-[440px]">
            {/* Settings Sidebar */}
            <aside className="sm:w-[196px] shrink-0 border-b sm:border-b-0 sm:border-r border-black/7 dark:border-white/10 bg-[#F6F5F2]/80 dark:bg-[#1E2026]/80 p-3 flex sm:flex-col gap-1 overflow-x-auto">
              {tabs.map((tab) => {
                const Icon = tab.icon;
                const active = settingsTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setSettingsTab(tab.id)}
                    style={active ? { backgroundColor: prefs.accentColor } : undefined}
                    className={`flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-[12.5px] font-medium whitespace-nowrap transition-colors ${
                      active
                        ? 'text-white shadow-xs'
                        : 'text-[#3A3832] dark:text-white/80 hover:bg-black/6 dark:hover:bg-white/10'
                    }`}
                  >
                    <span
                      style={{ backgroundColor: active ? 'rgba(255,255,255,0.22)' : tab.bg }}
                      className="flex h-5 w-5 items-center justify-center rounded-md text-white shrink-0"
                    >
                      <Icon className="h-3 w-3" />
                    </span>
                    <span>{tab.label}</span>
                  </button>
                );
              })}
            </aside>

            {/* Settings Content */}
            <div className="flex-1 p-5 sm:p-6 space-y-6">
              {settingsTab === 'wallpaper' && (
                <div className="space-y-5">
                  <h3 className="text-[19px] font-semibold tracking-tight">Wallpaper</h3>

                  {grouped.map((category) => (
                    <div key={category} className="space-y-2.5">
                      <div className="text-[10.5px] font-bold uppercase tracking-[0.12em] text-[#7A756B] dark:text-white/50">
                        {category}
                      </div>
                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                        {WALLPAPERS.filter((w) => w.category === category).map((w) => {
                          const selected = prefs.wallpaper === w.id;
                          return (
                            <button
                              key={w.id}
                              type="button"
                              onClick={() => updatePref('wallpaper', w.id)}
                              className="group text-left focus:outline-none"
                            >
                              <div
                                style={w.thumbStyle ?? w.style}
                                className={`h-16 w-full rounded-xl border transition-all ${
                                  selected
                                    ? 'ring-2 ring-offset-2 ring-[var(--os-accent)] border-transparent'
                                    : 'border-black/10 dark:border-white/15 group-hover:scale-[1.03]'
                                }`}
                              />
                              <div className="mt-1.5 text-[11.5px] font-medium truncate">
                                {w.name}
                              </div>
                              {w.subtitle && (
                                <div className="text-[10px] text-[#7A756B] dark:text-white/45 truncate">
                                  {w.subtitle}
                                </div>
                              )}
                            </button>
                          );
                        })}

                        {category === 'Classic' && (
                          <button
                            type="button"
                            onClick={() => fileInputRef.current?.click()}
                            className="group text-left focus:outline-none"
                          >
                            <div className="h-16 w-full rounded-xl border border-dashed border-black/22 dark:border-white/25 bg-black/3 dark:bg-white/5 flex flex-col items-center justify-center gap-1 group-hover:border-[var(--os-accent)] transition-colors">
                              <Plus className="h-4 w-4 text-[#6B675E] dark:text-white/60" />
                            </div>
                            <div className="mt-1.5 text-[11.5px] font-medium">Add your own</div>
                            <input
                              ref={fileInputRef}
                              type="file"
                              accept="image/*"
                              className="hidden"
                              onChange={handleUploadWallpaper}
                            />
                          </button>
                        )}
                      </div>
                    </div>
                  ))}
                  <p className="text-[11px] text-[#8A857A] dark:text-white/45">
                    Custom photos stay locally in your browser — nothing is uploaded anywhere.
                  </p>
                </div>
              )}

              {settingsTab === 'appearance' && (
                <div className="space-y-4">
                  <h3 className="text-[19px] font-semibold tracking-tight">Appearance</h3>
                  <div className="rounded-2xl border border-black/8 dark:border-white/10 divide-y divide-black/7 dark:divide-white/8 bg-[#FAF9F7] dark:bg-white/5">
                    <div className="flex items-center justify-between gap-4 p-4">
                      <div>
                        <div className="text-[13.5px] font-medium">Windows</div>
                        <div className="text-[11.5px] text-[#6B675E] dark:text-white/55">
                          Light or dark
                        </div>
                      </div>
                      <div className="inline-flex rounded-lg bg-black/7 dark:bg-white/10 p-1 text-[12px] font-medium">
                        <button
                          type="button"
                          onClick={() => updatePref('darkMode', false)}
                          className={`rounded-md px-3.5 py-1 transition-colors ${
                            !prefs.darkMode ? 'bg-white text-[#1A1A18] shadow-xs' : 'text-white/65'
                          }`}
                        >
                          Light
                        </button>
                        <button
                          type="button"
                          onClick={() => updatePref('darkMode', true)}
                          className={`rounded-md px-3.5 py-1 transition-colors ${
                            prefs.darkMode ? 'bg-[#111110] text-white shadow-xs' : 'text-[#5D5A52]'
                          }`}
                        >
                          Dark
                        </button>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-4 p-4">
                      <div>
                        <div className="text-[13.5px] font-medium">Accent colour</div>
                        <div className="text-[11.5px] text-[#6B675E] dark:text-white/55">
                          Selections, links, and highlights
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        {ACCENT_COLORS.map((c) => (
                          <button
                            key={c.id}
                            type="button"
                            aria-label={c.label}
                            onClick={() => updatePref('accentColor', c.hex)}
                            style={{ backgroundColor: c.hex }}
                            className={`h-5 w-5 rounded-full transition-transform ${
                              prefs.accentColor === c.hex
                                ? 'scale-115 ring-2 ring-offset-2 ring-black/35 dark:ring-white/60'
                                : 'hover:scale-110'
                            }`}
                          />
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {settingsTab === 'dock' && (
                <div className="space-y-4">
                  <h3 className="text-[19px] font-semibold tracking-tight">Desktop &amp; Dock</h3>
                  <div className="rounded-2xl border border-black/8 dark:border-white/10 divide-y divide-black/7 dark:divide-white/8 bg-[#FAF9F7] dark:bg-white/5">
                    <div className="flex items-center justify-between gap-4 p-4">
                      <span className="text-[13.5px] font-medium">Dock size</span>
                      <input
                        type="range"
                        min={0.82}
                        max={1.18}
                        step={0.02}
                        value={prefs.dockSize}
                        onChange={(e) => updatePref('dockSize', Number(e.target.value))}
                        className="w-40 accent-[var(--os-accent)]"
                      />
                    </div>

                    <div className="flex items-center justify-between gap-4 p-4">
                      <div>
                        <div className="text-[13.5px] font-medium">Magnification</div>
                        <div className="text-[11.5px] text-[#6B675E] dark:text-white/55">
                          Icons grow as you hover
                        </div>
                      </div>
                      <ToggleSwitch
                        checked={prefs.dockMagnification}
                        onChange={(v) => updatePref('dockMagnification', v)}
                      />
                    </div>

                    <div className="flex items-center justify-between gap-4 p-4">
                      <div>
                        <div className="text-[13.5px] font-medium">Icon labels</div>
                        <div className="text-[11.5px] text-[#6B675E] dark:text-white/55">
                          Names under desktop icons
                        </div>
                      </div>
                      <ToggleSwitch
                        checked={prefs.showIconLabels}
                        onChange={(v) => updatePref('showIconLabels', v)}
                      />
                    </div>

                    <div className="flex items-center justify-between gap-4 p-4">
                      <div>
                        <div className="text-[13.5px] font-medium">Tidy up</div>
                        <div className="text-[11.5px] text-[#6B675E] dark:text-white/55">
                          Put the desktop icons back
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={tidyIcons}
                        className="rounded-lg border border-black/14 dark:border-white/20 bg-white dark:bg-white/10 px-3.5 py-1.5 text-[12px] font-medium hover:bg-black/5 dark:hover:bg-white/18 transition-colors"
                      >
                        Tidy
                      </button>
                    </div>
                  </div>
                </div>
              )}

              {settingsTab === 'playground' && (
                <div className="space-y-4">
                  <div>
                    <h3 className="text-[19px] font-semibold tracking-tight">Playground</h3>
                    <p className="text-[12px] text-[#6B675E] dark:text-white/55 mt-0.5">
                      Little things from a designer&apos;s day, for you to play with.
                    </p>
                  </div>

                  <div className="rounded-2xl border border-black/8 dark:border-white/10 divide-y divide-black/7 dark:divide-white/8 bg-[#FAF9F7] dark:bg-white/5">
                    <div className="flex items-center justify-between gap-4 p-4">
                      <div>
                        <div className="text-[13.5px] font-medium">Layout grid</div>
                        <div className="text-[11.5px] text-[#6B675E] dark:text-white/55">
                          The 12-column overlay I design on
                        </div>
                      </div>
                      <ToggleSwitch
                        checked={prefs.layoutGrid}
                        onChange={(v) => updatePref('layoutGrid', v)}
                      />
                    </div>

                    <div className="flex items-center justify-between gap-4 p-4">
                      <div>
                        <div className="text-[13.5px] font-medium">Multiplayer cursor</div>
                        <div className="text-[11.5px] text-[#6B675E] dark:text-white/55">
                          Your cursor gets a Figma-style name tag
                        </div>
                      </div>
                      <ToggleSwitch
                        checked={prefs.multiplayerCursor}
                        onChange={(v) => updatePref('multiplayerCursor', v)}
                      />
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-4 p-4">
                      <span className="text-[13.5px] font-medium">Your name</span>
                      <div className="flex items-center gap-2.5">
                        <input
                          type="text"
                          value={prefs.cursorName}
                          maxLength={18}
                          onChange={(e) => updatePref('cursorName', e.target.value)}
                          className="w-28 rounded-lg border border-black/14 dark:border-white/20 bg-white dark:bg-[#191B20] px-2.5 py-1 text-[12px] focus:outline-none focus:ring-2 focus:ring-[var(--os-accent)]"
                        />
                        <div className="flex items-center gap-1.5">
                          {CURSOR_COLORS.map((c) => (
                            <button
                              key={c.id}
                              type="button"
                              aria-label={`Cursor color ${c.id}`}
                              onClick={() => updatePref('cursorColor', c.hex)}
                              style={{ backgroundColor: c.hex }}
                              className={`h-4 w-4 rounded-full transition-transform ${
                                prefs.cursorColor === c.hex
                                  ? 'scale-120 ring-2 ring-offset-1 ring-black/35 dark:ring-white/60'
                                  : 'hover:scale-110'
                              }`}
                            />
                          ))}
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center justify-between gap-4 p-4">
                      <div>
                        <div className="text-[13.5px] font-medium">Night Shift</div>
                        <div className="text-[11.5px] text-[#6B675E] dark:text-white/55">
                          Warmer colours, easier on the eyes
                        </div>
                      </div>
                      <ToggleSwitch
                        checked={prefs.nightShift}
                        onChange={(v) => updatePref('nightShift', v)}
                      />
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        );
      }

      case 'summary': {
        const fennelStudy = CASE_STUDIES.find((c) => c.id === 'fennel')!;
        const neoStudy = CASE_STUDIES.find((c) => c.id === 'neo')!;
        const ryanairStudy = CASE_STUDIES.find((c) => c.id === 'ryanair')!;

        return (
          <div className="p-5 sm:p-6 space-y-4 bg-white dark:bg-[#191B20]">
            {/* Portrait + Greeting */}
            <div className="flex items-center gap-4">
              <img
                src="/assets/about/sakshi_profile.jpg"
                alt="Portrait of Sakshi Bhardwaj, Product Design Leader"
                className="h-16 w-16 sm:h-[72px] sm:w-[72px] rounded-full object-cover object-top ring-1 ring-black/10 dark:ring-white/15 p-0.5 bg-white dark:bg-[#23262E] shadow-xs shrink-0"
              />
              <h2 className="text-[24px] sm:text-[30px] font-medium tracking-[-0.025em] leading-[1.12] text-[#111110] dark:text-white">
                Hi, you can call me Sakshi{' '}
                <span className="animate-wave-hand-loop select-none" aria-hidden="true">
                  👋
                </span>
              </h2>
            </div>

            {/* Intro */}
            <p className="text-[14.5px] sm:text-[15.5px] leading-[1.5] text-[#2F2D29] dark:text-white/85">
              I&apos;m Sakshi. I want to work with and learn from an exceptionally talented team,
              while shaping products with real impact.
            </p>

            {/* I'm great at */}
            <div className="space-y-1">
              <div className="text-[10px] font-semibold uppercase tracking-[0.11em] text-[#7F7B72] dark:text-white/50">
                I&apos;m great at
              </div>
              <p className="text-[13.5px] sm:text-[14px] leading-[1.5] text-[#1F1E1B] dark:text-white/85">
                Making complex problems simple. I turn research into clear flows, prototype quickly
                and hand off cleanly to engineering.
              </p>
            </div>

            {/* Tools */}
            <div className="space-y-2">
              <div className="text-[10px] font-semibold uppercase tracking-[0.11em] text-[#7F7B72] dark:text-white/50">
                Tools
              </div>
              <div className="flex flex-wrap gap-1.5">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#F4F3F1] dark:bg-white/10 px-3 py-1 text-[12.5px] font-medium text-[#1A1A18] dark:text-white/90">
                  <svg viewBox="0 0 16 24" className="h-3.5 w-2.5 shrink-0" aria-hidden="true">
                    <path d="M4 24a4 4 0 0 0 4-4v-4H4a4 4 0 0 0 0 8Z" fill="#0ACF83" />
                    <path d="M0 12a4 4 0 0 1 4-4h4v8H4a4 4 0 0 1-4-4Z" fill="#A259FF" />
                    <path d="M0 4a4 4 0 0 1 4-4h4v8H4a4 4 0 0 1-4-4Z" fill="#F24E1E" />
                    <path d="M8 0h4a4 4 0 0 1 0 8H8V0Z" fill="#FF7262" />
                    <path d="M16 12a4 4 0 1 1-8 0 4 4 0 0 1 8 0Z" fill="#1ABCFE" />
                  </svg>
                  <span>Figma</span>
                </span>

                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#F4F3F1] dark:bg-white/10 px-3 py-1 text-[12.5px] font-medium text-[#1A1A18] dark:text-white/90">
                  <span className="flex h-3.5 w-3.5 items-center justify-center rounded-[4px] bg-[#F5B700] shrink-0">
                    <span className="h-1.5 w-1.5 rounded-[1.5px] bg-white" />
                  </span>
                  <span>FigJam</span>
                </span>

                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#F4F3F1] dark:bg-white/10 px-3 py-1 text-[12.5px] font-medium text-[#1A1A18] dark:text-white/90">
                  <svg viewBox="0 0 16 16" className="h-3.5 w-3.5 text-[#1A73E8] shrink-0" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
                    <rect x="2" y="2" width="4.5" height="9" rx="1.2" />
                    <rect x="9.5" y="5" width="4.5" height="9" rx="1.2" />
                    <path d="M6.5 6.5h3" strokeLinecap="round" />
                  </svg>
                  <span>Prototyping</span>
                </span>

                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#F4F3F1] dark:bg-white/10 px-3 py-1 text-[12.5px] font-medium text-[#1A1A18] dark:text-white/90">
                  <svg viewBox="0 0 16 16" className="h-3.5 w-3.5 shrink-0" aria-hidden="true">
                    <circle cx="4.5" cy="4.5" r="2.6" fill="#3B82F6" />
                    <rect x="9" y="2" width="5" height="5" rx="1.2" fill="#EF4444" />
                    <path d="M4.5 9L7.2 14H1.8L4.5 9Z" fill="#8B5CF6" />
                    <rect x="9" y="9" width="5" height="5" rx="2.5" fill="#10B981" />
                  </svg>
                  <span>Design systems</span>
                </span>

                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#F4F3F1] dark:bg-white/10 px-3 py-1 text-[12.5px] font-medium text-[#1A1A18] dark:text-white/90">
                  <svg viewBox="0 0 16 16" className="h-3.5 w-3.5 text-[#D97757] shrink-0" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" aria-hidden="true">
                    <path d="M8 1.5v13M1.5 8h13M3.4 3.4l9.2 9.2M12.6 3.4l-9.2 9.2" />
                  </svg>
                  <span>Claude</span>
                </span>

                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#F4F3F1] dark:bg-white/10 px-3 py-1 text-[12.5px] font-medium text-[#1A1A18] dark:text-white/90">
                  <svg viewBox="0 0 16 16" className="h-3.5 w-3.5 text-[#111110] dark:text-white shrink-0" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
                    <path d="M8 1.8l5 2.9v5.8L8 13.4l-5-2.9V4.7L8 1.8Z" />
                    <circle cx="8" cy="7.6" r="1.8" fill="currentColor" stroke="none" />
                  </svg>
                  <span>ChatGPT</span>
                </span>

                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#F4F3F1] dark:bg-white/10 px-3 py-1 text-[12.5px] font-medium text-[#1A1A18] dark:text-white/90">
                  <span className="inline-flex items-center gap-1.5">
                    <span className="flex h-3.5 w-3.5 items-center justify-center rounded-[4px] bg-[#16A34A] text-[8px] font-bold text-white leading-none">
                      L
                    </span>
                    <span>Lovable</span>
                  </span>
                </span>

                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#F4F3F1] dark:bg-white/10 px-3 py-1 text-[12.5px] font-medium text-[#1A1A18] dark:text-white/90">
                  <Search className="h-3.5 w-3.5 text-[#1A1A18] dark:text-white/90 shrink-0" strokeWidth={2.2} />
                  <span>User research</span>
                </span>
              </div>
            </div>

            {/* Selected works (2x2 grid so popup fits comfortably without scrolling) */}
            <div className="space-y-2">
              <div className="text-[10px] font-semibold uppercase tracking-[0.11em] text-[#7F7B72] dark:text-white/50">
                Selected works
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                <button
                  type="button"
                  onClick={() => {
                    closeWindow('summary');
                    onOpenCaseStudy(fennelStudy);
                  }}
                  className="w-full flex items-center justify-between gap-2.5 rounded-[14px] border border-black/8 dark:border-white/10 bg-white dark:bg-white/5 px-3.5 py-2.5 text-left hover:border-black/18 dark:hover:border-white/22 hover:bg-[#FAF9F7] dark:hover:bg-white/8 transition-colors"
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <svg viewBox="0 0 64 52" className="h-8 w-9 shrink-0" aria-hidden="true">
                      <path d="M4 11C4 7.69 6.69 5 10 5H22.8C24.4 5 25.92 5.64 27.04 6.76L30.2 10H54C57.31 10 60 12.69 60 16V20H4V11Z" fill="#5BAEFD" />
                      <rect x="4" y="15" width="56" height="33" rx="6" fill="#77C3FF" />
                    </svg>
                    <div className="min-w-0">
                      <div className="text-[14px] font-semibold text-[#111110] dark:text-white leading-tight">
                        Fennel
                      </div>
                      <div className="text-[11.5px] text-[#7A756B] dark:text-white/55 truncate mt-0.5">
                        AI health · Strategy
                      </div>
                    </div>
                  </div>
                  <div className="flex flex-col items-end shrink-0 leading-none">
                    <span className="text-[17px] font-medium tracking-tight text-[#16A34A] tabular-nums">
                      &lt; 60s
                    </span>
                    <span className="text-[10px] text-[#5D5A52] dark:text-white/60 mt-0.5">to meal</span>
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    closeWindow('summary');
                    onOpenCaseStudy(neoStudy);
                  }}
                  className="w-full flex items-center justify-between gap-2.5 rounded-[14px] border border-black/8 dark:border-white/10 bg-white dark:bg-white/5 px-3.5 py-2.5 text-left hover:border-black/18 dark:hover:border-white/22 hover:bg-[#FAF9F7] dark:hover:bg-white/8 transition-colors"
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <svg viewBox="0 0 64 52" className="h-8 w-9 shrink-0" aria-hidden="true">
                      <path d="M4 11C4 7.69 6.69 5 10 5H22.8C24.4 5 25.92 5.64 27.04 6.76L30.2 10H54C57.31 10 60 12.69 60 16V20H4V11Z" fill="#5BAEFD" />
                      <rect x="4" y="15" width="56" height="33" rx="6" fill="#77C3FF" />
                    </svg>
                    <div className="min-w-0">
                      <div className="text-[14px] font-semibold text-[#111110] dark:text-white leading-tight">
                        Neo
                      </div>
                      <div className="text-[11.5px] text-[#7A756B] dark:text-white/55 truncate mt-0.5">
                        Enterprise portal
                      </div>
                    </div>
                  </div>
                  <div className="flex flex-col items-end shrink-0 leading-none">
                    <span className="text-[17px] font-medium tracking-tight text-[#16A34A] tabular-nums">
                      96%
                    </span>
                    <span className="text-[10px] text-[#5D5A52] dark:text-white/60 mt-0.5">adoption</span>
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    closeWindow('summary');
                    onOpenCaseStudy(ryanairStudy);
                  }}
                  className="w-full flex items-center justify-between gap-2.5 rounded-[14px] border border-black/8 dark:border-white/10 bg-white dark:bg-white/5 px-3.5 py-2.5 text-left hover:border-black/18 dark:hover:border-white/22 hover:bg-[#FAF9F7] dark:hover:bg-white/8 transition-colors"
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <div className="h-8 w-9 rounded-[6px] bg-white border border-black/10 shadow-2xs overflow-hidden flex flex-col shrink-0">
                      <div className="h-2 bg-[#F4F2EE] border-b border-black/6 px-1 flex items-center gap-0.5">
                        <span className="h-1 w-1 rounded-full bg-[#FF605C]" />
                        <span className="h-1 w-1 rounded-full bg-[#FFBD44]" />
                        <span className="h-1 w-1 rounded-full bg-[#00CA4E]" />
                      </div>
                      <div className="flex-1 flex items-center justify-center bg-[#FFF8EB]">
                        <span className="text-[8px] font-bold tracking-tight text-[#C27803]">
                          FR
                        </span>
                      </div>
                    </div>
                    <div className="min-w-0">
                      <div className="text-[14px] font-semibold text-[#111110] dark:text-white leading-tight">
                        Ryanair UX
                      </div>
                      <div className="text-[11.5px] text-[#7A756B] dark:text-white/55 truncate mt-0.5">
                        UX audit · Web &amp; iOS
                      </div>
                    </div>
                  </div>
                  <span className="text-[11.5px] font-medium text-[#1A1A18] dark:text-white/85 whitespace-nowrap shrink-0">
                    View ↗
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    closeWindow('summary');
                    onNavigate('lab');
                  }}
                  className="w-full flex items-center justify-between gap-2.5 rounded-[14px] border border-black/8 dark:border-white/10 bg-white dark:bg-white/5 px-3.5 py-2.5 text-left hover:border-black/18 dark:hover:border-white/22 hover:bg-[#FAF9F7] dark:hover:bg-white/8 transition-colors"
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <div className="h-8 w-9 rounded-[6px] bg-gradient-to-br from-[#FBE0A8] via-[#F2B76E] to-[#E58D45] flex items-center justify-center shadow-2xs shrink-0">
                      <span className="font-serif text-[12px] font-bold text-[#2A1B10]">dd</span>
                    </div>
                    <div className="min-w-0">
                      <div className="text-[14px] font-semibold text-[#111110] dark:text-white leading-tight">
                        DesignDay
                      </div>
                      <div className="text-[11.5px] text-[#7A756B] dark:text-white/55 truncate mt-0.5">
                        AI tools · Live
                      </div>
                    </div>
                  </div>
                  <span className="text-[11.5px] font-medium text-[#1A1A18] dark:text-white/85 whitespace-nowrap shrink-0">
                    Open ↗
                  </span>
                </button>
              </div>
            </div>
          </div>
        );
      }

      case 'help':
        return (
          <div className="p-6 sm:p-7 space-y-4">
            <h2 className="font-serif text-[26px] font-semibold tracking-tight leading-tight">
              How to use this site
            </h2>
            <p className="text-[13.5px] leading-relaxed text-[#5D5A52] dark:text-white/70">
              Sakshi OS works just like a tiny desktop built for hiring managers, collaborators,
              and curious designers.
            </p>
            <ul className="space-y-2.5 text-[13px] text-[#3A3832] dark:text-white/82">
              <li className="flex gap-2.5">
                <span className="font-mono text-[11.5px] text-[var(--os-accent)] font-semibold w-12 shrink-0">
                  Drag
                </span>
                <span>Move the desktop shortcuts anywhere — tidy them up via View → Tidy up.</span>
              </li>
              <li className="flex gap-2.5">
                <span className="font-mono text-[11.5px] text-[var(--os-accent)] font-semibold w-12 shrink-0">
                  Dock
                </span>
                <span>Switch between Case Studies, About Me, AI Playground, Experience, Music &amp; Contact.</span>
              </li>
              <li className="flex gap-2.5">
                <span className="font-mono text-[11.5px] text-[var(--os-accent)] font-semibold w-12 shrink-0">
                  ⌘K
                </span>
                <span>Open Quick Jump to leap straight to any project or section.</span>
              </li>
              <li className="flex gap-2.5">
                <span className="font-mono text-[11.5px] text-[var(--os-accent)] font-semibold w-12 shrink-0">
                  ⌘M
                </span>
                <span>Minimize the active window — restore it anytime from the dock or Window menu.</span>
              </li>
              <li className="flex gap-2.5">
                <span className="font-mono text-[11.5px] text-[var(--os-accent)] font-semibold w-12 shrink-0">
                  ⌘O / N
                </span>
                <span>Jump to Case Studies (⌘O), start a new note (⌘N), or press Esc to close a window.</span>
              </li>
              <li className="flex gap-2.5">
                <span className="font-mono text-[11.5px] text-[var(--os-accent)] font-semibold w-12 shrink-0">
                  Gear
                </span>
                <span>Try View → Settings to switch wallpapers, dark mode, layout grid, multiplayer cursor &amp; Night Shift.</span>
              </li>
            </ul>
          </div>
        );

      case 'guestbook':
        return (
          <Suspense
            fallback={
              <div className="p-8 text-center text-[13px] text-[#6B675E] dark:text-white/55">
                Loading guestbook…
              </div>
            }
          >
            <GuestbookWindow onNotify={onNotify} />
          </Suspense>
        );

      case 'inbox':
        return (
          <Suspense
            fallback={
              <div className="p-8 text-center text-[13px] text-[#6B675E] dark:text-white/55">
                Loading inbox…
              </div>
            }
          >
            <InboxWindow onNotify={onNotify} />
          </Suspense>
        );

      case 'calendar':
        return (
          <Suspense
            fallback={
              <div className="p-8 text-center text-[13px] text-[#6B675E] dark:text-white/55">
                Loading calendar…
              </div>
            }
          >
            <CalendarWindow onNotify={onNotify} />
          </Suspense>
        );
    }
  };

  return (
    <>
      {visibleWindows.map((entry) => {
        const sizeMap: Record<OsWindowId, string> = {
          'about-os': 'sm:w-[540px] sm:-ml-[270px]',
          'about-txt': 'sm:w-[600px] sm:-ml-[300px]',
          resume: 'sm:w-[760px] sm:-ml-[380px]',
          mail: 'sm:w-[600px] sm:-ml-[300px]',
          settings: 'sm:w-[760px] sm:-ml-[380px]',
          summary: 'sm:w-[740px] sm:-ml-[370px]',
          help: 'sm:w-[500px] sm:-ml-[250px]',
          guestbook: 'sm:w-[680px] sm:-ml-[340px]',
          inbox: 'sm:w-[760px] sm:-ml-[380px]',
          calendar: 'sm:w-[920px] sm:-ml-[460px]',
        };

        return (
          <WindowChrome
            key={entry.id}
            entry={entry}
            isFocused={activeWindowId === entry.id}
            defaultSizeClass={sizeMap[entry.id]}
            titleRight={
              entry.id === 'resume' ? (
                <button
                  type="button"
                  onClick={handlePrintResumePdf}
                  className="inline-flex items-center gap-1 rounded-full bg-[#111110] dark:bg-white text-white dark:text-[#111110] px-3 py-1 text-[11px] font-semibold hover:opacity-90 whitespace-nowrap"
                >
                  Download PDF
                </button>
              ) : undefined
            }
          >
            {renderWindowBody(entry.id)}
          </WindowChrome>
        );
      })}
    </>
  );
}

function ToggleSwitch({
  checked,
  onChange,
}: {
  checked: boolean;
  onChange: (next: boolean) => void;
}) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      onClick={() => onChange(!checked)}
      className={`relative h-6 w-11 shrink-0 rounded-full transition-colors ${
        checked ? 'bg-[#111110] dark:bg-[var(--os-accent)]' : 'bg-[#D5D4D0] dark:bg-white/20'
      }`}
    >
      <span
        className={`absolute top-0.5 h-5 w-5 rounded-full bg-white shadow-sm transition-transform ${
          checked ? 'left-[22px]' : 'left-0.5'
        }`}
      />
    </button>
  );
}
