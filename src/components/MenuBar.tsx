import { Check, Copy, Home, Search } from './Icons';
import { useEffect, useRef, useState } from 'react';
import { CASE_STUDIES, CaseStudy, NavSectionId } from '../data/portfolioData';
import { PUBLIC_CONTACT_EMAIL } from '../lib/contactConstants';
import { useOs } from './os/OsContext';

interface MenuBarProps {
  activeSectionLabel?: string;
  onSelectSection: (section: NavSectionId) => void;
  onOpenCaseStudy: (study: CaseStudy) => void;
  onOpenPalette: () => void;
  onReplayIntro: () => void;
  onNotify?: (msg: string) => void;
}

type MenuId = 'os' | 'file' | 'view' | 'window' | 'help';

interface MenuItem {
  label: string;
  shortcut?: string;
  disabled?: boolean;
  dividerBefore?: boolean;
  onClick?: () => void;
}

export function MenuBar({
  activeSectionLabel,
  onSelectSection,
  onOpenCaseStudy,
  onOpenPalette,
  onReplayIntro,
  onNotify,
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
  const [emailCopied, setEmailCopied] = useState(false);
  const navRef = useRef<HTMLElement>(null);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PUBLIC_CONTACT_EMAIL);
      setEmailCopied(true);
      onNotify?.(`Copied ${PUBLIC_CONTACT_EMAIL}`);
      window.setTimeout(() => setEmailCopied(false), 2000);
    } catch {
      onNotify?.(PUBLIC_CONTACT_EMAIL);
    }
  };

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
  const activeWindowTitle = activeWindowId
    ? windows.find((w) => w.id === activeWindowId)?.title
    : undefined;
  const liveBarTitle = activeWindowTitle ?? activeSectionLabel;

  const handleMinimizeAction = () => {
    if (hasActiveWindow) {
      minimizeWindow();
      return;
    }
    onSelectSection('home');
    onNotify?.('Returned to desktop home');
  };

  const handleZoomAction = () => {
    if (hasActiveWindow) {
      toggleZoomWindow();
      return;
    }
    if (typeof document !== 'undefined') {
      if (document.fullscreenElement) {
        document.exitFullscreen?.().catch(() => {
          onNotify?.('Could not exit fullscreen');
        });
      } else if (document.documentElement.requestFullscreen) {
        document.documentElement.requestFullscreen().catch(() => {
          onNotify?.('Open a window to zoom it');
        });
      } else {
        onNotify?.('Open a window to zoom it');
      }
    }
  };

  const quickOpenWindows: MenuItem[] = [
    { label: 'Visitor Guestbook', dividerBefore: true, onClick: () => openWindow('guestbook') },
  ];

  const activeWindowEntry = activeWindowId
    ? windows.find((w) => w.id === activeWindowId)
    : undefined;

  const windowItems: MenuItem[] = [
    {
      label: hasActiveWindow ? 'Minimize' : 'Minimize to Desktop',
      shortcut: '⌘M',
      onClick: handleMinimizeAction,
    },
    {
      label: hasActiveWindow
        ? activeWindowEntry?.zoomed
          ? 'Exit Zoom'
          : 'Zoom'
        : 'Toggle Fullscreen',
      onClick: handleZoomAction,
    },
    ...(windows.length > 0
      ? [
          ...windows.map((w, idx) => ({
            label: w.minimized ? `${w.title} (minimized)` : w.title,
            dividerBefore: idx === 0,
            onClick: () => focusWindow(w.id),
          })),
          ...quickOpenWindows
            .filter((q) => {
              const targetTitle = q.label;
              return !windows.some(
                (w) => w.title.toLowerCase() === targetTitle.toLowerCase()
                  || (targetTitle === 'Résumé' && w.id === 'resume'),
              );
            })
            .map((q, idx) => ({
              ...q,
              dividerBefore: idx === 0,
            })),
        ]
      : quickOpenWindows),
  ];

  const osMenuLabel =
    liveBarTitle && liveBarTitle !== 'Home' ? liveBarTitle : 'Sakshi OS';

  const menus: Record<MenuId, { label: string; items: MenuItem[] }> = {
    os: {
      label: osMenuLabel,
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
        { label: 'Visitor guestbook...', dividerBefore: true, onClick: () => openWindow('guestbook') },
        {
          label: prefs.showStickyNote ? 'Hide sticky note' : 'Show sticky note',
          onClick: () => updatePref('showStickyNote', !prefs.showStickyNote),
        },
        { label: 'Email Sakshi', dividerBefore: true, onClick: () => openWindow('mail') },
      ],
    },
  };

  return (
    <header
      ref={navRef}
      className="fixed inset-x-0 top-0 z-40 flex h-9 items-center justify-between gap-2 bg-white/62 dark:bg-[#121316]/76 border-b border-black/6 dark:border-white/10 px-2.5 sm:px-4 pl-[max(0.625rem,env(safe-area-inset-left))] pr-[max(0.625rem,env(safe-area-inset-right))] backdrop-blur-xl transition-colors"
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
                <span className={isOs ? 'max-w-[150px] sm:max-w-[200px] truncate' : ''}>
                  {menu.label}
                </span>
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

      {/* Right: Copy Email, LinkedIn, Search, Timezone */}
      <div className="flex items-center gap-1 sm:gap-2 shrink-0 text-[#1A1A18] dark:text-white/88">
        <button
          type="button"
          onClick={() => void handleCopyEmail()}
          aria-label={`Copy email (${PUBLIC_CONTACT_EMAIL})`}
          title={`Copy ${PUBLIC_CONTACT_EMAIL}`}
          data-cursor="Copy email"
          className="inline-flex items-center gap-1 rounded-md px-1.5 py-1.5 text-[11.5px] font-medium hover:bg-black/6 dark:hover:bg-white/10 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--os-accent)]"
        >
          {emailCopied ? (
            <Check className="h-3.5 w-3.5 text-[#16A34A]" />
          ) : (
            <Copy className="h-3.5 w-3.5" />
          )}
          <span className="hidden lg:inline">{emailCopied ? 'Copied' : 'Email'}</span>
        </button>

        <a
          href="https://www.linkedin.com/in/sakshi-bhardwaj/"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Connect with Sakshi Bhardwaj on LinkedIn"
          title="LinkedIn"
          data-cursor="LinkedIn"
          className="inline-flex items-center gap-1.5 rounded-md px-1.5 py-1.5 text-[11.5px] font-medium text-[#111110] dark:text-white hover:bg-black/6 dark:hover:bg-white/10 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--os-accent)]"
        >
          <svg
            viewBox="0 0 24 24"
            className="h-3.5 w-3.5 fill-current shrink-0"
            aria-hidden="true"
          >
            <path d="M19 3A2 2 0 0 1 21 5V19A2 2 0 0 1 19 21H5A2 2 0 0 1 3 19V5A2 2 0 0 1 5 3H19ZM8.34 10.1H5.67V18.33H8.34V10.1ZM7 5.67A1.55 1.55 0 1 0 7 8.77A1.55 1.55 0 1 0 7 5.67ZM18.33 13.4C18.33 10.95 17 9.81 15.17 9.81C13.73 9.81 13.08 10.6 12.71 11.16V10.1H10.05C10.09 10.85 10.05 18.33 10.05 18.33H12.71V13.73C12.71 13.48 12.73 13.23 12.8 13.05C13 12.55 13.46 12.04 14.23 12.04C15.23 12.04 15.67 12.81 15.67 13.94V18.33H18.33V13.4Z" />
          </svg>
          <span className="hidden lg:inline">LinkedIn</span>
        </a>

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
          India GMT+5:30
        </span>
      </div>
    </header>
  );
}
