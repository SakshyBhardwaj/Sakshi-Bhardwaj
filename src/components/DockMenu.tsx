import {
  AppWindow,
  Download,
  FolderArchive,
  Inbox,
  MessageSquareHeart,
  MoreHorizontal,
  Music,
  Play,
  Search,
  Settings,
  Share2,
  Terminal,
} from 'lucide-react';
import { CSSProperties, ReactNode, useEffect, useMemo, useRef, useState } from 'react';
import { NavSectionId } from '../data/portfolioData';
import { printResumePdf } from '../lib/resumePdf';
import { useOs } from './os/OsContext';

interface DockMenuProps {
  activeSection: NavSectionId;
  onSelectSection: (section: NavSectionId) => void;
  onOpenMusic: () => void;
  onOpenChangelog: () => void;
  onOpenShare: () => void;
  onOpenPalette: () => void;
  onReplayIntro: () => void;
}

interface DockItem {
  id: string;
  label: string;
  icon: ReactNode;
  activeSectionId?: NavSectionId;
  hideOnNarrow?: boolean;
  dividerBefore?: boolean;
  href?: string;
  onClick?: () => void;
}

function FinderFolderIcon() {
  return (
    <svg viewBox="0 0 48 48" className="h-full w-full" aria-hidden="true">
      <defs>
        <linearGradient id="dock-folder-bg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#7C96FF" />
          <stop offset="100%" stopColor="#2650FF" />
        </linearGradient>
      </defs>
      <rect width="48" height="48" rx="12" fill="url(#dock-folder-bg)" />
      {/* Folder back tab */}
      <path
        d="M11 16.5C11 15.12 12.12 14 13.5 14H20.4C21.1 14 21.77 14.3 22.24 14.82L23.5 16.2H34.5C35.88 16.2 37 17.32 37 18.7V20.5H11V16.5Z"
        fill="#FFFFFF"
        fillOpacity="0.88"
      />
      {/* Folder body */}
      <rect x="11" y="19.5" width="26" height="15.5" rx="3" fill="#FFFFFF" />
      {/* Smile & eyes */}
      <circle cx="19.2" cy="25.6" r="1.4" fill="#2A54FF" />
      <circle cx="28.8" cy="25.6" r="1.4" fill="#2A54FF" />
      <path
        d="M19.5 29.3C20.8 31.2 22.3 32 24 32C25.7 32 27.2 31.2 28.5 29.3"
        fill="none"
        stroke="#2A54FF"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}

function NotesPencilIcon() {
  return (
    <svg viewBox="0 0 48 48" className="h-full w-full" aria-hidden="true">
      <rect
        x="0.75"
        y="0.75"
        width="46.5"
        height="46.5"
        rx="11.5"
        fill="#FFFFFF"
        stroke="#EAEAEA"
        strokeWidth="1.5"
      />
      <rect x="9" y="14" width="20" height="2.6" rx="1.3" fill="#DCDDE2" />
      <rect x="9" y="20" width="23" height="2.6" rx="1.3" fill="#DCDDE2" />
      <rect x="9" y="26" width="17" height="2.6" rx="1.3" fill="#DCDDE2" />
      <rect x="9" y="32" width="14" height="2.6" rx="1.3" fill="#DCDDE2" />
      {/* Blue pencil with yellow eraser */}
      <g transform="translate(32.5, 25.5) rotate(24)">
        <rect x="-2.1" y="-12" width="4.2" height="4.2" rx="1" fill="#F6C84C" />
        <rect x="-2.1" y="-8.2" width="4.2" height="16.5" fill="#1D4EFF" />
        <polygon points="-2.1,8.3 2.1,8.3 0,13.5" fill="#1D4EFF" />
      </g>
    </svg>
  );
}

function ReelPlayIcon() {
  return (
    <svg viewBox="0 0 48 48" className="h-full w-full" aria-hidden="true">
      <defs>
        <linearGradient id="dock-reel-bg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#35363B" />
          <stop offset="100%" stopColor="#141416" />
        </linearGradient>
      </defs>
      <rect width="48" height="48" rx="12" fill="url(#dock-reel-bg)" />
      {/* Film screen outline */}
      <rect
        x="10.5"
        y="14"
        width="27"
        height="20"
        rx="4"
        fill="none"
        stroke="#FFFFFF"
        strokeWidth="2.3"
      />
      {/* Top & bottom sprocket ticks */}
      {[15, 20.5, 26, 31.5].map((x) => (
        <g key={x}>
          <line x1={x} y1="11" x2={x} y2="13.5" stroke="#B8BAC2" strokeWidth="2.2" strokeLinecap="round" />
          <line x1={x} y1="34.5" x2={x} y2="37" stroke="#B8BAC2" strokeWidth="2.2" strokeLinecap="round" />
        </g>
      ))}
      {/* Play triangle */}
      <polygon points="21.5,19.5 29.5,24 21.5,28.5" fill="#FFFFFF" />
    </svg>
  );
}

function CalendarIcon({ monthLabel, dayLabel }: { monthLabel: string; dayLabel: string }) {
  return (
    <div className="h-full w-full rounded-[12px] bg-white border border-[#E5E5E5] overflow-hidden flex flex-col">
      <div className="h-[34%] bg-[#FF4D47] flex items-center justify-center">
        <span className="text-[8.5px] sm:text-[9px] font-bold tracking-[0.06em] text-white leading-none uppercase">
          {monthLabel}
        </span>
      </div>
      <div className="flex-1 flex items-center justify-center">
        <span className="text-[19px] sm:text-[21px] font-medium tracking-tight text-[#1A1A18] leading-none tabular-nums">
          {dayLabel}
        </span>
      </div>
    </div>
  );
}

function DocumentIcon() {
  return (
    <svg viewBox="0 0 48 48" className="h-full w-full" aria-hidden="true">
      <defs>
        <linearGradient id="dock-doc-bg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#CBE0FF" />
          <stop offset="100%" stopColor="#8EC0FF" />
        </linearGradient>
      </defs>
      <rect width="48" height="48" rx="12" fill="url(#dock-doc-bg)" />
      {/* White page with folded corner */}
      <path
        d="M14.5 11.5C14.5 10.4 15.4 9.5 16.5 9.5H27.8L34.5 16.2V36.5C34.5 37.6 33.6 38.5 32.5 38.5H16.5C15.4 38.5 14.5 37.6 14.5 36.5V11.5Z"
        fill="#FFFFFF"
      />
      <path d="M27.8 9.5V15C27.8 15.66 28.34 16.2 29 16.2H34.5L27.8 9.5Z" fill="#DCEAFF" />
      {/* Content marks */}
      <circle cx="20.5" cy="19.5" r="3.4" fill="#6F78FF" />
      <rect x="17.5" y="26.2" width="13" height="2" rx="1" fill="#C9D6EA" />
      <rect x="17.5" y="30.2" width="13" height="2" rx="1" fill="#C9D6EA" />
      <rect x="17.5" y="34.2" width="9" height="2" rx="1" fill="#C9D6EA" />
    </svg>
  );
}

function MailEnvelopeIcon() {
  return (
    <svg viewBox="0 0 48 48" className="h-full w-full" aria-hidden="true">
      <defs>
        <linearGradient id="dock-mail-bg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#72B1FF" />
          <stop offset="100%" stopColor="#3B8EFF" />
        </linearGradient>
      </defs>
      <rect width="48" height="48" rx="12" fill="url(#dock-mail-bg)" />
      <rect x="10.5" y="14.5" width="27" height="19" rx="3.2" fill="#FFFFFF" />
      <path
        d="M12.2 16.2L24 25.4L35.8 16.2"
        fill="none"
        stroke="#4B9BFF"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M12.2 31.6L19.4 24.4M35.8 31.6L28.6 24.4"
        fill="none"
        stroke="#C7E0FF"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
    </svg>
  );
}

function SpotifyMusicIcon() {
  return (
    <svg viewBox="0 0 48 48" className="h-full w-full" aria-hidden="true">
      <rect width="48" height="48" rx="12" fill="#0B0C0B" />
      <circle cx="24" cy="24" r="14.5" fill="#1ED760" />
      <path
        d="M16.2 19.8C21.3 18.2 27.6 18.5 32.1 21"
        fill="none"
        stroke="#0B0C0B"
        strokeWidth="2.6"
        strokeLinecap="round"
      />
      <path
        d="M17.4 24.3C21.8 23.1 26.8 23.3 30.8 25.4"
        fill="none"
        stroke="#0B0C0B"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      <path
        d="M18.6 28.6C22.2 27.7 26.1 27.9 29.4 29.5"
        fill="none"
        stroke="#0B0C0B"
        strokeWidth="1.9"
        strokeLinecap="round"
      />
    </svg>
  );
}

function SettingsGearIcon() {
  return (
    <svg viewBox="0 0 48 48" className="h-full w-full" aria-hidden="true">
      <defs>
        <linearGradient id="dock-gear-bg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#D3D5DB" />
          <stop offset="100%" stopColor="#90949C" />
        </linearGradient>
      </defs>
      <rect width="48" height="48" rx="12" fill="url(#dock-gear-bg)" />
      <g fill="#4B4F56">
        <circle cx="24" cy="24" r="10.2" />
        {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
          <rect
            key={deg}
            x="21.2"
            y="9.5"
            width="5.6"
            height="7"
            rx="1.6"
            transform={`rotate(${deg} 24 24)`}
          />
        ))}
      </g>
      <circle cx="24" cy="24" r="6" fill="#C4C7CE" />
      <circle cx="24" cy="24" r="3" fill="#4B4F56" />
    </svg>
  );
}

