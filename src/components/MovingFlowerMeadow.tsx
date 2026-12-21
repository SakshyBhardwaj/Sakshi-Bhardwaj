import { useEffect, useRef, useState } from 'react';

interface MeadowFlowerSpec {
  id: string;
  leftPercent: number;
  height: number;
  variant: 'daisy' | 'poppy' | 'cornflower' | 'buttercup' | 'clover';
  delayMs: number;
  durationMs: number;
}

const MEADOW_FLOWERS: MeadowFlowerSpec[] = [
  { id: 'f1', leftPercent: 3, height: 52, variant: 'daisy', delayMs: 0, durationMs: 4700 },
  { id: 'f2', leftPercent: 8.5, height: 42, variant: 'poppy', delayMs: -1200, durationMs: 5600 },
  { id: 'f3', leftPercent: 14.5, height: 34, variant: 'clover', delayMs: -2400, durationMs: 5100 },
  { id: 'f4', leftPercent: 21, height: 48, variant: 'cornflower', delayMs: -800, durationMs: 4900 },
  { id: 'f5', leftPercent: 29, height: 38, variant: 'buttercup', delayMs: -1900, durationMs: 5900 },
  { id: 'f6', leftPercent: 38, height: 45, variant: 'daisy', delayMs: -3100, durationMs: 5300 },
  { id: 'f7', leftPercent: 48, height: 34, variant: 'clover', delayMs: -500, durationMs: 6200 },
  { id: 'f8', leftPercent: 58, height: 46, variant: 'poppy', delayMs: -2200, durationMs: 4800 },
  { id: 'f9', leftPercent: 67, height: 50, variant: 'cornflower', delayMs: -1500, durationMs: 5500 },
  { id: 'f10', leftPercent: 76, height: 38, variant: 'buttercup', delayMs: -2800, durationMs: 5200 },
  { id: 'f11', leftPercent: 84, height: 52, variant: 'daisy', delayMs: -900, durationMs: 4600 },
  { id: 'f12', leftPercent: 91, height: 40, variant: 'poppy', delayMs: -3500, durationMs: 5800 },
  { id: 'f13', leftPercent: 96.5, height: 36, variant: 'clover', delayMs: -1700, durationMs: 5000 },
];

export function SidebarBloomingFlower() {
  const [bloomCount, setBloomCount] = useState(0);

  return (
    <button
      type="button"
      onClick={() => setBloomCount((c) => c + 1)}
      title="Give the meadow flower a gentle tap"
      data-cursor="Bloom"
      className="group relative mx-auto block h-11 w-11 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2F5BFF] rounded-full"
    >
      <div
        className="flower-stem h-full w-full flex items-end justify-center transition-transform duration-300 group-hover:scale-110"
        style={{ transform: bloomCount % 2 === 1 ? 'rotate(6deg)' : undefined }}
      >
        <svg viewBox="0 0 44 48" fill="none" className="h-11 w-11 overflow-visible">
          {/* Tiny grass blades */}
          <path d="M18 46 Q14 39 11 35" stroke="#7A8F62" strokeWidth="2" strokeLinecap="round" />
          <path d="M25 46 Q29 40 32 36" stroke="#7A8F62" strokeWidth="2" strokeLinecap="round" />
          {/* Stem */}
          <path d="M22 46 Q21 34 22 21" stroke="#6E8254" strokeWidth="2.4" strokeLinecap="round" />
          {/* Leaves */}
          <path d="M21.5 34 Q13 31 12 25 Q18 26 21.5 31" fill="#8EA66F" />
          <path d="M22.2 31 Q30 28 31 23 Q25 24 22.2 28" fill="#7D965E" />
          {/* Blossom head */}
          <g className="flower-head">
            <circle cx="22" cy="11.5" r="5" fill="#F29BC0" />
            <circle cx="29" cy="16" r="5" fill="#F5A7C8" />
            <circle cx="26.5" cy="23.5" r="5" fill="#EC8CB5" />
            <circle cx="17.5" cy="23.5" r="5" fill="#EC8CB5" />
            <circle cx="15" cy="16" r="5" fill="#F5A7C8" />
            <circle cx="22" cy="17.5" r="4.2" fill="#F6C85F" />
            <circle cx="21" cy="16.6" r="1.2" fill="#FFF7D6" />
          </g>
        </svg>
      </div>
      {bloomCount > 0 && (
        <span
          key={bloomCount}
          className="pointer-events-none absolute -top-2 left-1/2 -translate-x-1/2 text-[10px] font-medium text-[#D96B98] animate-ping"
          style={{ animationIterationCount: 1, animationDuration: '650ms' }}
        >
          ✿
        </span>
      )}
    </button>
  );
}

