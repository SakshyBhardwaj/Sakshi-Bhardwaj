import { createContext, ReactNode, useCallback, useContext, useEffect, useRef, useState } from 'react';
import { WallpaperId } from './wallpapers';

export type OsWindowId =
  | 'about-os'
  | 'about-txt'
  | 'resume'
  | 'mail'
  | 'settings'
  | 'summary'
  | 'help'
  | 'guestbook'
  | 'inbox'
  | 'calendar'
  | 'trash';

export type SettingsTabId = 'wallpaper' | 'appearance' | 'dock' | 'playground';

export interface OsPreferences {
  wallpaper: WallpaperId;
  customWallpaper: string | null;
  darkMode: boolean;
  accentColor: string;
  dockSize: number; // 0.82 to 1.18
  dockMagnification: boolean;
  showIconLabels: boolean;
  layoutGrid: boolean;
  multiplayerCursor: boolean;
  cursorName: string;
  cursorColor: string;
  nightShift: boolean;
  showStickyNote: boolean;
}

const DEFAULT_PREFS: OsPreferences = {
  wallpaper: 'aurora',
  customWallpaper: null,
  darkMode: false,
  accentColor: '#2F5BFF',
  dockSize: 1,
  dockMagnification: true,
  showIconLabels: true,
  layoutGrid: false,
  multiplayerCursor: true,
  cursorName: 'You',
  cursorColor: '#7B61FF',
  nightShift: false,
  showStickyNote: true,
};

const STORAGE_KEY = 'sakshi_os_prefs_v1';
const CURSOR_DEFAULT_MIGRATED_KEY = 'sakshi_os_cursor_default_you_v1';

export interface OpenWindowEntry {
  id: OsWindowId;
  title: string;
  minimized: boolean;
  zoomed: boolean;
  offsetX: number;
  offsetY: number;
  width?: number;
  height?: number;
  zOrder: number;
  closing?: boolean;
  minimizing?: boolean;
}

const WINDOW_TITLES: Record<OsWindowId, string> = {
  'about-os': 'About Sakshi OS',
  'about-txt': '_about_me.txt',
  resume: 'résumé.pdf',
  mail: 'New Message',
  settings: 'System Settings',
  summary: '60-second summary',
  help: 'How to use this site',
  guestbook: 'Visitor Guestbook',
  inbox: 'Owner Inbox',
  calendar: 'Calendar',
  trash: 'Trash',
};

interface OsContextValue {
  prefs: OsPreferences;
  updatePref: <K extends keyof OsPreferences>(key: K, value: OsPreferences[K]) => void;
  tidyTick: number;
  tidyIcons: () => void;
  windows: OpenWindowEntry[];
  activeWindowId: OsWindowId | null;
  settingsTab: SettingsTabId;
  setSettingsTab: (tab: SettingsTabId) => void;
  openWindow: (id: OsWindowId, opts?: { settingsTab?: SettingsTabId; mailSubject?: string; mailBody?: string }) => void;
  closeWindow: (id: OsWindowId) => void;
  focusWindow: (id: OsWindowId) => void;
  minimizeWindow: (id?: OsWindowId) => void;
  toggleZoomWindow: (id?: OsWindowId) => void;
  moveWindow: (id: OsWindowId, offsetX: number, offsetY: number) => void;
  resizeWindow: (id: OsWindowId, width: number, height: number) => void;
  mailDraft: { subject: string; body: string };
  setMailDraft: (draft: { subject: string; body: string }) => void;
  locked: boolean;
  setLocked: (locked: boolean) => void;
}

const OsContext = createContext<OsContextValue | null>(null);

