import { useEffect, useRef, useState } from 'react';

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  rotation: number;
  vr: number;
  life: number;
  maxLife: number;
  color: string;
  kind: 'petal' | 'mote' | 'ripple';
}

const PETAL_COLORS = [
  'rgba(244, 152, 180, 0.78)', // soft blossom pink
  'rgba(237, 190, 143, 0.80)', // warm sunbeam amber
  'rgba(168, 203, 228, 0.78)', // sky blue
  'rgba(255, 250, 240, 0.85)', // cream petal
  'rgba(78, 103, 255, 0.55)',  // cobalt accent
];

interface CustomCursorProps {
  trailEnabled?: boolean;
}

export function CustomCursor({ trailEnabled = true }: CustomCursorProps) {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [cursorLabel, setCursorLabel] = useState<string>('');
  const [isPointerHover, setIsPointerHover] = useState(false);
  const [isPressed, setIsPressed] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const [isEnabled, setIsEnabled] = useState(false);

  useEffect(() => {
    const finePointer = window.matchMedia('(pointer: fine)').matches;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!finePointer || reducedMotion) {
      setIsEnabled(false);
      document.body.classList.remove('custom-cursor-enabled');
      return;
    }

    setIsEnabled(true);
    document.body.classList.add('custom-cursor-enabled');

    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d') ?? null;

    const resizeCanvas = () => {
      if (!canvas) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = window.innerWidth * dpr;
      canvas.height = window.innerHeight * dpr;
      canvas.style.width = `${window.innerWidth}px`;
      canvas.style.height = `${window.innerHeight}px`;
      if (ctx) {
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      }
    };
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    let mouseX = -100;
    let mouseY = -100;
    let ringX = -100;
    let ringY = -100;
    let lastTrailX = -100;
    let lastTrailY = -100;
    let rafId = 0;
    const particles: Particle[] = [];

    const spawnPetal = (x: number, y: number, burst = false) => {
      if (!trailEnabled) return;
      if (particles.length > 55) particles.shift();
      const angle = burst ? Math.random() * Math.PI * 2 : Math.random() * Math.PI * 2;
      const speed = burst ? 1.2 + Math.random() * 2.4 : 0.35 + Math.random() * 0.7;
      particles.push({
        x,
        y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - (burst ? 0.5 : 0.25),
        size: burst ? 4 + Math.random() * 4 : 3 + Math.random() * 3,
        rotation: Math.random() * Math.PI * 2,
        vr: (Math.random() - 0.5) * 0.08,
        life: 0,
        maxLife: burst ? 42 + Math.random() * 18 : 34 + Math.random() * 18,
        color: PETAL_COLORS[Math.floor(Math.random() * PETAL_COLORS.length)],
        kind: Math.random() > 0.38 ? 'petal' : 'mote',
      });
    };

    const spawnRipple = (x: number, y: number) => {
      particles.push({
        x,
        y,
        vx: 0,
        vy: 0,
        size: 6,
        rotation: 0,
        vr: 0,
        life: 0,
        maxLife: 24,
        color: 'rgba(47, 91, 255, 0.35)',
        kind: 'ripple',
      });
    };

    const handleMouseMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      setIsVisible(true);

      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0)`;
      }

      const dist = Math.hypot(mouseX - lastTrailX, mouseY - lastTrailY);
      if (dist > 26 && lastTrailX > 0) {
        spawnPetal(mouseX, mouseY, false);
        lastTrailX = mouseX;
        lastTrailY = mouseY;
      } else if (lastTrailX < 0) {
        lastTrailX = mouseX;
        lastTrailY = mouseY;
      }

      const target = e.target as HTMLElement | null;
      if (target) {
        const cursorEl = target.closest('[data-cursor]') as HTMLElement | null;
        const interactiveEl = target.closest('a, button, input, textarea, select, [role="button"]');
        const isTextInput = target.closest('input[type="text"], input[type="email"], textarea');

        if (isTextInput) {
          setCursorLabel('');
          setIsPointerHover(false);
        } else if (cursorEl) {
          setCursorLabel(cursorEl.getAttribute('data-cursor') || '');
          setIsPointerHover(true);
        } else if (interactiveEl) {
          setCursorLabel('');
          setIsPointerHover(true);
        } else {
          setCursorLabel('');
          setIsPointerHover(false);
        }
      }
    };

    const handleMouseDown = (e: MouseEvent) => {
      setIsPressed(true);
      spawnRipple(e.clientX, e.clientY);
      for (let i = 0; i < 5; i++) {
        spawnPetal(e.clientX, e.clientY, true);
      }
    };

    const handleMouseUp = () => {
      setIsPressed(false);
    };

    const handleMouseLeave = () => {
      setIsVisible(false);
    };

    const animate = () => {
      ringX += (mouseX - ringX) * 0.19;
      ringY += (mouseY - ringY) * 0.19;

      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ringX}px, ${ringY}px, 0)`;
      }

      if (ctx && canvas) {
        ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);

        for (let i = particles.length - 1; i >= 0; i--) {
          const p = particles[i];
          p.life += 1;
          if (p.life >= p.maxLife) {
            particles.splice(i, 1);
            continue;
          }

          const progress = p.life / p.maxLife;
          const alpha = 1 - progress;

          if (p.kind === 'ripple') {
            ctx.save();
            ctx.beginPath();
            ctx.arc(p.x, p.y, p.size + progress * 26, 0, Math.PI * 2);
            ctx.strokeStyle = `rgba(47, 91, 255, ${0.38 * alpha})`;
            ctx.lineWidth = 1.5;
            ctx.stroke();
            ctx.restore();
            continue;
          }

          p.x += p.vx;
          p.y += p.vy + 0.04;
          p.rotation += p.vr;

          ctx.save();
          ctx.translate(p.x, p.y);
          ctx.rotate(p.rotation);
          ctx.globalAlpha = alpha * 0.9;
          ctx.fillStyle = p.color;

          if (p.kind === 'petal') {
            ctx.beginPath();
            ctx.ellipse(0, 0, p.size, p.size * 0.56, 0, 0, Math.PI * 2);
            ctx.fill();
          } else {
            ctx.beginPath();
            ctx.arc(0, 0, p.size * 0.45, 0, Math.PI * 2);
            ctx.fill();
          }
          ctx.restore();
        }
      }

      rafId = requestAnimationFrame(animate);
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    window.addEventListener('mousedown', handleMouseDown);
    window.addEventListener('mouseup', handleMouseUp);
    document.addEventListener('mouseleave', handleMouseLeave);
    rafId = requestAnimationFrame(animate);

    return () => {
      document.body.classList.remove('custom-cursor-enabled');
      window.removeEventListener('resize', resizeCanvas);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mousedown', handleMouseDown);
      window.removeEventListener('mouseup', handleMouseUp);
      document.removeEventListener('mouseleave', handleMouseLeave);
      cancelAnimationFrame(rafId);
    };
  }, [trailEnabled]);

  if (!isEnabled) return null;

  const hasLabel = Boolean(cursorLabel);

  return (
    <>
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-[9990]"
      />
      {/* Spring-lagged outer ring or contextual label */}
      <div
        ref={ringRef}
        aria-hidden="true"
        className={`pointer-events-none fixed top-0 left-0 z-[9991] -translate-x-1/2 -translate-y-1/2 transition-[opacity] duration-150 ${
          isVisible ? 'opacity-100' : 'opacity-0'
        }`}
      >
        <div
          className={`flex items-center justify-center rounded-full transition-all duration-150 ease-out ${
            hasLabel
              ? 'h-9 px-3.5 bg-[#11251B] text-white shadow-lg border border-white/15'
              : isPointerHover
                ? 'h-10 w-10 border border-[#2F5BFF]/65 bg-[#2F5BFF]/10 backdrop-blur-[1px]'
                : 'h-8 w-8 border border-[#1A1A18]/30 bg-[#FAF8F4]/10'
          } ${isPressed ? 'scale-90' : 'scale-100'}`}
        >
          {hasLabel && (
            <span className="text-[11px] font-medium tracking-wide whitespace-nowrap">
              {cursorLabel}
            </span>
          )}
        </div>
      </div>

      {/* Crisp inner dot */}
      <div
        ref={dotRef}
        aria-hidden="true"
        className={`pointer-events-none fixed top-0 left-0 z-[9992] -translate-x-1/2 -translate-y-1/2 transition-opacity duration-150 ${
          isVisible && !hasLabel ? 'opacity-100' : 'opacity-0'
        }`}
      >
        <div
          className={`rounded-full transition-transform duration-150 ${
            isPointerHover
              ? 'h-1.5 w-1.5 bg-[#2F5BFF] scale-125'
              : 'h-2 w-2 bg-[#11251B]'
          } ${isPressed ? 'scale-75' : ''}`}
        />
      </div>
    </>
  );
}
