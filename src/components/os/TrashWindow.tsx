import {
  Clock,
  Eye,
  FileCode2,
  FileImage,
  FileText,
  LayoutGrid,
  List,
  Lock,
  Search,
  Sparkles,
  Trash2,
  X,
} from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { useOs } from './OsContext';

type ViewMode = 'icons' | 'list';

interface ArchivedFile {
  id: string;
  name: string;
  kind: string;
  size: string;
  archivedDate: string;
  reason: string;
  previewNote: string;
  iconBg: string;
  iconAccent: string;
  ext: string;
  kindIcon: 'fig' | 'img' | 'code' | 'doc';
}

const ARCHIVED_FILES: ArchivedFile[] = [
  {
    id: 'home-view-old',
    name: 'HomeView_old.tsx',
    kind: 'TypeScript Component',
    size: '9.4 KB',
    archivedDate: 'Dec 29, 2026',
    reason: 'Replaced by DesktopHomeView for the cleaner OS-style landing canvas.',
    previewNote: '// Earlier scrolling homepage layout kept safely for reference.',
    iconBg: '#E6EEFF',
    iconAccent: '#2F5BFF',
    ext: 'TSX',
    kindIcon: 'code',
  },
  {
    id: 'signature-font-tests',
    name: 'signature_font_v1.png',
    kind: 'PNG Image',
    size: '142 KB',
    archivedDate: 'Dec 29, 2026',
    reason: 'Tried Ms Madi, Snell Roundhand, La Belle Aurore, and Allison before choosing clean Plus Jakarta Sans.',
    previewNote: 'Visual comparison sheet of 4 script typefaces next to the hero headline.',
    iconBg: '#FBE8E0',
    iconAccent: '#C2410C',
    ext: 'PNG',
    kindIcon: 'img',
  },
  {
    id: 'hero-copy-draft',
    name: 'hero_copy_draft_04.txt',
    kind: 'Plain Text',
    size: '2.1 KB',
    archivedDate: 'Dec 28, 2026',
    reason: 'Unused headline alternatives before locking on “I design scalable products and lead teams that ship real impact.”',
    previewNote: 'v1: Building calm enterprise software\nv2: Systems, strategy & craft\nv4: Kept for future talks.',
    iconBg: '#F3EFE6',
    iconAccent: '#5D5A52',
    ext: 'TXT',
    kindIcon: 'doc',
  },
  {
    id: 'flower-meadow',
    name: 'MovingFlowerMeadow.tsx',
    kind: 'TypeScript Component',
    size: '6.8 KB',
    archivedDate: 'Dec 29, 2026',
    reason: 'Ambient animated meadow wallpaper experiment removed to keep the workspace focused.',
    previewNote: '// Experimental generative meadow canvas — preserved in archive.',
    iconBg: '#E3F4EB',
    iconAccent: '#116A47',
    ext: 'TSX',
    kindIcon: 'code',
  },
  {
    id: 'fennel-card-v2',
    name: 'fennel_card_v2.fig',
    kind: 'Figma Document',
    size: '4.1 MB',
    archivedDate: 'Dec 22, 2026',
    reason: 'Earlier horizontal peach card layout replaced with the animated widget preview stage.',
    previewNote: '18 frames · Original nutrition recommendation chips and meal safety cards.',
    iconBg: '#EFEAFE',
    iconAccent: '#6D28D9',
    ext: 'FIG',
    kindIcon: 'fig',
  },
  {
    id: 'experiments-canvas',
    name: 'DesignExperimentsCanvas.tsx',
    kind: 'TypeScript Component',
    size: '11.2 KB',
    archivedDate: 'Dec 29, 2026',
    reason: 'Early interactive sticky-canvas prototype superseded by CreativeLabView.',
    previewNote: '// Freeform drag-and-drop canvas draft archived without deleting history.',
    iconBg: '#E6EEFF',
    iconAccent: '#2F5BFF',
    ext: 'TSX',
    kindIcon: 'code',
  },
  {
    id: 'ryanair-upsell-audit',
    name: 'ryanair_dark_pattern_ref.png',
    kind: 'PNG Image',
    size: '820 KB',
    archivedDate: 'Dec 18, 2026',
    reason: 'Reference capture of competing upsell banners used while auditing the 14 heuristic issues.',
    previewNote: 'Annotated redlines highlighting €0.00 surprise fee alternatives.',
    iconBg: '#ECEAF9',
    iconAccent: '#4338CA',
    ext: 'PNG',
    kindIcon: 'img',
  },
  {
    id: 'dock-sequence-notes',
    name: 'dock_order_notes.md',
    kind: 'Markdown Note',
    size: '1.4 KB',
    archivedDate: 'Dec 28, 2026',
    reason: 'First 3 sketches of dock grouping before settling on Home → Case Studies → Experience → About → AI Lab → Contact → Calendar → Settings | Spotify → Trash.',
    previewNote: '# Dock Iterations\n- Draft A: Grouped by frequency\n- Draft B: Added Frame avatar\n- Final: Clean recruiter flow',
    iconBg: '#F3EFE6',
    iconAccent: '#5D5A52',
    ext: 'MD',
    kindIcon: 'doc',
  },
  {
    id: 'old-footer-links',
    name: 'old_hero_link_strip.txt',
    kind: 'Plain Text',
    size: '1.0 KB',
    archivedDate: 'Dec 28, 2026',
    reason: 'Removed underlined “Résumé · Email · LinkedIn” link row beneath the homepage hero for minimalism.',
    previewNote: 'Kept only in Trash so top bar LinkedIn + Copy Email + Experience PDF cover every action.',
    iconBg: '#F3EFE6',
    iconAccent: '#5D5A52',
    ext: 'TXT',
    kindIcon: 'doc',
  },
  {
    id: 'neo-grid-reject',
    name: 'neo_6col_grid_reject.fig',
    kind: 'Figma Document',
    size: '2.8 MB',
    archivedDate: 'Dec 14, 2026',
    reason: 'Dense 6-column intranet table rejected in favor of Neo’s calm role-adaptive bento launchpad.',
    previewNote: '9 frames · Showed too many links at once; bento reduced tool-switching overhead by 47%.',
    iconBg: '#E3F4EB',
    iconAccent: '#116A47',
    ext: 'FIG',
    kindIcon: 'fig',
  },
];

