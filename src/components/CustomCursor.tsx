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
  paused?: boolean;
}

export function CustomCursor({ trailEnabled = true, paused = false }: CustomCursorProps) {
  const dotRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [isPointerHover, setIsPointerHover] = useState(false);
  const [isPressed, setIsPressed] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const [isEnabled, setIsEnabled] = useState(false);

  useEffect(() => {
    const finePointer = window.matchMedia('(pointer: fine)').matches;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!finePointer || reducedMotion || paused) {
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
      if (!trailEnabled) return;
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
        const interactiveEl = target.closest('a, button, input, textarea, select, [role="button"]');
        const isTextInput = target.closest('input[type="text"], input[type="email"], textarea');
        setIsPointerHover(Boolean(interactiveEl && !isTextInput));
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
  }, [trailEnabled, paused]);

  if (!isEnabled) return null;

  return (
    <>
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-[9990]"
      />
      {/* Crisp macOS-style arrow cursor matching the video */}
      <div
        ref={dotRef}
        aria-hidden="true"
        className={`pointer-events-none fixed top-0 left-0 z-[9992] transition-opacity duration-100 ${
          isVisible ? 'opacity-100' : 'opacity-0'
        }`}
      >
        <svg
          width="20"
          height="22"
          viewBox="0 0 20 22"
          fill="none"
          className={`block -ml-[2px] -mt-[2px] origin-[2px_2px] drop-shadow-[0_1.5px_2.5px_rgba(0,0,0,0.32)] transition-transform duration-100 ${
            isPressed ? 'scale-90' : isPointerHover ? 'scale-[1.06]' : 'scale-100'
          }`}
        >
          <path
            d="M2.5 2L16.2 11.4L9.7 12.2L12.7 18.6L10.3 19.7L7.4 13.3L2.5 17.6V2Z"
            fill="#111110"
            stroke="#FFFFFF"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
        </svg>
      </div>
    </>
  );
}
