import { ChevronDown, ChevronUp, MessageSquareHeart, X } from 'lucide-react';
import { PointerEvent as ReactPointerEvent, useEffect, useRef, useState } from 'react';
import { useOs } from './OsContext';

type StickyColor = 'butter' | 'mint' | 'sky' | 'blush' | 'cream';

const STICKY_THEMES: Record<StickyColor, { header: string; body: string; border: string; dot: string }> = {
  butter: { header: '#F7E08A', body: '#FFF5CC', border: '#E8CF72', dot: '#F0CE4E' },
  mint: { header: '#C8EDD5', body: '#EAF8EF', border: '#AEE0C1', dot: '#86CFA2' },
  sky: { header: '#C9DFFA', body: '#ECF4FF', border: '#ACCBF1', dot: '#84B5F2' },
  blush: { header: '#F8CED6', body: '#FDEFF2', border: '#EAB4BF', dot: '#EB9FB0' },
  cream: { header: '#EFE9DB', body: '#FCF9F1', border: '#DFD6C3', dot: '#D9CDB2' },
};

const STORAGE_KEY = 'sakshi_os_sticky_v1';

interface StickyState {
  text: string;
  color: StickyColor;
  collapsed: boolean;
  x: number | null;
  y: number | null;
}

const DEFAULT_STICKY: StickyState = {
  text: 'Welcome to Sakshi OS ✨\n• Right-click the desktop for quick actions\n• Drag or resize any window\n• Pin a note in the Guestbook below!',
  color: 'butter',
  collapsed: false,
  x: null,
  y: null,
};

export function StickyNoteWidget({ visible }: { visible: boolean }) {
  const { prefs, updatePref, openWindow } = useOs();
  const [state, setState] = useState<StickyState>(() => {
    if (typeof window === 'undefined') return DEFAULT_STICKY;
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (!raw) return DEFAULT_STICKY;
      return { ...DEFAULT_STICKY, ...JSON.parse(raw) };
    } catch {
      return DEFAULT_STICKY;
    }
  });

  const dragRef = useRef<{
    startX: number;
    startY: number;
    origX: number;
    origY: number;
  } | null>(null);
  const noteRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore quota errors
    }
  }, [state]);

  if (!visible || !prefs.showStickyNote) return null;

  const theme = STICKY_THEMES[state.color];

  const handlePointerDown = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (e.button !== 0) return;
    if ((e.target as HTMLElement).closest('button')) return;
    const rect = noteRef.current?.getBoundingClientRect();
    const origX = state.x ?? rect?.left ?? window.innerWidth - 260;
    const origY = state.y ?? rect?.top ?? window.innerHeight - 250;
    dragRef.current = { startX: e.clientX, startY: e.clientY, origX, origY };
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: ReactPointerEvent<HTMLDivElement>) => {
    const d = dragRef.current;
    if (!d) return;
    const w = 228;
    const h = state.collapsed ? 34 : 180;
    const nextX = Math.max(12, Math.min(window.innerWidth - w - 12, d.origX + (e.clientX - d.startX)));
    const nextY = Math.max(44, Math.min(window.innerHeight - h - 92, d.origY + (e.clientY - d.startY)));
    setState((prev) => ({ ...prev, x: nextX, y: nextY }));
  };

  const handlePointerUp = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (!dragRef.current) return;
    dragRef.current = null;
    try {
      e.currentTarget.releasePointerCapture(e.pointerId);
    } catch {
      // Ignore
    }
  };

  const posStyle =
    state.x !== null && state.y !== null
      ? { left: `${state.x}px`, top: `${state.y}px` }
      : { right: '28px', bottom: '104px' };

  return (
    <div
      ref={noteRef}
      style={{
        ...posStyle,
        backgroundColor: theme.body,
        borderColor: theme.border,
      }}
      className="os-sticky-note hidden lg:flex fixed z-[15] w-[228px] flex-col overflow-hidden rounded-[12px] border shadow-[0_14px_30px_rgba(26,26,24,0.14)] text-[#26231D]"
    >
      {/* Drag Handle Header */}
      <div
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        style={{ backgroundColor: theme.header }}
        className="flex h-7 items-center justify-between px-2.5 cursor-grab active:cursor-grabbing select-none"
      >
        <div className="flex items-center gap-1">
          {(Object.keys(STICKY_THEMES) as StickyColor[]).map((c) => (
            <button
              key={c}
              type="button"
              aria-label={`Set sticky note color to ${c}`}
              onClick={() => setState((prev) => ({ ...prev, color: c }))}
              style={{ backgroundColor: STICKY_THEMES[c].dot }}
              className={`h-2.5 w-2.5 rounded-full border border-black/20 transition-transform ${
                state.color === c ? 'scale-125' : 'opacity-70 hover:opacity-100'
              }`}
            />
          ))}
        </div>
        <div className="flex items-center gap-0.5">
          <button
            type="button"
            aria-label={state.collapsed ? 'Expand sticky note' : 'Collapse sticky note'}
            onClick={() => setState((prev) => ({ ...prev, collapsed: !prev.collapsed }))}
            className="rounded p-0.5 hover:bg-black/10 transition-colors"
          >
            {state.collapsed ? (
              <ChevronUp className="h-3 w-3" />
            ) : (
              <ChevronDown className="h-3 w-3" />
            )}
          </button>
          <button
            type="button"
            aria-label="Hide sticky note"
            onClick={() => updatePref('showStickyNote', false)}
            className="rounded p-0.5 hover:bg-black/10 transition-colors"
          >
            <X className="h-3 w-3" />
          </button>
        </div>
      </div>

      {/* Editable Note Body */}
      {!state.collapsed && (
        <div className="p-2.5 flex flex-col gap-2">
          <textarea
            value={state.text}
            onChange={(e) => setState((prev) => ({ ...prev, text: e.target.value.slice(0, 400) }))}
            aria-label="Desktop sticky note"
            rows={5}
            placeholder="Jot down a note…"
            className="w-full resize-none bg-transparent text-[11.5px] leading-relaxed text-[#2D2A23] placeholder:text-[#7D7563] focus:outline-none"
          />
          <div className="flex items-center justify-between pt-1.5 border-t border-black/8">
            <span className="text-[10px] font-medium text-[#6B6454]">Saved locally</span>
            <button
              type="button"
              onClick={() => openWindow('guestbook')}
              className="inline-flex items-center gap-1 text-[10.5px] font-semibold text-[#1A1A18] hover:text-[#2F5BFF] transition-colors"
            >
              <MessageSquareHeart className="h-3 w-3" />
              <span>Guestbook</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