function MacFileBadge({
  file,
  size = 'lg',
}: {
  file: ArchivedFile;
  size?: 'sm' | 'lg';
}) {
  const Icon =
    file.kindIcon === 'img'
      ? FileImage
      : file.kindIcon === 'code'
        ? FileCode2
        : file.kindIcon === 'fig'
          ? Sparkles
          : FileText;

  if (size === 'sm') {
    return (
      <span
        style={{ backgroundColor: file.iconBg, color: file.iconAccent }}
        className="relative inline-flex h-7 w-7 items-center justify-center rounded-[7px] border border-black/8 shrink-0"
      >
        <Icon className="h-3.5 w-3.5" />
      </span>
    );
  }

  return (
    <div
      style={{ backgroundColor: file.iconBg, color: file.iconAccent }}
      className="relative mx-auto flex h-14 w-12 flex-col items-center justify-center rounded-[9px] border border-black/10 shadow-[0_2px_6px_rgba(0,0,0,0.08)]"
    >
      <span
        aria-hidden="true"
        className="absolute right-0 top-0 h-3 w-3 rounded-bl-[4px] bg-white/75 border-b border-l border-black/10"
      />
      <Icon className="h-5 w-5" />
      <span className="mt-1 font-mono text-[7.5px] font-bold tracking-[0.06em] opacity-85">
        {file.ext}
      </span>
      <span
        title="Locked — cannot be deleted"
        className="absolute -bottom-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-white dark:bg-[#23262F] border border-black/12 dark:border-white/20 text-[#6B675E] dark:text-white/75 shadow-xs"
      >
        <Lock className="h-2.5 w-2.5" />
      </span>
    </div>
  );
}

