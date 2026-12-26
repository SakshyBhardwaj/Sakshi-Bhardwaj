import { createContext, ReactNode, useCallback, useContext, useEffect, useState } from 'react';
import { WallpaperId } from './wallpapers';

export type OsWindowId =
  | 'about-os'
  | 'about-txt'
  | 'resume'
  | 'mail'
  | 'settings'
  | 'summary'
  | 'help';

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
  multiplayerCursor: false,
  cursorName: 'Visitor',
  cursorColor: '#7B61FF',
  nightShift: false,
};

const STORAGE_KEY = 'sakshi_os_prefs_v1';

export interface OpenWindowEntry {
  id: OsWindowId;
  title: string;
  minimized: boolean;
  zoomed: boolean;
}

const WINDOW_TITLES: Record<OsWindowId, string> = {
  'about-os': 'About Sakshi OS',
  'about-txt': '_about_me.txt',
  resume: 'résumé.pdf',
  mail: 'New Message',
  settings: 'System Settings',
  summary: '60-second summary',
  help: 'How to use this site',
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
      if (!raw) return DEFAULT_PREFS;
      return { ...DEFAULT_PREFS, ...JSON.parse(raw) };
    } catch {
      return DEFAULT_PREFS;
    }
  });

  const [tidyTick, setTidyTick] = useState(0);
  const [windows, setWindows] = useState<OpenWindowEntry[]>([]);
  const [activeWindowId, setActiveWindowId] = useState<OsWindowId | null>(null);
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
      setWindows((prev) => {
        const exists = prev.find((w) => w.id === id);
        if (exists) {
          return prev.map((w) => (w.id === id ? { ...w, minimized: false } : w));
        }
        return [...prev, { id, title: WINDOW_TITLES[id], minimized: false, zoomed: false }];
      });
      setActiveWindowId(id);
    },
    [],
  );

  const closeWindow = useCallback((id: OsWindowId) => {
    setWindows((prev) => {
      const next = prev.filter((w) => w.id !== id);
      setActiveWindowId((curr) => {
        if (curr !== id) return curr;
        const visible = next.filter((w) => !w.minimized);
        return visible.length > 0 ? visible[visible.length - 1].id : null;
      });
      return next;
    });
  }, []);

  const focusWindow = useCallback((id: OsWindowId) => {
    setWindows((prev) => prev.map((w) => (w.id === id ? { ...w, minimized: false } : w)));
    setActiveWindowId(id);
  }, []);

  const minimizeWindow = useCallback(
    (targetId?: OsWindowId) => {
      const id = targetId ?? activeWindowId;
      if (!id) return;
      setWindows((prev) => {
        const next = prev.map((w) => (w.id === id ? { ...w, minimized: true } : w));
        setActiveWindowId((curr) => {
          if (curr !== id) return curr;
          const visible = next.filter((w) => !w.minimized);
          return visible.length > 0 ? visible[visible.length - 1].id : null;
        });
        return next;
      });
    },
    [activeWindowId],
  );

  const toggleZoomWindow = useCallback(
    (targetId?: OsWindowId) => {
      const id = targetId ?? activeWindowId;
      if (!id) return;
      setWindows((prev) =>
        prev.map((w) => (w.id === id ? { ...w, zoomed: !w.zoomed, minimized: false } : w)),
      );
      setActiveWindowId(id);
    },
    [activeWindowId],
  );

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