function ExperienceFrameIcon() {
  return (
    <div className="relative h-full w-full rounded-[12px] bg-white p-[4px] flex flex-col justify-between overflow-hidden border border-[#E6E6E6]">
      <span className="block text-[5.5px] sm:text-[6px] font-medium leading-none text-[#18A0FB] pl-[2px] tracking-[-0.01em] truncate">
        Experience
      </span>
      <div className="relative flex-1 mt-[2px] mx-[1.5px] mb-[1.5px] border-[1.2px] border-[#18A0FB] bg-white">
        {/* Corner resize handles matching attached Figma frame reference */}
        <span
          aria-hidden="true"
          className="absolute -left-[2.2px] -top-[2.2px] h-[4px] w-[4px] bg-white border-[1px] border-[#18A0FB] z-10"
        />
        <span
          aria-hidden="true"
          className="absolute -right-[2.2px] -top-[2.2px] h-[4px] w-[4px] bg-white border-[1px] border-[#18A0FB] z-10"
        />
        <span
          aria-hidden="true"
          className="absolute -left-[2.2px] -bottom-[2.2px] h-[4px] w-[4px] bg-white border-[1px] border-[#18A0FB] z-10"
        />
        <span
          aria-hidden="true"
          className="absolute -right-[2.2px] -bottom-[2.2px] h-[4px] w-[4px] bg-white border-[1px] border-[#18A0FB] z-10"
        />
        <div className="h-full w-full overflow-hidden flex items-center justify-center bg-white">
          <img
            src="/assets/aistudio/image_205aef54.png"
            alt=""
            draggable={false}
            className="h-full w-full object-cover scale-[1.55] object-[50%_54%] pointer-events-none select-none"
          />
        </div>
      </div>
    </div>
  );
}