export function TrashWindow() {
  const { openWindow } = useOs();
  const [viewMode, setViewMode] = useState<ViewMode>('icons');
  const [query, setQuery] = useState('');
  const [selectedId, setSelectedId] = useState<string | null>(ARCHIVED_FILES[0].id);
  const [previewOpen, setPreviewOpen] = useState(false);

  const visibleFiles = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return ARCHIVED_FILES;
    return ARCHIVED_FILES.filter(
      (file) =>
        file.name.toLowerCase().includes(q) ||
        file.kind.toLowerCase().includes(q) ||
        file.reason.toLowerCase().includes(q),
    );
  }, [query]);

  const selectedFile = useMemo(
    () => ARCHIVED_FILES.find((f) => f.id === selectedId) ?? null,
    [selectedId],
  );

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (target && ['INPUT', 'TEXTAREA'].includes(target.tagName)) return;
      if (e.key === ' ' && selectedFile && !previewOpen) {
        e.preventDefault();
        setPreviewOpen(true);
      } else if (e.key === 'Escape' && previewOpen) {
        setPreviewOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedFile, previewOpen]);

  return (
    <div className="flex flex-col sm:flex-row bg-white dark:bg-[#181A20] text-[#1A1A18] dark:text-white min-h-[460px] sm:h-[520px] select-none">
      {/* macOS Finder Sidebar */}
      <aside className="hidden sm:flex w-[184px] shrink-0 border-r border-black/8 dark:border-white/10 bg-[#F3F2EE]/95 dark:bg-[#14161B] p-3 flex-col justify-between gap-4">
        <div className="space-y-4">
          <div>
            <div className="px-2 pb-1 text-[10px] font-semibold tracking-[0.06em] uppercase text-[#8A857C] dark:text-white/40">
              Locations
            </div>
            <div className="flex items-center justify-between gap-2 rounded-[7px] bg-black/10 dark:bg-white/14 px-2 py-1.5 text-[12px] font-medium text-[#1A1A18] dark:text-white">
              <span className="inline-flex items-center gap-2 min-w-0">
                <Trash2 className="h-3.5 w-3.5 shrink-0 opacity-75" />
                <span className="truncate">Trash</span>
              </span>
              <span className="text-[10.5px] tabular-nums opacity-55">
                {ARCHIVED_FILES.length}
              </span>
            </div>
          </div>

          <div>
            <div className="px-2 pb-1 text-[10px] font-semibold tracking-[0.06em] uppercase text-[#8A857C] dark:text-white/40">
              Quick Access
            </div>
            <ul className="space-y-0.5">
              <li>
                <button
                  type="button"
                  onClick={() => openWindow('resume')}
                  className="w-full flex items-center gap-2 rounded-[7px] px-2 py-1.5 text-[12px] font-medium text-[#4F4D46] dark:text-white/70 hover:bg-black/5 dark:hover:bg-white/8 transition-colors"
                >
                  <FileText className="h-3.5 w-3.5 shrink-0 opacity-75" />
                  <span className="truncate">résumé.pdf</span>
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => openWindow('guestbook')}
                  className="w-full flex items-center gap-2 rounded-[7px] px-2 py-1.5 text-[12px] font-medium text-[#4F4D46] dark:text-white/70 hover:bg-black/5 dark:hover:bg-white/8 transition-colors"
                >
                  <Clock className="h-3.5 w-3.5 shrink-0 opacity-75" />
                  <span className="truncate">Guestbook</span>
                </button>
              </li>
            </ul>
          </div>
        </div>

        <div className="flex items-center gap-1.5 rounded-lg bg-black/[0.04] dark:bg-white/[0.06] px-2.5 py-2 text-[10.5px] leading-snug text-[#6B675E] dark:text-white/55">
          <Lock className="h-3 w-3 shrink-0" />
          <span>Read-only</span>
        </div>
      </aside>

      {/* Main macOS Finder Content Area */}
      <div className="flex-1 min-w-0 flex flex-col overflow-hidden">
        {/* Finder Toolbar */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-black/8 dark:border-white/10 bg-[#FAF9F6] dark:bg-[#1C1F27] px-3.5 py-2 shrink-0">
          <div className="flex items-center gap-2 min-w-0">
            <span className="inline-flex items-center gap-1.5 text-[13px] font-semibold tracking-tight">
              <Trash2 className="h-3.5 w-3.5 text-[#6B675E] dark:text-white/60" />
              <span>Trash</span>
            </span>
            <span className="inline-flex items-center gap-1 rounded-full bg-black/[0.05] dark:bg-white/10 px-2 py-0.5 text-[10px] font-medium text-[#6B675E] dark:text-white/60">
              <Lock className="h-2.5 w-2.5" />
              <span>Protected</span>
            </span>
          </div>

          <div className="flex items-center gap-2">
            {/* Search input */}
            <div className="relative">
              <Search className="h-3 w-3 text-[#8A857C] absolute left-2.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search"
                aria-label="Search archived files in Trash"
                className="w-[120px] sm:w-[148px] rounded-[7px] border border-black/10 dark:border-white/12 bg-white dark:bg-black/25 pl-7 pr-2 py-1 text-[11.5px] text-[#1A1A18] dark:text-white placeholder:text-[#9A958B] focus:outline-none focus:ring-2 focus:ring-[var(--os-accent)]"
              />
            </div>

            {/* Icon / List segmented toggle */}
            <div
              role="group"
              aria-label="Trash view mode"
              className="inline-flex items-center rounded-[7px] border border-black/10 dark:border-white/12 bg-black/[0.04] dark:bg-white/8 p-0.5"
            >
              <button
                type="button"
                onClick={() => setViewMode('icons')}
                aria-label="Icon view"
                aria-pressed={viewMode === 'icons'}
                className={`rounded-[5px] p-1 transition-colors ${
                  viewMode === 'icons'
                    ? 'bg-white dark:bg-[#2E323D] text-[#1A1A18] dark:text-white shadow-xs'
                    : 'text-[#6B675E] dark:text-white/55'
                }`}
              >
                <LayoutGrid className="h-3.5 w-3.5" />
              </button>
              <button
                type="button"
                onClick={() => setViewMode('list')}
                aria-label="List view"
                aria-pressed={viewMode === 'list'}
                className={`rounded-[5px] p-1 transition-colors ${
                  viewMode === 'list'
                    ? 'bg-white dark:bg-[#2E323D] text-[#1A1A18] dark:text-white shadow-xs'
                    : 'text-[#6B675E] dark:text-white/55'
                }`}
              >
                <List className="h-3.5 w-3.5" />
              </button>
            </div>

            {/* Quick Look */}
            <button
              type="button"
              disabled={!selectedFile}
              onClick={() => setPreviewOpen(true)}
              aria-label="Quick Look selected file"
              title="Quick Look (Space)"
              className="inline-flex items-center justify-center rounded-[7px] border border-black/10 dark:border-white/12 bg-white dark:bg-white/8 p-1.5 text-[#4F4D46] dark:text-white/80 hover:bg-black/5 dark:hover:bg-white/14 disabled:opacity-40 transition-colors"
            >
              <Eye className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>

        {/* Files Canvas (Icon Grid or Finder List) */}
        <div className="flex-1 overflow-auto p-4 relative">
          {visibleFiles.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center text-center text-[13px] text-[#7A756B] dark:text-white/50 gap-1.5">
              <Trash2 className="h-7 w-7 opacity-35" />
              <span>No archived files match &ldquo;{query}&rdquo;</span>
            </div>
          ) : viewMode === 'icons' ? (
            <div className="grid grid-cols-2 min-[460px]:grid-cols-3 md:grid-cols-4 gap-3 sm:gap-4">
              {visibleFiles.map((file) => {
                const isSelected = file.id === selectedId;
                return (
                  <button
                    key={file.id}
                    type="button"
                    onClick={() => setSelectedId(file.id)}
                    onDoubleClick={() => {
                      setSelectedId(file.id);
                      setPreviewOpen(true);
                    }}
                    className={`group flex flex-col items-center gap-2 rounded-xl px-2 py-3 text-center transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--os-accent)] ${
                      isSelected
                        ? 'bg-[#2F5BFF]/10 dark:bg-[#2F5BFF]/22'
                        : 'hover:bg-black/[0.04] dark:hover:bg-white/[0.05]'
                    }`}
                  >
                    <MacFileBadge file={file} size="lg" />
                    <div className="w-full space-y-0.5">
                      <span
                        className={`inline-block max-w-full truncate rounded px-1.5 py-0.5 text-[11px] font-medium leading-tight ${
                          isSelected
                            ? 'bg-[#2F5BFF] text-white'
                            : 'text-[#1A1A18] dark:text-white/90'
                        }`}
                      >
                        {file.name}
                      </span>
                      <div className="text-[10px] text-[#8A857C] dark:text-white/45 tabular-nums">
                        {file.size}
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          ) : (
            <div className="min-w-[460px]">
              <div className="grid grid-cols-[1.8fr_1fr_72px_1.1fr] gap-2 px-2.5 pb-1.5 border-b border-black/8 dark:border-white/10 text-[10.5px] font-semibold text-[#7A756B] dark:text-white/50">
                <span>Name</span>
                <span>Date Archived</span>
                <span className="text-right">Size</span>
                <span>Kind</span>
              </div>
              <div className="divide-y divide-black/[0.04] dark:divide-white/[0.05]">
                {visibleFiles.map((file) => {
                  const isSelected = file.id === selectedId;
                  return (
                    <button
                      key={file.id}
                      type="button"
                      onClick={() => setSelectedId(file.id)}
                      onDoubleClick={() => {
                        setSelectedId(file.id);
                        setPreviewOpen(true);
                      }}
                      className={`w-full grid grid-cols-[1.8fr_1fr_72px_1.1fr] gap-2 items-center px-2.5 py-2 text-left text-[12px] transition-colors ${
                        isSelected
                          ? 'bg-[#2F5BFF] text-white rounded-md'
                          : 'text-[#1A1A18] dark:text-white/90 hover:bg-black/[0.04] dark:hover:bg-white/[0.05]'
                      }`}
                    >
                      <span className="inline-flex items-center gap-2 min-w-0 font-medium">
                        <MacFileBadge file={file} size="sm" />
                        <span className="truncate">{file.name}</span>
                        <Lock className={`h-2.5 w-2.5 shrink-0 ${isSelected ? 'text-white/80' : 'text-[#8A857C]'}`} />
                      </span>
                      <span className={`text-[11px] tabular-nums truncate ${isSelected ? 'text-white/85' : 'text-[#6B675E] dark:text-white/55'}`}>
                        {file.archivedDate}
                      </span>
                      <span className={`text-[11px] tabular-nums text-right ${isSelected ? 'text-white/85' : 'text-[#6B675E] dark:text-white/55'}`}>
                        {file.size}
                      </span>
                      <span className={`text-[11px] truncate ${isSelected ? 'text-white/85' : 'text-[#6B675E] dark:text-white/55'}`}>
                        {file.kind}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Quick Look Preview Overlay */}
          {previewOpen && selectedFile && (
            <div
              role="dialog"
              aria-label={`Quick Look: ${selectedFile.name}`}
              onClick={() => setPreviewOpen(false)}
              className="absolute inset-0 z-20 flex items-center justify-center bg-black/30 backdrop-blur-[2px] p-4"
            >
              <div
                onClick={(e) => e.stopPropagation()}
                className="animate-modal-enter w-full max-w-[380px] rounded-2xl border border-black/10 dark:border-white/15 bg-[#FAF9F6] dark:bg-[#1E2129] p-5 shadow-2xl space-y-4 select-text"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3 min-w-0">
                    <MacFileBadge file={selectedFile} size="sm" />
                    <div className="min-w-0">
                      <h3 className="text-[13.5px] font-semibold truncate">{selectedFile.name}</h3>
                      <p className="text-[11px] text-[#6B675E] dark:text-white/55">
                        {selectedFile.kind} &middot; {selectedFile.size}
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => setPreviewOpen(false)}
                    aria-label="Close Quick Look"
                    className="rounded-md p-1 text-[#6B675E] hover:bg-black/6 dark:hover:bg-white/10"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>

                <div className="rounded-xl border border-black/8 dark:border-white/10 bg-white dark:bg-[#14161B] p-3.5 font-mono text-[11px] leading-relaxed text-[#3A3832] dark:text-white/80 whitespace-pre-wrap">
                  {selectedFile.previewNote}
                </div>

                <div className="space-y-1 text-[12px] leading-relaxed text-[#4F4D46] dark:text-white/75">
                  <div className="text-[10px] font-semibold uppercase tracking-[0.12em] text-[#8A857C] dark:text-white/45">
                    Why it&apos;s archived
                  </div>
                  <p>{selectedFile.reason}</p>
                </div>

                <div className="flex items-center justify-between pt-2 border-t border-black/8 dark:border-white/10 text-[11px] text-[#6B675E] dark:text-white/55">
                  <span className="inline-flex items-center gap-1 font-medium">
                    <Lock className="h-3 w-3" />
                    <span>Locked · Cannot delete</span>
                  </span>
                  <span className="tabular-nums">{selectedFile.archivedDate}</span>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Classic macOS Finder Bottom Status Bar */}
        <footer className="flex items-center justify-between gap-2 border-t border-black/8 dark:border-white/10 bg-[#FAF9F6] dark:bg-[#181A20] px-4 py-1.5 text-[11px] text-[#6B675E] dark:text-white/50 shrink-0">
          <span className="tabular-nums">
            {visibleFiles.length} {visibleFiles.length === 1 ? 'item' : 'items'}
            {selectedFile ? ` · ${selectedFile.name} selected` : ''}
          </span>
          <span className="hidden sm:inline">Double-click or press Space for Quick Look</span>
        </footer>
      </div>
    </div>
  );
}
