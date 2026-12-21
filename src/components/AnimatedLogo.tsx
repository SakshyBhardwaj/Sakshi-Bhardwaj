interface AnimatedLogoProps {
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

const SIZE_CLASSES: Record<NonNullable<AnimatedLogoProps['size']>, string> = {
  sm: 'h-8 w-8',
  md: 'h-10 w-10',
  lg: 'h-16 w-16',
};

export function AnimatedLogo({ size = 'md', className = '' }: AnimatedLogoProps) {
  return (
    <span
      className={`relative inline-flex ${SIZE_CLASSES[size]} shrink-0 items-end justify-center transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-110 ${className}`}
      aria-hidden="true"
    >
      <div className="flower-stem h-full w-full flex items-end justify-center">
        <svg viewBox="0 0 44 48" fill="none" className="h-full w-full overflow-visible">
          {/* Tiny grass blades */}
          <path d="M18 46 Q14 39 11 35" stroke="#7A8F62" strokeWidth="2" strokeLinecap="round" />
          <path d="M25 46 Q29 40 32 36" stroke="#7A8F62" strokeWidth="2" strokeLinecap="round" />

          {/* Curved sage stem */}
          <path d="M22 46 Q21 34 22 21" stroke="#6E8254" strokeWidth="2.4" strokeLinecap="round" />

          {/* Two plump leaves */}
          <path d="M21.5 34 Q13 31 12 25 Q18 26 21.5 31" fill="#8EA66F" />
          <path d="M22.2 31 Q30 28 31 23 Q25 24 22.2 28" fill="#7D965E" />

          {/* Swaying 5-petal pink blossom head */}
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
    </span>
  );
}
