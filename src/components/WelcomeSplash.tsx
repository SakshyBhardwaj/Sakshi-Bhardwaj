import { useEffect, useState } from 'react';

const SPLASH_SESSION_KEY = 'sakshi_splash_seen';

export function WelcomeSplash() {
  const [visible, setVisible] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return false;
    try {
      return window.sessionStorage.getItem(SPLASH_SESSION_KEY) !== '1';
    } catch {
      return true;
    }
  });
  const [exiting, setExiting] = useState(false);

  useEffect(() => {
    if (!visible) return;
    try {
      window.sessionStorage.setItem(SPLASH_SESSION_KEY, '1');
    } catch {
      // Ignore storage access errors in private browsing contexts
    }
    // Complete hand-sketched blossom draws in ~2.25s, then exits smoothly by ~2.75s
    const exitTimer = window.setTimeout(() => setExiting(true), 2300);
    const hideTimer = window.setTimeout(() => setVisible(false), 2750);

    return () => {
      window.clearTimeout(exitTimer);
      window.clearTimeout(hideTimer);
    };
  }, [visible]);

  if (!visible) return null;

  const dismissNow = () => {
    setExiting(true);
    window.setTimeout(() => setVisible(false), 320);
  };

  // 5 rounded overlapping petals arranged identically to the brand flower logo
  // scaled around (90, 74) inside the 180×210 sketch canvas
  const petals = [
    { cx: 90, cy: 48, fill: '#F29BC0', delayStroke: 780, delayWash: 1120 },
    { cx: 120, cy: 67, fill: '#F5A7C8', delayStroke: 920, delayWash: 1250 },
    { cx: 109, cy: 99, fill: '#EC8CB5', delayStroke: 1060, delayWash: 1380 },
    { cx: 71, cy: 99, fill: '#EC8CB5', delayStroke: 1200, delayWash: 1510 },
    { cx: 60, cy: 67, fill: '#F5A7C8', delayStroke: 1340, delayWash: 1640 },
  ];

  return (
    <div
      role="presentation"
      onClick={dismissNow}
      className={`fixed inset-0 z-[100] flex flex-col items-center justify-center site-dot-canvas px-6 select-none cursor-pointer ${
        exiting ? 'animate-splash-exit pointer-events-none' : ''
      }`}
    >
      <div className="flex flex-col items-center text-center">
        {/* Hand-sketched 5-petal pink blossom matching the brand logo */}
        <svg
          viewBox="0 0 180 210"
          className="h-[190px] w-[164px] sm:h-[214px] sm:w-[184px] overflow-visible"
          fill="none"
          aria-hidden="true"
        >
          {/* Soft ground sketch stroke */}
          <path
            d="M52 192 Q90 186 128 192"
            pathLength="100"
            stroke="#231D1A"
            strokeOpacity="0.32"
            strokeWidth="1.4"
            strokeLinecap="round"
            className="sketch-stroke"
            style={{ animationDelay: '0ms', animationDuration: '400ms' }}
          />

          {/* Tiny left & right grass blades */}
          <path
            d="M73 190 Q57 166 45 151"
            pathLength="100"
            stroke="#7A8F62"
            strokeWidth="3.2"
            strokeLinecap="round"
            className="sketch-stroke"
            style={{ animationDelay: '220ms', animationDuration: '420ms' }}
          />
          <path
            d="M104 190 Q121 168 134 153"
            pathLength="100"
            stroke="#7A8F62"
            strokeWidth="3.2"
            strokeLinecap="round"
            className="sketch-stroke"
            style={{ animationDelay: '300ms', animationDuration: '420ms' }}
          />

          {/* Main hand-drawn curved sage stem */}
          <path
            d="M90 190 Q86 142 90 88"
            pathLength="100"
            stroke="#6E8254"
            strokeWidth="4.2"
            strokeLinecap="round"
            className="sketch-stroke"
            style={{ animationDelay: '100ms', animationDuration: '580ms' }}
          />
          {/* Fine ink contour accent along stem */}
          <path
            d="M90 190 Q86 142 90 88"
            pathLength="100"
            stroke="#231D1A"
            strokeOpacity="0.4"
            strokeWidth="1.3"
            strokeLinecap="round"
            className="sketch-stroke"
            style={{ animationDelay: '160ms', animationDuration: '580ms' }}
          />

          {/* Left leaf watercolor wash */}
          <path
            d="M88 145 Q54 133 49 108 Q74 112 88 133 Z"
            fill="#8EA66F"
            className="sketch-wash"
            style={{ animationDelay: '820ms' }}
          />
          {/* Left leaf hand-drawn ink outline */}
          <path
            d="M88 145 Q54 133 49 108 Q74 112 88 133 Z"
            pathLength="100"
            stroke="#231D1A"
            strokeOpacity="0.72"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="sketch-stroke"
            style={{ animationDelay: '460ms', animationDuration: '460ms' }}
          />

          {/* Right leaf watercolor wash */}
          <path
            d="M91 132 Q123 120 128 99 Q103 103 91 120 Z"
            fill="#7D965E"
            className="sketch-wash"
            style={{ animationDelay: '960ms' }}
          />
          {/* Right leaf hand-drawn ink outline */}
          <path
            d="M91 132 Q123 120 128 99 Q103 103 91 120 Z"
            pathLength="100"
            stroke="#231D1A"
            strokeOpacity="0.72"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="sketch-stroke"
            style={{ animationDelay: '580ms', animationDuration: '460ms' }}
          />

          {/* Soft pink watercolor petal washes drawn sequentially */}
          {petals.map((p) => (
            <circle
              key={`wash-${p.cx}-${p.cy}`}
              cx={p.cx}
              cy={p.cy}
              r="21.5"
              fill={p.fill}
              className="sketch-wash"
              style={{ animationDelay: `${p.delayWash}ms` }}
            />
          ))}

          {/* Hand-drawn ink outlines sketching around each rounded petal */}
          {petals.map((p) => (
            <circle
              key={`ink-${p.cx}-${p.cy}`}
              cx={p.cx}
              cy={p.cy}
              r="21.5"
              pathLength="100"
              stroke="#231D1A"
              strokeOpacity="0.65"
              strokeWidth="1.6"
              strokeLinecap="round"
              className="sketch-stroke"
              style={{
                animationDelay: `${p.delayStroke}ms`,
                animationDuration: '420ms',
              }}
            />
          ))}

          {/* Golden blossom center */}
          <circle
            cx="90"
            cy="74"
            r="18"
            fill="#F6C85F"
            stroke="#231D1A"
            strokeOpacity="0.68"
            strokeWidth="1.5"
            className="sketch-pop"
            style={{ animationDelay: '1660ms' }}
          />
          {/* Warm cream highlight dot */}
          <circle
            cx="85"
            cy="69"
            r="4.8"
            fill="#FFF7D6"
            className="sketch-pop"
            style={{ animationDelay: '1840ms' }}
          />
        </svg>

        <div
          className="animate-splash-rise mt-1 font-serif text-[32px] sm:text-[36px] font-semibold tracking-tight text-[#1A1A18] leading-tight"
          style={{ animationDelay: '350ms' }}
        >
          Sakshi Bhardwaj
        </div>
        <div
          className="animate-splash-rise mt-1 text-[11px] font-medium tracking-[0.2em] uppercase text-[#757168]"
          style={{ animationDelay: '520ms' }}
        >
          Product Design Leader
        </div>
      </div>
    </div>
  );
}
