import { Home, Image as ImageIcon, Search, Settings } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { CASE_STUDIES, CaseStudy, NavSectionId } from '../data/portfolioData';
import { useOs } from './os/OsContext';

interface MenuBarProps {
  onSelectSection: (section: NavSectionId) => void;
  onOpenCaseStudy: (study: CaseStudy) => void;
  onOpenPalette: () => void;
  onReplayIntro: () => void;
}

type MenuId = 'os' | 'file' | 'view' | 'window' | 'help';

interface MenuItem {
  label: string;
  shortcut?: string;
  disabled?: boolean;
  dividerBefore?: boolean;
  onClick?: () => void;
}

function formatClock(date: Date): string {
  return date.toLocaleString('en-US', {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
  });
}

export function MenuBar({
  onSelectSection,
  onOpenCaseStudy,
  onOpenPalette,
  onReplayIntro,
}: MenuBarProps) {
  const {
    prefs,
    updatePref,
    tidyIcons,
    windows,
    activeWindowId,
    openWindow,
    focusWindow,
    minimizeWindow,
    toggleZoomWindow,
    setLocked,
  } = useOs();

  const [openMenu, setOpenMenu] = useState<MenuId | null>(null);
  const [clockText, setClockText] = useState(() => formatClock(new Date()));
  const navRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const updateClock = () => setClockText(formatClock(new Date()));
    const interval = window.setInterval(updateClock, 30000);
    return () => window.clearInterval(interval);
  }, []);

  useEffect(() => {
    if (!openMenu) return;
    const handleOutside = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setOpenMenu(null);
      }
    };
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpenMenu(null);
    };
    window.addEventListener('mousedown', handleOutside);
    window.addEventListener('keydown', handleEsc);
    return () => {
      window.removeEventListener('mousedown', handleOutside);
      window.removeEventListener('keydown', handleEsc);
    };
  }, [openMenu]);

  const hasActiveWindow = Boolean(activeWindowId);

  const windowItems: MenuItem[] = [
    {
      label: 'Minimize',
      shortcut: '⌘M',
      disabled: !hasActiveWindow,
      onClick: () => minimizeWindow(),
    },
    {
      label: 'Zoom',
      disabled: !hasActiveWindow,
      onClick: () => toggleZoomWindow(),
    },
    ...(windows.length > 0
      ? windows.map((w, idx) => ({
          label: w.minimized ? `${w.title} (minimized)` : w.title,
          dividerBefore: idx === 0,
          onClick: () => focusWindow(w.id),
        }))
      : [
          {
            label: 'No open windows',
            disabled: true,
            dividerBefore: true,
          },
        ]),
  ];

  const menus: Record<MenuId, { label: string; items: MenuItem[] }> = {
    os: {
      label: 'Sakshi OS',
      items: [
        { label: 'About Sakshi OS', onClick: () => openWindow('about-os') },
        { label: 'Résumé...', dividerBefore: true, onClick: () => openWindow('resume') },
        {
          label: 'Book an intro chat...',
          onClick: () =>
            openWindow('mail', {
              mailSubject: 'Intro chat with Sakshi',
              mailBody: "Hi Sakshi,\n\nI'd love to book a quick intro chat about ",
            }),
        },
        { label: 'Lock screen', dividerBefore: true, onClick: () => setLocked(true) },
        { label: 'Replay intro', onClick: onReplayIntro },
      ],
    },
    file: {
      label: 'File',
      items: [
        {
          label: 'Open Work folder',
          shortcut: '⌘O',
          onClick: () => onSelectSection('playground'),
        },
        {
          label: 'New message to Sakshi',
          shortcut: '⌘N',
          onClick: () => openWindow('mail'),
        },
        ...CASE_STUDIES.map((study, idx) => ({
          label: study.isLocked ? `${study.title} — NDA` : `${study.title}`,
          dividerBefore: idx === 0,
          onClick: () => onOpenCaseStudy(study),
        })),
        {
          label: 'Download résumé',
          dividerBefore: true,
          onClick: () => openWindow('resume'),
        },
      ],
    },
    view: {
      label: 'View',
      items: [
        {
          label: 'Settings...',
          onClick: () => openWindow('settings', { settingsTab: 'wallpaper' }),
        },
        {
          label: 'Desktop background...',
          onClick: () => openWindow('settings', { settingsTab: 'wallpaper' }),
        },
        {
          label: prefs.darkMode ? 'Toggle light mode' : 'Toggle dark mode',
          onClick: () => updatePref('darkMode', !prefs.darkMode),
        },
        {
          label: 'Search...',
          shortcut: '⌘K',
          onClick: onOpenPalette,
        },
        {
          label: 'Tidy up desktop icons',
          dividerBefore: true,
          onClick: tidyIcons,
        },
      ],
    },
    window: {
      label: 'Window',
      items: windowItems,
    },
    help: {
      label: 'Help',
      items: [
        { label: 'How to use this site', onClick: () => openWindow('help') },
        { label: '60-second summary', onClick: () => openWindow('summary') },
        { label: 'Email Sakshi', onClick: () => openWindow('mail') },
      ],
    },
  };

  return (
    <header
      ref={navRef}
      className="fixed inset-x-0 top-0 z-40 flex h-9 items-center justify-between bg-white/55 dark:bg-[#121316]/72 border-b border-black/6 dark:border-white/10 px-3 sm:px-4 backdrop-blur-xl transition-colors"
    >
      {/* Left: Home + Sakshi OS + File / View / Window / Help */}
      <div className="flex items-center gap-0.5 sm:gap-1 min-w-0">
        <button
          type="button"
          onClick={() => {
            setOpenMenu(null);
            onSelectSection('home');
          }}
          aria-label="Go to homepage"
          title="Home"
          data-cursor="Home"
          className="inline-flex items-center justify-center rounded-md p-1.5 mr-0.5 text-[#141413] dark:text-white hover:bg-black/6 dark:hover:bg-white/10 transition-colors shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--os-accent)]"
        >
          <Home className="h-3.5 w-3.5 stroke-[2.2]" aria-hidden="true" />
        </button>

        {(Object.keys(menus) as MenuId[]).map((id) => {
          const menu = menus[id];
          const isOpen = openMenu === id;
          const isOs = id === 'os';
          const hideOnTiny = id === 'file' || id === 'view' || id === 'window';

          return (
            <div
              key={id}
              className={`relative ${hideOnTiny ? 'hidden sm:block' : 'block'}`}
            >
              <button
                type="button"
                aria-haspopup="menu"
                aria-expanded={isOpen}
                onClick={() => setOpenMenu((prev) => (prev === id ? null : id))}
                onMouseEnter={() => {
                  if (openMenu) setOpenMenu(id);
                }}
                className={`inline-flex items-center gap-1.5 rounded-md px-2 sm:px-2.5 py-1 text-[12px] leading-none transition-colors whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--os-accent)] ${
                  isOs ? 'font-bold text-[#141413] dark:text-white mr-0.5' : 'font-medium text-[#1F1E1C] dark:text-white/88'
                } ${
                  isOpen
                    ? 'bg-black/10 dark:bg-white/18'
                    : 'hover:bg-black/6 dark:hover:bg-white/10'
                }`}
              >
                {isOs && <Settings className="h-3.5 w-3.5 stroke-[2.2]" aria-hidden="true" />}
                <span>{menu.label}</span>
              </button>

              {isOpen && (
                <div
                  role="menu"
                  className="animate-modal-enter absolute left-0 top-[calc(100%+4px)] min-w-[218px] rounded-[14px] border border-black/8 dark:border-white/14 bg-[#FFFBF1]/95 dark:bg-[#1E2026]/95 p-1.5 shadow-[0_16px_38px_rgba(0,0,0,0.16)] backdrop-blur-2xl"
                >
                  {menu.items.map((item) => (
                    <div key={item.label}>
                      {item.dividerBefore && (
                        <div className="my-1.5 h-px bg-black/10 dark:bg-white/12 mx-2" />
                      )}
                      <button
                        type="button"
                        role="menuitem"
                        disabled={item.disabled}
                        onClick={() => {
                          if (item.disabled || !item.onClick) return;
                          setOpenMenu(null);
                          item.onClick();
                        }}
                        className={`w-full flex items-center justify-between gap-4 rounded-lg px-2.5 py-1.5 text-left text-[12.5px] leading-snug transition-colors whitespace-nowrap ${
                          item.disabled
                            ? 'text-[#8C8981] dark:text-white/35 cursor-default'
                            : 'text-[#1A1A18] dark:text-white/92 hover:bg-[var(--os-accent)] hover:text-white cursor-pointer'
                        }`}
                      >
                        <span className="truncate">{item.label}</span>
                        {item.shortcut && (
                          <span className="font-mono text-[11px] opacity-65 shrink-0">
                            {item.shortcut}
                          </span>
                        )}
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Right: Wallpaper settings, Search, Live Date & Time */}
      <div className="flex items-center gap-1 sm:gap-2 shrink-0 text-[#1A1A18] dark:text-white/88">
        <button
          type="button"
          onClick={() => openWindow('settings', { settingsTab: 'wallpaper' })}
          aria-label="Desktop wallpaper & settings"
          title="Wallpaper & Settings"
          data-cursor="Settings"
          className="rounded-md p-1.5 hover:bg-black/6 dark:hover:bg-white/10 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--os-accent)]"
        >
          <ImageIcon className="h-3.5 w-3.5" />
        </button>

        <button
          type="button"
          onClick={onOpenPalette}
          aria-label="Search (Cmd+K)"
          title="Search (⌘K)"
          data-cursor="Search"
          className="rounded-md p-1.5 hover:bg-black/6 dark:hover:bg-white/10 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--os-accent)]"
        >
          <Search className="h-3.5 w-3.5" />
        </button>

        <span className="hidden sm:inline text-[12px] font-medium tabular-nums whitespace-nowrap pl-0.5">
          {clockText}
        </span>
      </div>
    </header>
  );
}