export function OsProvider({
  children,
  onNotify,
}: {
  children: ReactNode;
  onNotify: (msg: string) => void;
}) {
  const [prefs, setPrefs] = useState<OsPreferences>(() => {
    if (typeof window === 'undefined') return DEFAULT_PREFS;
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      const migrated = window.localStorage.getItem(CURSOR_DEFAULT_MIGRATED_KEY) === '1';
      if (!raw) {
        window.localStorage.setItem(CURSOR_DEFAULT_MIGRATED_KEY, '1');
        return DEFAULT_PREFS;
      }
      const parsed = { ...DEFAULT_PREFS, ...JSON.parse(raw) } as OsPreferences;
      if (!migrated) {
        parsed.multiplayerCursor = true;
        if (!parsed.cursorName || parsed.cursorName === 'Visitor') {
          parsed.cursorName = 'You';
        }
        window.localStorage.setItem(CURSOR_DEFAULT_MIGRATED_KEY, '1');
      }
      return parsed;
    } catch {
      return DEFAULT_PREFS;
    }
  });

  const [tidyTick, setTidyTick] = useState(0);
  const [windows, setWindows] = useState<OpenWindowEntry[]>([]);
  const [activeWindowId, setActiveWindowId] = useState<OsWindowId | null>(null);
  const zRef = useRef(1);
  const [settingsTab, setSettingsTab] = useState<SettingsTabId>('wallpaper');
  const [mailDraft, setMailDraft] = useState({
    subject: "Let's talk about a design role",
    body: "Hi Sakshi,\n\nI came across your portfolio and ",
  });
  const [locked, setLocked] = useState(false);

  // Persist prefs & sync document theme classes + CSS accent var
  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(prefs));
    } catch {
      // Ignore quota errors (e.g. huge custom wallpaper)
    }
    const root = document.documentElement;
    root.classList.toggle('dark', prefs.darkMode);
    root.style.setProperty('--os-accent', prefs.accentColor);
  }, [prefs]);

  const updatePref = useCallback(
    <K extends keyof OsPreferences>(key: K, value: OsPreferences[K]) => {
      setPrefs((prev) => ({ ...prev, [key]: value }));
    },
    [],
  );

  const tidyIcons = useCallback(() => {
    setTidyTick((t) => t + 1);
    onNotify('Desktop tidied!');
  }, [onNotify]);

  const openWindow = useCallback(
    (
      id: OsWindowId,
      opts?: { settingsTab?: SettingsTabId; mailSubject?: string; mailBody?: string },
    ) => {
      if (opts?.settingsTab) setSettingsTab(opts.settingsTab);
      if (opts?.mailSubject || opts?.mailBody) {
        setMailDraft({
          subject: opts.mailSubject ?? "Let's talk about a design role",
          body: opts.mailBody ?? 'Hi Sakshi,\n\n',
        });
      }
      const nextZ = ++zRef.current;
      setWindows((prev) => {
        const exists = prev.find((w) => w.id === id);
        if (exists) {
          return prev.map((w) =>
            w.id === id
              ? { ...w, minimized: false, minimizing: false, closing: false, zOrder: nextZ }
              : w,
          );
        }
        const visibleCount = prev.filter((w) => !w.minimized && !w.closing).length;
        const step = visibleCount % 5;
        const cascadeX = step === 0 ? 0 : (step % 2 === 1 ? 1 : -1) * Math.ceil(step / 2) * 28;
        const cascadeY = step * 22;
        return [
          ...prev,
          {
            id,
            title: WINDOW_TITLES[id],
            minimized: false,
            zoomed: false,
            offsetX: cascadeX,
            offsetY: cascadeY,
            zOrder: nextZ,
          },
        ];
      });
      setActiveWindowId(id);
    },
    [],
  );

  const closeWindow = useCallback((id: OsWindowId) => {
    setWindows((prev) => {
      const target = prev.find((w) => w.id === id);
      if (!target || target.closing) return prev;
      const marked = prev.map((w) => (w.id === id ? { ...w, closing: true } : w));
      setActiveWindowId((curr) => {
        if (curr !== id) return curr;
        const visible = marked
          .filter((w) => !w.minimized && !w.closing && !w.minimizing)
          .sort((a, b) => b.zOrder - a.zOrder);
        return visible.length > 0 ? visible[0].id : null;
      });
      return marked;
    });
    window.setTimeout(() => {
      setWindows((prev) => prev.filter((w) => !(w.id === id && w.closing)));
    }, 180);
  }, []);

  const focusWindow = useCallback((id: OsWindowId) => {
    const nextZ = ++zRef.current;
    setWindows((prev) =>
      prev.map((w) =>
        w.id === id
          ? { ...w, minimized: false, minimizing: false, closing: false, zOrder: nextZ }
          : w,
      ),
    );
    setActiveWindowId(id);
  }, []);

  const minimizeWindow = useCallback(
    (targetId?: OsWindowId) => {
      const id = targetId ?? activeWindowId;
      if (!id) return;
      setWindows((prev) => {
        const target = prev.find((w) => w.id === id);
        if (!target || target.minimized || target.minimizing) return prev;
        const marked = prev.map((w) => (w.id === id ? { ...w, minimizing: true } : w));
        setActiveWindowId((curr) => {
          if (curr !== id) return curr;
          const visible = marked
            .filter((w) => !w.minimized && !w.closing && !w.minimizing)
            .sort((a, b) => b.zOrder - a.zOrder);
          return visible.length > 0 ? visible[0].id : null;
        });
        return marked;
      });
      window.setTimeout(() => {
        setWindows((prev) =>
          prev.map((w) =>
            w.id === id && w.minimizing ? { ...w, minimized: true, minimizing: false } : w,
          ),
        );
      }, 210);
    },
    [activeWindowId],
  );

  const toggleZoomWindow = useCallback(
    (targetId?: OsWindowId) => {
      const id = targetId ?? activeWindowId;
      if (!id) return;
      const nextZ = ++zRef.current;
      setWindows((prev) =>
        prev.map((w) =>
          w.id === id
            ? { ...w, zoomed: !w.zoomed, minimized: false, minimizing: false, zOrder: nextZ }
            : w,
        ),
      );
      setActiveWindowId(id);
    },
    [activeWindowId],
  );

  const moveWindow = useCallback((id: OsWindowId, offsetX: number, offsetY: number) => {
    setWindows((prev) =>
      prev.map((w) => (w.id === id ? { ...w, offsetX, offsetY } : w)),
    );
  }, []);

  const resizeWindow = useCallback((id: OsWindowId, width: number, height: number) => {
    setWindows((prev) =>
      prev.map((w) => (w.id === id ? { ...w, width, height } : w)),
    );
  }, []);

  return (
    <OsContext.Provider
      value={{
        prefs,
        updatePref,
        tidyTick,
        tidyIcons,
        windows,
        activeWindowId,
        settingsTab,
        setSettingsTab,
        openWindow,
        closeWindow,
        focusWindow,
        minimizeWindow,
        toggleZoomWindow,
        moveWindow,
        resizeWindow,
        mailDraft,
        setMailDraft,
        locked,
        setLocked,
      }}
    >
      {children}
    </OsContext.Provider>
  );
}

export function useOs() {
  const ctx = useContext(OsContext);
  if (!ctx) throw new Error('useOs must be used inside OsProvider');
  return ctx;
}