function TrashBinIcon() {
  return (
    <svg viewBox="0 0 48 48" className="h-full w-full" aria-hidden="true">
      {/* Peeking yellow sticky note & tiny blue tab */}
      <path d="M21 12.5C20.2 9.5 23.5 8 25.5 10.5" fill="none" stroke="#2B72FF" strokeWidth="2.4" strokeLinecap="round" />
      <rect x="21.5" y="9" width="8.5" height="8" rx="1" transform="rotate(-12 25.7 13)" fill="#F9CE4D" />
      {/* Rim */}
      <rect x="11" y="13.5" width="26" height="3.2" rx="1.6" fill="#E6E7EC" stroke="#B7BAC4" strokeWidth="1" />
      {/* Tapered mesh body */}
      <path
        d="M12.5 16.7H35.5L32.8 39.2C32.6 40.6 31.4 41.6 30 41.6H18C16.6 41.6 15.4 40.6 15.2 39.2L12.5 16.7Z"
        fill="#F8F9FB"
        stroke="#B8BCC6"
        strokeWidth="1.3"
      />
      {/* Vertical mesh lines */}
      <line x1="17.8" y1="16.8" x2="19.3" y2="41.4" stroke="#D1D4DC" strokeWidth="1.1" />
      <line x1="24" y1="16.8" x2="24" y2="41.6" stroke="#D1D4DC" strokeWidth="1.1" />
      <line x1="30.2" y1="16.8" x2="28.7" y2="41.4" stroke="#D1D4DC" strokeWidth="1.1" />
      {/* Horizontal mesh lines */}
      <line x1="13.2" y1="22.8" x2="34.8" y2="22.8" stroke="#D7DAE2" strokeWidth="1.1" />
      <line x1="14" y1="29.2" x2="34" y2="29.2" stroke="#D7DAE2" strokeWidth="1.1" />
      <line x1="14.7" y1="35.6" x2="33.3" y2="35.6" stroke="#D7DAE2" strokeWidth="1.1" />
    </svg>
  );
}

