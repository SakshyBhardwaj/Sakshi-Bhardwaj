import { useEffect, useRef, useState } from 'react';
import { useOs } from './OsContext';

export function OsOverlays() {
  const { prefs, locked, setLocked } = useOs();
  const cursorRef = useRef<HTMLDivElement>(null);
  const [cursorVisible, setCursorVisible] = useState(false);
  const [clock, setClock] = useState(() => new Date());

  // Multiplayer cursor tracking (hides native cursor so only one crisp arrow shows)
  useEffect(() => {
    const finePointer = window.matchMedia('(pointer: fine)').matches;
    if (!prefs.multiplayerCursor || locked || !finePointer) {
      setCursorVisible(false);
      document.body.classList.remove('multiplayer-cursor-enabled');
      return;
    }
    document.body.classList.add('multiplayer-cursor-enabled');
    const handleMove = (e: MouseEvent) => {
      setCursorVisible(true);
      if (cursorRef.current) {
        cursorRef.current.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0)`;
      }
    };
    const handleLeave = () => setCursorVisible(false);
    window.addEventListener('mousemove', handleMove, { passive: true });
    document.addEventListener('mouseleave', handleLeave);
    return () => {
      document.body.classList.remove('multiplayer-cursor-enabled');
      window.removeEventListener('mousemove', handleMove);
      document.removeEventListener('mouseleave', handleLeave);
    };
  }, [prefs.multiplayerCursor, locked]);

  // Lock screen live clock & key unlock
  useEffect(() => {
    if (!locked) return;
    setClock(new Date());
    const timer = window.setInterval(() => setClock(new Date()), 10000);
    const handleKey = () => setLocked(false);
    window.addEventListener('keydown', handleKey);
    return () => {
      window.clearInterval(timer);
      window.removeEventListener('keydown', handleKey);
    };
  }, [locked, setLocked]);

  const timeStr = clock.toLocaleTimeString('en-US', {
    hour: 'numeric',
    minute: '2-digit',
    hour12: false,
  });
  const dateStr = clock.toLocaleDateString('en-US', {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
  });

  return (
    <>
      {/* 12-column Figma Layout Grid overlay */}
      {prefs.layoutGrid && (
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 z-[35] mx-auto grid max-w-[1440px] grid-cols-4 sm:grid-cols-8 lg:grid-cols-12 gap-4 px-5 sm:px-8"
        >
          {Array.from({ length: 12 }).map((_, i) => (
            <div
              key={i}
              className={`h-full bg-[#FF4D6D]/10 border-x border-[#FF4D6D]/15 ${
                i >= 4 && i < 8 ? 'hidden sm:block' : i >= 8 ? 'hidden lg:block' : ''
              }`}
            />
          ))}
        </div>
      )}

      {/* Night Shift warm screen overlay */}
      {prefs.nightShift && (
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 z-[65]"
          style={{
            backgroundColor: 'rgba(255, 178, 86, 0.14)',
            mixBlendMode: 'multiply',
          }}
        />
      )}

      {/* Multiplayer Figma-style name-tag cursor matching the video */}
      {prefs.multiplayerCursor && !locked && (
        <div
          ref={cursorRef}
          aria-hidden="true"
          className={`pointer-events-none fixed top-0 left-0 z-[9995] transition-opacity duration-150 ${
            cursorVisible ? 'opacity-100' : 'opacity-0'
          }`}
        >
          <svg
            width="20"
            height="22"
            viewBox="0 0 20 22"
            fill="none"
            className="block -ml-[2px] -mt-[2px] drop-shadow-[0_1.5px_2.5px_rgba(0,0,0,0.32)]"
          >
            <path
              d="M2.5 2L16.2 11.4L9.7 12.2L12.7 18.6L10.3 19.7L7.4 13.3L2.5 17.6V2Z"
              fill="#111110"
              stroke="#FFFFFF"
              strokeWidth="1.5"
              strokeLinejoin="round"
            />
          </svg>
          <div
            style={{ backgroundColor: prefs.cursorColor }}
            className="ml-3 -mt-0.5 inline-flex items-center rounded-full px-2.5 py-0.5 text-[11px] font-semibold leading-tight text-white shadow-[0_3px_10px_rgba(0,0,0,0.2)] whitespace-nowrap"
          >
            {prefs.cursorName.trim() || 'Visitor'}
          </div>
        </div>
      )}

      {/* macOS-style Lock Screen */}
      {locked && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Lock screen"
          onClick={() => setLocked(false)}
          className="fixed inset-0 z-[10001] flex flex-col items-center justify-between py-20 px-6 bg-[#0B0D14]/62 backdrop-blur-2xl text-white cursor-pointer select-none"
        >
          <div className="text-center">
            <div className="text-[18px] font-medium text-white/80">{dateStr}</div>
            <div className="mt-1 text-[76px] sm:text-[96px] font-semibold tracking-tight leading-none tabular-nums">
              {timeStr}
            </div>
          </div>

          <div className="flex flex-col items-center gap-3">
            <img
              src="/assets/about/sakshi_polaroid.gif"
              alt="Portrait of Sakshi Bhardwaj, Product Design Leader"
              className="h-20 w-20 rounded-full object-cover object-top border-2 border-white/40 shadow-xl"
            />
            <div className="font-signature text-[30px] font-normal tracking-[-0.03em] leading-[1.15] pb-0.5 pr-1">Sakshi Bhardwaj</div>
            <div className="rounded-full bg-white/15 px-4 py-1.5 text-[12px] font-medium text-white/90 backdrop-blur-md border border-white/20">
              Click or press any key to unlock
            </div>
          </div>
        </div>
      )}
    </>
  );
}