export function BottomFlowerMeadow() {
  const containerRef = useRef<HTMLDivElement>(null);
  const flowerRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion) return;

    const currentTilt = new Array(MEADOW_FLOWERS.length).fill(0);
    const targetTilt = new Array(MEADOW_FLOWERS.length).fill(0);
    let rafId = 0;

    const handleMouseMove = (e: MouseEvent) => {
      const container = containerRef.current;
      if (!container) return;

      const rect = container.getBoundingClientRect();
      const distFromBottom = window.innerHeight - e.clientY;

      // Apply wind-tilt force when cursor travels near the lower third of the viewport
      const verticalInfluence = Math.max(0, 1 - distFromBottom / 260);

      MEADOW_FLOWERS.forEach((flower, idx) => {
        if (verticalInfluence <= 0) {
          targetTilt[idx] = 0;
          return;
        }
        const flowerX = rect.left + (flower.leftPercent / 100) * rect.width;
        const dx = flowerX - e.clientX;
        const absDx = Math.abs(dx);
        if (absDx < 170) {
          const proximity = (1 - absDx / 170) * verticalInfluence;
          const direction = dx >= 0 ? 1 : -1;
          targetTilt[idx] = direction * proximity * 22;
        } else {
          targetTilt[idx] = 0;
        }
      });
    };

    const tick = () => {
      for (let i = 0; i < MEADOW_FLOWERS.length; i++) {
        currentTilt[i] += (targetTilt[i] - currentTilt[i]) * 0.12;
        const el = flowerRefs.current[i];
        if (el) {
          el.style.transform = `rotate(${currentTilt[i].toFixed(2)}deg)`;
        }
      }
      rafId = requestAnimationFrame(tick);
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    rafId = requestAnimationFrame(tick);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="pointer-events-none fixed bottom-0 left-0 lg:left-[248px] right-0 z-20 h-16 overflow-visible select-none"
    >
      {/* Subtle meadow ground whisper gradient */}
      <div className="absolute inset-x-0 bottom-0 h-8 bg-gradient-to-t from-[#EDE8DC]/60 via-[#FAF8F4]/25 to-transparent" />

      {/* Drifting sunlit petals */}
      <span
        className="petal-drift absolute bottom-7 left-[14%] h-1.5 w-2.5 rounded-full bg-[#F49CC0]/70"
        style={{ animationDelay: '0ms' }}
      />
      <span
        className="petal-drift absolute bottom-9 left-[46%] h-1.5 w-2 rounded-full bg-[#EDBE8F]/75"
        style={{ animationDelay: '3400ms' }}
      />
      <span
        className="petal-drift absolute bottom-6 left-[74%] h-1.5 w-2.5 rounded-full bg-[#9BB6FF]/65"
        style={{ animationDelay: '6100ms' }}
      />

      {/* Ambient floating pollen motes */}
      <span
        className="float-mote absolute bottom-10 left-[25%] h-1.5 w-1.5 rounded-full bg-[#E5B85B]/60"
        style={{ animationDelay: '600ms' }}
      />
      <span
        className="float-mote absolute bottom-12 left-[63%] h-1.5 w-1.5 rounded-full bg-[#F49CC0]/55"
        style={{ animationDelay: '2500ms' }}
      />

      {/* Swaying flowers along the bottom horizon */}
      {MEADOW_FLOWERS.map((flower, idx) => (
        <div
          key={flower.id}
          ref={(el) => {
            flowerRefs.current[idx] = el;
          }}
          style={{
            left: `${flower.leftPercent}%`,
            height: `${flower.height}px`,
            transformOrigin: 'bottom center',
          }}
          className="absolute bottom-0 -translate-x-1/2"
        >
          <div
            className="flower-stem h-full w-10 flex items-end justify-center"
            style={{
              animationDelay: `${flower.delayMs}ms`,
              animationDuration: `${flower.durationMs}ms`,
            }}
          >
            {flower.variant === 'daisy' && (
              <svg viewBox="0 0 40 56" fill="none" className="h-full w-full overflow-visible">
                <path d="M20 56 Q18 39 20 22" stroke="#6E7D52" strokeWidth="1.7" strokeLinecap="round" />
                <path d="M20 42 Q12 38 11 32" stroke="#6E7D52" strokeWidth="1.4" strokeLinecap="round" />
                <g className="flower-head">
                  <ellipse cx="20" cy="13" rx="2.8" ry="5.5" fill="#FFFFFF" stroke="#E5DFD2" strokeWidth="0.6" />
                  <ellipse cx="20" cy="25" rx="2.8" ry="5.5" fill="#FFFFFF" stroke="#E5DFD2" strokeWidth="0.6" />
                  <ellipse cx="14" cy="19" rx="5.5" ry="2.8" fill="#FFFFFF" stroke="#E5DFD2" strokeWidth="0.6" />
                  <ellipse cx="26" cy="19" rx="5.5" ry="2.8" fill="#FFFFFF" stroke="#E5DFD2" strokeWidth="0.6" />
                  <circle cx="20" cy="19" r="3.2" fill="#EBB44A" />
                </g>
              </svg>
            )}

            {flower.variant === 'poppy' && (
              <svg viewBox="0 0 40 48" fill="none" className="h-full w-full overflow-visible">
                <path d="M20 48 Q22 33 20 18" stroke="#6E7D52" strokeWidth="1.7" strokeLinecap="round" />
                <g className="flower-head" style={{ animationDelay: '-1800ms' }}>
                  <circle cx="15.5" cy="15.5" r="4.8" fill="#EE7A89" fillOpacity="0.92" />
                  <circle cx="24.5" cy="15.5" r="4.8" fill="#EE7A89" fillOpacity="0.92" />
                  <circle cx="20" cy="11" r="4.8" fill="#F592A0" fillOpacity="0.95" />
                  <circle cx="20" cy="19" r="4.2" fill="#E26A79" fillOpacity="0.92" />
                  <circle cx="20" cy="15.5" r="2.3" fill="#4B341F" />
                </g>
              </svg>
            )}

            {flower.variant === 'cornflower' && (
              <svg viewBox="0 0 40 52" fill="none" className="h-full w-full overflow-visible">
                <path d="M20 52 Q18 35 20 20" stroke="#657A54" strokeWidth="1.6" strokeLinecap="round" />
                <path d="M20 38 Q27 34 28 28" stroke="#657A54" strokeWidth="1.3" strokeLinecap="round" />
                <g className="flower-head" style={{ animationDelay: '-2600ms' }}>
                  <ellipse cx="20" cy="12" rx="2.6" ry="5" fill="#7189FF" />
                  <ellipse cx="20" cy="22" rx="2.6" ry="5" fill="#5B74F5" />
                  <ellipse cx="15" cy="17" rx="5" ry="2.6" fill="#8197FF" />
                  <ellipse cx="25" cy="17" rx="5" ry="2.6" fill="#8197FF" />
                  <circle cx="20" cy="17" r="2.6" fill="#FDF6DC" />
                </g>
              </svg>
            )}

            {flower.variant === 'buttercup' && (
              <svg viewBox="0 0 40 44" fill="none" className="h-full w-full overflow-visible">
                <path d="M20 44 Q21 31 20 17" stroke="#6D7D50" strokeWidth="1.5" strokeLinecap="round" />
                <g className="flower-head" style={{ animationDelay: '-900ms' }}>
                  <circle cx="16.5" cy="14.5" r="3.8" fill="#F2C75C" />
                  <circle cx="23.5" cy="14.5" r="3.8" fill="#F2C75C" />
                  <circle cx="20" cy="11" r="3.8" fill="#F7D57B" />
                  <circle cx="20" cy="17.5" r="3.6" fill="#E8B84A" />
                  <circle cx="20" cy="14.5" r="2" fill="#8A5E18" />
                </g>
              </svg>
            )}

            {flower.variant === 'clover' && (
              <svg viewBox="0 0 36 40" fill="none" className="h-full w-full overflow-visible">
                <path d="M18 40 Q16 28 18 16" stroke="#6E8254" strokeWidth="1.5" strokeLinecap="round" />
                <path d="M18 40 Q23 30 25 22" stroke="#859A68" strokeWidth="1.3" strokeLinecap="round" />
                <circle cx="18" cy="15" r="4.2" fill="#C4B5FD" fillOpacity="0.88" />
                <circle cx="18" cy="14" r="2.5" fill="#EDE9FE" />
              </svg>
            )}
          </div>
        </div>
      ))}
    </div>
  );
}