export function DockMenu({
  activeSection,
  onSelectSection,
  onOpenMusic,
  onOpenChangelog,
  onOpenShare,
  onOpenPalette,
  onReplayIntro,
}: DockMenuProps) {
  const { prefs, windows, openWindow, focusWindow } = useOs();
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);
  const [hoveredMinId, setHoveredMinId] = useState<string | null>(null);
  const [binOpen, setBinOpen] = useState(false);
  const minimizedWindows = windows.filter((w) => w.minimized);
  const [isFinePointer, setIsFinePointer] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    return window.matchMedia?.('(pointer: fine)').matches ?? false;
  });
  const containerRef = useRef<HTMLDivElement>(null);

  const { monthLabel, dayLabel } = useMemo(() => {
    const now = new Date();
    return {
      monthLabel: now.toLocaleString('en-US', { month: 'short' }).toUpperCase(),
      dayLabel: String(now.getDate()),
    };
  }, []);

  useEffect(() => {
    if (!binOpen) return;
    const handleOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setBinOpen(false);
      }
    };
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setBinOpen(false);
    };
    window.addEventListener('mousedown', handleOutside);
    window.addEventListener('keydown', handleEsc);
    return () => {
      window.removeEventListener('mousedown', handleOutside);
      window.removeEventListener('keydown', handleEsc);
    };
  }, [binOpen]);

  const items: DockItem[] = [
    {
      id: 'home',
      label: 'Home',
      icon: <FinderFolderIcon />,
      activeSectionId: 'home',
      onClick: () => onSelectSection('home'),
    },
    {
      id: 'playground',
      label: 'Case Studies',
      icon: <DocumentIcon />,
      activeSectionId: 'playground',
      onClick: () => onSelectSection('playground'),
    },
    {
      id: 'experience-frame',
      label: 'Experience',
      icon: <ExperienceFrameIcon />,
      activeSectionId: 'experience',
      onClick: () => onSelectSection('experience'),
    },
    {
      id: 'about',
      label: 'About Me',
      icon: <NotesPencilIcon />,
      activeSectionId: 'about',
      onClick: () => onSelectSection('about'),
    },
    {
      id: 'lab',
      label: 'AI Playground',
      icon: <ReelPlayIcon />,
      activeSectionId: 'lab',
      onClick: () => onSelectSection('lab'),
    },
    {
      id: 'contact',
      label: 'Contact',
      icon: <MailEnvelopeIcon />,
      activeSectionId: 'contact',
      onClick: () => onSelectSection('contact'),
    },
    {
      id: 'calendar',
      label: 'Book a chat',
      icon: <CalendarIcon monthLabel={monthLabel} dayLabel={dayLabel} />,
      onClick: () => openWindow('calendar'),
    },
    {
      id: 'changelog',
      label: 'System Settings',
      icon: <SettingsGearIcon />,
      hideOnNarrow: true,
      onClick: () => openWindow('settings', { settingsTab: 'wallpaper' }),
    },
    {
      id: 'music',
      label: 'On Rotation',
      icon: <SpotifyMusicIcon />,
      hideOnNarrow: true,
      dividerBefore: true,
      onClick: onOpenMusic,
    },
    {
      id: 'bin',
      label: 'Trash',
      icon: <TrashBinIcon />,
      hideOnNarrow: true,
      onClick: () => openWindow('trash'),
    },
  ];

  const getScaleAndOffset = (idx: number) => {
    if (!isFinePointer || !prefs.dockMagnification || hoveredIdx === null) {
      return { scale: 1, translateY: 0 };
    }
    const dist = Math.abs(hoveredIdx - idx);
    if (dist === 0) return { scale: 1.28, translateY: -9 };
    if (dist === 1) return { scale: 1.14, translateY: -4 };
    if (dist === 2) return { scale: 1.05, translateY: -1 };
    return { scale: 1, translateY: 0 };
  };

  const iconPx = Math.round(46 * prefs.dockSize);

  return (
    <div
      ref={containerRef}
      className="fixed bottom-[max(0.75rem,env(safe-area-inset-bottom))] sm:bottom-4 left-1/2 -translate-x-1/2 z-40 max-w-[calc(100vw-12px)]"
    >
      {/* Extras Popover anchored cleanly above Trash / Mobile More icon */}
      {binOpen && (
        <div
          role="menu"
          className="animate-modal-enter absolute bottom-[calc(100%+12px)] right-1 w-[236px] max-w-[calc(100vw-24px)] max-h-[70dvh] overflow-y-auto rounded-2xl border border-[#DFD9CC] bg-[#FAF8F4]/95 p-2 shadow-[0_18px_40px_rgba(26,26,24,0.16)] backdrop-blur-2xl"
        >
          <div className="px-2.5 pt-1.5 pb-2 border-b border-[#1A1A18]/8">
            <div className="text-[12px] font-semibold text-[#1A1A18]">Extras &amp; Shortcuts</div>
            <div className="text-[11px] text-[#6B675E]">
              Only good design decisions left in here.
            </div>
          </div>
          <div className="pt-1.5 space-y-0.5">
            <button
              type="button"
              role="menuitem"
              onClick={() => {
                setBinOpen(false);
                printResumePdf();
              }}
              className="w-full flex items-center gap-2 rounded-lg px-2.5 py-2 text-[12px] font-medium text-[#2C2A25] hover:bg-[#2F5BFF] hover:text-white transition-colors"
            >
              <Download className="h-3.5 w-3.5 opacity-80" />
              <span>Download Resume (PDF)</span>
            </button>
            <button
              type="button"
              role="menuitem"
              onClick={() => {
                setBinOpen(false);
                openWindow('settings', { settingsTab: 'wallpaper' });
              }}
              className="sm:hidden w-full flex items-center gap-2 rounded-lg px-2.5 py-2 text-[12px] font-medium text-[#2C2A25] hover:bg-[#2F5BFF] hover:text-white transition-colors"
            >
              <Settings className="h-3.5 w-3.5 opacity-80" />
              <span>System Settings</span>
            </button>
            <button
              type="button"
              role="menuitem"
              onClick={() => {
                setBinOpen(false);
                openWindow('trash');
              }}
              className="sm:hidden w-full flex items-center gap-2 rounded-lg px-2.5 py-2 text-[12px] font-medium text-[#2C2A25] hover:bg-[#2F5BFF] hover:text-white transition-colors"
            >
              <FolderArchive className="h-3.5 w-3.5 opacity-80" />
              <span>Trash (Archived Files)</span>
            </button>
            <button
              type="button"
              role="menuitem"
              onClick={() => {
                setBinOpen(false);
                onOpenMusic();
              }}
              className="sm:hidden w-full flex items-center gap-2 rounded-lg px-2.5 py-2 text-[12px] font-medium text-[#2C2A25] hover:bg-[#2F5BFF] hover:text-white transition-colors"
            >
              <Music className="h-3.5 w-3.5 opacity-80" />
              <span>On Rotation (Spotify)</span>
            </button>
            <div className="my-1 border-t border-[#1A1A18]/8 sm:hidden" />
            <button
              type="button"
              role="menuitem"
              onClick={() => {
                setBinOpen(false);
                openWindow('guestbook');
              }}
              className="w-full flex items-center gap-2 rounded-lg px-2.5 py-2 text-[12px] font-medium text-[#2C2A25] hover:bg-[#2F5BFF] hover:text-white transition-colors"
            >
              <MessageSquareHeart className="h-3.5 w-3.5 opacity-80" />
              <span>Visitor guestbook</span>
            </button>
            <button
              type="button"
              role="menuitem"
              onClick={() => {
                setBinOpen(false);
                openWindow('inbox');
              }}
              className="w-full flex items-center gap-2 rounded-lg px-2.5 py-2 text-[12px] font-medium text-[#2C2A25] hover:bg-[#2F5BFF] hover:text-white transition-colors"
            >
              <Inbox className="h-3.5 w-3.5 opacity-80" />
              <span>Owner inbox</span>
            </button>
            <button
              type="button"
              role="menuitem"
              onClick={() => {
                setBinOpen(false);
                onOpenShare();
              }}
              className="w-full flex items-center gap-2 rounded-lg px-2.5 py-2 text-[12px] font-medium text-[#2C2A25] hover:bg-[#2F5BFF] hover:text-white transition-colors"
            >
              <Share2 className="h-3.5 w-3.5 opacity-80" />
              <span>Share my portfolio</span>
            </button>
            <button
              type="button"
              role="menuitem"
              onClick={() => {
                setBinOpen(false);
                onReplayIntro();
              }}
              className="w-full flex items-center gap-2 rounded-lg px-2.5 py-2 text-[12px] font-medium text-[#2C2A25] hover:bg-[#2F5BFF] hover:text-white transition-colors"
            >
              <Play className="h-3.5 w-3.5 opacity-80" />
              <span>Replay intro animation</span>
            </button>
            <button
              type="button"
              role="menuitem"
              onClick={() => {
                setBinOpen(false);
                onOpenChangelog();
              }}
              className="w-full flex items-center gap-2 rounded-lg px-2.5 py-2 text-[12px] font-medium text-[#2C2A25] hover:bg-[#2F5BFF] hover:text-white transition-colors"
            >
              <Terminal className="h-3.5 w-3.5 opacity-80" />
              <span>Release Notes (v16)</span>
            </button>
            <button
              type="button"
              role="menuitem"
              onClick={() => {
                setBinOpen(false);
                onOpenPalette();
              }}
              className="w-full flex items-center gap-2 rounded-lg px-2.5 py-2 text-[12px] font-medium text-[#2C2A25] hover:bg-[#2F5BFF] hover:text-white transition-colors"
            >
              <Search className="h-3.5 w-3.5 opacity-80" />
              <span>Quick jump (⌘K)</span>
            </button>
          </div>
        </div>
      )}

      <nav
        aria-label="Primary dock navigation"
        onMouseEnter={() => {
          setIsFinePointer(window.matchMedia?.('(pointer: fine)').matches ?? false);
        }}
        onMouseLeave={() => setHoveredIdx(null)}
        className="flex items-end gap-1 min-[400px]:gap-1.5 sm:gap-2.5 rounded-[26px] sm:rounded-[28px] border border-white/85 dark:border-white/15 bg-white/84 dark:bg-[#1A1C22]/80 px-2 sm:px-3.5 pt-2 pb-1.5 shadow-[0_12px_34px_rgba(26,26,24,0.12),inset_0_1px_0_rgba(255,255,255,0.95)] dark:shadow-[0_16px_42px_rgba(0,0,0,0.45)] backdrop-blur-2xl transition-colors"
      >
        {items.map((item, idx) => {
          const isActive = item.activeSectionId === activeSection;
          const { scale, translateY } = getScaleAndOffset(idx);
          const isHovered = hoveredIdx === idx;

          const baseIconPx = Math.min(56, Math.max(38, iconPx));
          const iconLiftPx = Math.round(baseIconPx * (scale - 1) + Math.abs(translateY));
          const tooltipBottomPx = baseIconPx + 8 + iconLiftPx + 12;

          const iconContent = (
            <>
              <span
                aria-hidden="true"
                style={{ bottom: `${tooltipBottomPx}px` }}
                className={`pointer-events-none hidden [@media(hover:hover)]:block absolute left-1/2 -translate-x-1/2 rounded-lg bg-[#1A1A18] dark:bg-white px-2.5 py-1 text-[11.5px] font-medium text-[#FAF8F4] dark:text-[#1A1A18] shadow-[0_6px_16px_rgba(0,0,0,0.2)] whitespace-nowrap transition-all duration-150 ${
                  isHovered ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-1.5'
                }`}
              >
                {item.label}
                <span
                  aria-hidden="true"
                  className="block absolute left-1/2 -bottom-[3px] h-2 w-2 -translate-x-1/2 rotate-45 bg-[#1A1A18] dark:bg-white"
                />
              </span>

              <span
                style={
                  {
                    '--dock-icon': `${baseIconPx}px`,
                    transform: `translate3d(0, ${translateY}px, 0) scale(${scale})`,
                    transformOrigin: 'bottom center',
                  } as CSSProperties
                }
                className={`flex h-[36px] w-[36px] min-[390px]:h-[41px] min-[390px]:w-[41px] sm:h-[var(--dock-icon)] sm:w-[var(--dock-icon)] items-center justify-center rounded-[11px] sm:rounded-[12px] overflow-hidden transition-transform duration-[180ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
                  item.id === 'bin' ? '' : 'shadow-[0_3px_10px_rgba(26,26,24,0.12)]'
                }`}
              >
                {item.icon}
              </span>

              <span
                aria-hidden="true"
                className={`mt-1 h-1 w-1 rounded-full bg-[#1A1A18]/65 dark:bg-white/80 transition-opacity duration-200 ${
                  isActive ? 'opacity-100' : 'opacity-0'
                }`}
              />
            </>
          );

          return (
            <div
              key={item.id}
              className={`relative items-center ${item.hideOnNarrow ? 'hidden sm:flex' : 'flex'}`}
            >
              {item.dividerBefore && (
                <div
                  aria-hidden="true"
                  className="mr-1 min-[400px]:mr-1.5 sm:mr-2.5 mb-2 h-7 sm:h-9 w-px bg-[#1A1A18]/15 dark:bg-white/18 shrink-0"
                />
              )}

              {item.href ? (
                <a
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  onMouseEnter={() => setHoveredIdx(idx)}
                  aria-label={item.label}
                  data-cursor={item.label}
                  className="relative flex flex-col items-center focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2F5BFF] rounded-[12px]"
                >
                  {iconContent}
                </a>
              ) : (
                <button
                  type="button"
                  onClick={item.onClick}
                  onMouseEnter={() => setHoveredIdx(idx)}
                  aria-label={item.label}
                  aria-current={isActive ? 'page' : undefined}
                  data-cursor={item.label}
                  className="relative flex flex-col items-center focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2F5BFF] rounded-[12px]"
                >
                  {iconContent}
                </button>
              )}
            </div>
          );
        })}
        {/* Mobile-only More button giving access to Settings, Share, Guestbook, Spotify, and Resume */}
        <div className="relative flex sm:hidden items-center">
          <div
            aria-hidden="true"
            className="mr-1 min-[400px]:mr-1.5 mb-2 h-7 w-px bg-[#1A1A18]/15 dark:bg-white/18 shrink-0"
          />
          <button
            type="button"
            onClick={() => setBinOpen((prev) => !prev)}
            aria-label="More options: Settings, Share, Guestbook, Resume"
            aria-expanded={binOpen}
            className="relative flex flex-col items-center focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2F5BFF] rounded-[12px]"
          >
            <span className="flex h-[36px] w-[36px] min-[390px]:h-[41px] min-[390px]:w-[41px] items-center justify-center rounded-[11px] bg-[#EFECE4] dark:bg-white/14 text-[#1A1A18] dark:text-white shadow-[0_3px_10px_rgba(26,26,24,0.12)]">
              <MoreHorizontal className="h-5 w-5" />
            </span>
            <span
              aria-hidden="true"
              className={`mt-1 h-1 w-1 rounded-full bg-[#1A1A18]/65 dark:bg-white/80 transition-opacity duration-200 ${
                binOpen ? 'opacity-100' : 'opacity-0'
              }`}
            />
          </button>
        </div>
        {/* Minimized window restore pills (desktop inline inside dock) */}
        {minimizedWindows.length > 0 && (
          <div className="hidden sm:flex items-end gap-1.5 pl-1 shrink-0">
            <div
              aria-hidden="true"
              className="mr-0.5 mb-2 h-9 w-px bg-[#1A1A18]/15 dark:bg-white/20 shrink-0"
            />
            {minimizedWindows.map((win) => {
              const baseIconPx = Math.min(56, Math.max(38, iconPx));
              const isMinHovered = hoveredMinId === win.id;
              return (
                <button
                  key={win.id}
                  type="button"
                  onClick={() => focusWindow(win.id)}
                  onMouseEnter={() => setHoveredMinId(win.id)}
                  onMouseLeave={() => setHoveredMinId(null)}
                  aria-label={`Restore ${win.title}`}
                  data-cursor={`Restore ${win.title}`}
                  className="relative flex flex-col items-center focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--os-accent)] rounded-[12px] animate-pill-slide"
                >
                  <span
                    aria-hidden="true"
                    style={{ bottom: `${baseIconPx + 20}px` }}
                    className={`pointer-events-none hidden [@media(hover:hover)]:block absolute left-1/2 -translate-x-1/2 rounded-lg bg-[#1A1A18] dark:bg-white px-2.5 py-1 text-[11.5px] font-medium text-[#FAF8F4] dark:text-[#1A1A18] shadow-[0_6px_16px_rgba(0,0,0,0.2)] whitespace-nowrap transition-all duration-150 ${
                      isMinHovered ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-1.5'
                    }`}
                  >
                    {win.title}
                    <span
                      aria-hidden="true"
                      className="block absolute left-1/2 -bottom-[3px] h-2 w-2 -translate-x-1/2 rotate-45 bg-[#1A1A18] dark:bg-white"
                    />
                  </span>
                  <span
                    style={{ width: `${baseIconPx}px`, height: `${baseIconPx}px` }}
                    className="flex flex-col items-center justify-center rounded-[12px] border border-black/10 dark:border-white/20 bg-white/95 dark:bg-[#2A2D36]/95 text-[#1A1A18] dark:text-white shadow-[0_3px_10px_rgba(26,26,24,0.14)] transition-transform duration-150 hover:-translate-y-1.5 hover:scale-110"
                  >
                    <AppWindow className="h-4 w-4 text-[var(--os-accent)]" />
                    <span className="mt-0.5 max-w-[34px] truncate text-[7px] font-semibold tracking-tight opacity-75">
                      {win.title.replace(/^_|\.txt$|\.pdf$/g, '')}
                    </span>
                  </span>
                  <span
                    aria-hidden="true"
                    className="mt-1 h-1 w-1 rounded-full bg-[var(--os-accent)]"
                  />
                </button>
              );
            })}
          </div>
        )}
      </nav>

      {/* Mobile minimized window restore pills floating cleanly above the dock */}
      {minimizedWindows.length > 0 && (
        <div className="sm:hidden absolute bottom-[calc(100%+8px)] left-1/2 -translate-x-1/2 flex max-w-[calc(100vw-24px)] items-center gap-1.5 overflow-x-auto px-1">
          {minimizedWindows.map((win) => (
            <button
              key={win.id}
              type="button"
              onClick={() => focusWindow(win.id)}
              aria-label={`Restore ${win.title}`}
              className="animate-pill-slide inline-flex items-center gap-1.5 rounded-full border border-black/10 dark:border-white/18 bg-white/92 dark:bg-[#1E2128]/92 px-3 py-1.5 text-[11.5px] font-medium text-[#1A1A18] dark:text-white shadow-md backdrop-blur-xl whitespace-nowrap shrink-0"
            >
              <AppWindow className="h-3.5 w-3.5 text-[var(--os-accent)] shrink-0" />
              <span className="max-w-[120px] truncate">{win.title}</span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
