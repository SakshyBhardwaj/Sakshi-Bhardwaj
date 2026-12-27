import {
  FileText,
  Image as ImageIcon,
  LayoutGrid,
  Lock,
  MessageSquareHeart,
  Moon,
  StickyNote,
  Sun,
} from 'lucide-react';
import { useEffect, useState } from 'react';
import { useOs } from './OsContext';

export function DesktopContextMenu({ enabled }: { enabled: boolean }) {
  const { prefs, updatePref, tidyIcons, openWindow, setLocked } = useOs();
  const [menu, setMenu] = useState<{ x: number; y: number } | null>(null);

  useEffect(() => {
    if (!enabled) {
      setMenu(null);
      return;
    }

    const handleContextMenu = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      // Ignore right-clicks inside inputs, textareas, links, windows, menus, or dock
      if (
        target?.closest(
          'input, textarea, select, a, button, [role="menu"], [role="dialog"], header, nav, .os-window-chrome, .os-sticky-note',
        )
      ) {
        return;
      }
      e.preventDefault();
      const menuW = 228;
      const menuH = 290;
      const x = Math.min(e.clientX, Math.max(12, window.innerWidth - menuW - 12));
      const y = Math.min(e.clientY, Math.max(44, window.innerHeight - menuH - 12));
      setMenu({ x, y });
    };

    const close = () => setMenu(null);
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenu(null);
    };

    window.addEventListener('contextmenu', handleContextMenu);
    window.addEventListener('mousedown', close);
    window.addEventListener('scroll', close, true);
    window.addEventListener('keydown', handleEsc);
    return () => {
      window.removeEventListener('contextmenu', handleContextMenu);
      window.removeEventListener('mousedown', close);
      window.removeEventListener('scroll', close, true);
      window.removeEventListener('keydown', handleEsc);
    };
  }, [enabled]);

  if (!menu) return null;

  const actions = [
    {
      label: 'Change wallpaper…',
      icon: ImageIcon,
      onClick: () => openWindow('settings', { settingsTab: 'wallpaper' }),
    },
    {
      label: 'Tidy up icons',
      icon: LayoutGrid,
      onClick: tidyIcons,
    },
    {
      label: prefs.darkMode ? 'Switch to light mode' : 'Switch to dark mode',
      icon: prefs.darkMode ? Sun : Moon,
      onClick: () => updatePref('darkMode', !prefs.darkMode),
    },
    {
      dividerBefore: true,
      label: prefs.showStickyNote ? 'Hide sticky note' : 'Show sticky note',
      icon: StickyNote,
      onClick: () => updatePref('showStickyNote', !prefs.showStickyNote),
    },
    {
      label: 'Visitor guestbook…',
      icon: MessageSquareHeart,
      onClick: () => openWindow('guestbook'),
    },
    {
      label: '60-second summary',
      icon: FileText,
      onClick: () => openWindow('summary'),
    },
    {
      dividerBefore: true,
      label: 'Lock screen',
      icon: Lock,
      onClick: () => setLocked(true),
    },
  ];

  return (
    <div
      role="menu"
      style={{ left: `${menu.x}px`, top: `${menu.y}px` }}
      onMouseDown={(e) => e.stopPropagation()}
      onContextMenu={(e) => e.preventDefault()}
      className="animate-modal-enter fixed z-[90] w-[224px] rounded-[14px] border border-black/10 dark:border-white/14 bg-[#FFFBF2]/95 dark:bg-[#1E2026]/95 p-1.5 shadow-[0_18px_42px_rgba(0,0,0,0.2)] backdrop-blur-2xl"
    >
      {actions.map((item) => {
        const Icon = item.icon;
        return (
          <div key={item.label}>
            {item.dividerBefore && (
              <div className="my-1.5 h-px bg-black/10 dark:bg-white/12 mx-2" />
            )}
            <button
              type="button"
              role="menuitem"
              onClick={() => {
                setMenu(null);
                item.onClick();
              }}
              className="w-full flex items-center gap-2.5 rounded-lg px-2.5 py-1.5 text-left text-[12.5px] font-medium text-[#1A1A18] dark:text-white/92 hover:bg-[var(--os-accent)] hover:text-white transition-colors"
            >
              <Icon className="h-3.5 w-3.5 opacity-75 shrink-0" />
              <span className="truncate">{item.label}</span>
            </button>
          </div>
        );
      })}
    </div>
  );
}
