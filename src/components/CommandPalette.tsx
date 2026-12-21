import {
  ArrowUpRight,
  Award,
  Briefcase,
  Copy,
  Home,
  Lock,
  Mail,
  Search,
  Share2,
  Sparkles,
  Terminal,
  User,
  X,
} from 'lucide-react';
import { useEffect, useMemo, useRef, useState } from 'react';
import { CASE_STUDIES, CaseStudy, NavSectionId } from '../data/portfolioData';

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
  onNavigate: (section: NavSectionId) => void;
  onOpenCaseStudy: (study: CaseStudy) => void;
  onOpenShare: () => void;
  onOpenChangelog: () => void;
  onNotify: (msg: string) => void;
}

interface PaletteItem {
  id: string;
  group: 'Pages' | 'Case Studies' | 'Live Apps' | 'Actions';
  label: string;
  hint: string;
  icon: typeof Home;
  keywords: string;
  action: () => void;
}

const CONTACT_EMAIL = 'work.sakshibhardwaj@gmail.com';

export function CommandPalette({
  open,
  onClose,
  onNavigate,
  onOpenCaseStudy,
  onOpenShare,
  onOpenChangelog,
  onNotify,
}: CommandPaletteProps) {
  const [query, setQuery] = useState('');
  const [activeIdx, setActiveIdx] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  const items = useMemo<PaletteItem[]>(() => {
    const pages: PaletteItem[] = [
      {
        id: 'nav-home',
        group: 'Pages',
        label: 'Home',
        hint: '#home',
        icon: Home,
        keywords: 'overview highlights start landing',
        action: () => onNavigate('home'),
      },
      {
        id: 'nav-work',
        group: 'Pages',
        label: 'Case Studies',
        hint: '#case-studies',
        icon: Briefcase,
        keywords: 'work portfolio projects fennel neo ryanair nda',
        action: () => onNavigate('playground'),
      },
      {
        id: 'nav-about',
        group: 'Pages',
        label: 'About Me',
        hint: '#about',
        icon: User,
        keywords: 'bio story music travel world tour photos',
        action: () => onNavigate('about'),
      },
      {
        id: 'nav-exp',
        group: 'Pages',
        label: 'Experience',
        hint: '#experience',
        icon: Award,
        keywords: 'resume cv timeline gemini leadership impact',
        action: () => onNavigate('experience'),
      },
      {
        id: 'nav-lab',
        group: 'Pages',
        label: 'AI Playground',
        hint: '#ai-playground',
        icon: Sparkles,
        keywords: 'prototypes apps experiments tools lab',
        action: () => onNavigate('lab'),
      },
      {
        id: 'nav-contact',
        group: 'Pages',
        label: 'Contact',
        hint: '#contact',
        icon: Mail,
        keywords: 'email coffee chat hire mentorship linkedin',
        action: () => onNavigate('contact'),
      },
    ];

    const studies: PaletteItem[] = CASE_STUDIES.map((study) => ({
      id: `study-${study.id}`,
      group: 'Case Studies',
      label: study.title,
      hint: study.isLocked ? 'NDA · Request' : study.timeline,
      icon: study.isLocked ? Lock : Briefcase,
      keywords: `${study.domain} ${study.role} ${study.tags.join(' ')}`,
      action: () => onOpenCaseStudy(study),
    }));

    const apps: PaletteItem[] = [
      {
        id: 'app-hakuna',
        group: 'Live Apps',
        label: 'Hakuna — Health Companion',
        hint: 'hakuna.ai.studio',
        icon: ArrowUpRight,
        keywords: 'health ai symptoms labs doctor live app',
        action: () => {
          const link = document.createElement('a');
          link.href = 'https://hakuna.ai.studio/';
          link.target = '_blank';
          link.rel = 'noopener noreferrer';
          link.click();
        },
      },
      {
        id: 'app-khaata',
        group: 'Live Apps',
        label: 'Khaata — Household Bill Ledger',
        hint: 'mothlykhaata.ai.studio',
        icon: ArrowUpRight,
        keywords: 'finance bills household expenses live app',
        action: () => {
          const link = document.createElement('a');
          link.href = 'https://mothlykhaata.ai.studio/';
          link.target = '_blank';
          link.rel = 'noopener noreferrer';
          link.click();
        },
      },
      {
        id: 'app-designday',
        group: 'Live Apps',
        label: 'DesignDay Tools',
        hint: 'designdaytools.netlify.app',
        icon: ArrowUpRight,
        keywords: 'resources directory icons fonts color live app',
        action: () => {
          const link = document.createElement('a');
          link.href = 'https://designdaytools.netlify.app/';
          link.target = '_blank';
          link.rel = 'noopener noreferrer';
          link.click();
        },
      },
    ];

    const actions: PaletteItem[] = [
      {
        id: 'act-copy-email',
        group: 'Actions',
        label: 'Copy Email Address',
        hint: CONTACT_EMAIL,
        icon: Copy,
        keywords: 'email contact copy reach out',
        action: async () => {
          try {
            await navigator.clipboard.writeText(CONTACT_EMAIL);
            onNotify(`Copied ${CONTACT_EMAIL}`);
          } catch {
            onNotify(`Email: ${CONTACT_EMAIL}`);
          }
        },
      },
      {
        id: 'act-share',
        group: 'Actions',
        label: 'Share Current Page',
        hint: 'Copy exact link',
        icon: Share2,
        keywords: 'share link url copy',
        action: onOpenShare,
      },
      {
        id: 'act-changelog',
        group: 'Actions',
        label: 'View Release Changelog',
        hint: 'v16',
        icon: Terminal,
        keywords: 'git tag updates notes history',
        action: onOpenChangelog,
      },
    ];

    return [...pages, ...studies, ...apps, ...actions];
  }, [onNavigate, onOpenCaseStudy, onOpenShare, onOpenChangelog, onNotify]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;
    return items.filter((item) =>
      `${item.label} ${item.hint} ${item.group} ${item.keywords}`.toLowerCase().includes(q),
    );
  }, [items, query]);

  useEffect(() => {
    if (!open) return;
    setQuery('');
    setActiveIdx(0);
    const id = window.setTimeout(() => inputRef.current?.focus(), 20);
    return () => window.clearTimeout(id);
  }, [open]);

  useEffect(() => {
    setActiveIdx(0);
  }, [query]);

  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        setActiveIdx((i) => (filtered.length ? (i + 1) % filtered.length : 0));
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setActiveIdx((i) => (filtered.length ? (i - 1 + filtered.length) % filtered.length : 0));
      } else if (e.key === 'Enter' && filtered[activeIdx]) {
        e.preventDefault();
        filtered[activeIdx].action();
        onClose();
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [open, filtered, activeIdx, onClose]);

  if (!open) return null;

  const grouped: { group: PaletteItem['group']; entries: { item: PaletteItem; index: number }[] }[] = [];
  filtered.forEach((item, index) => {
    let bucket = grouped.find((g) => g.group === item.group);
    if (!bucket) {
      bucket = { group: item.group, entries: [] };
      grouped.push(bucket);
    }
    bucket.entries.push({ item, index });
  });

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Quick jump palette"
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-start justify-center pt-[12vh] px-4 bg-[#0B1F16]/55 backdrop-blur-xs"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="animate-modal-enter w-full max-w-[540px] rounded-[24px] border border-[#E4DFD3] bg-[#FAF8F4] shadow-2xl overflow-hidden"
      >
        <div className="flex items-center gap-3 border-b border-[#E6E1D6] px-4 py-3.5 bg-white">
          <Search className="h-4 w-4 text-[#757168] shrink-0" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Jump to a page, case study, app, or action…"
            className="flex-1 bg-transparent text-[14px] text-[#1A1A18] placeholder:text-[#9D978B] focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close quick jump"
            className="rounded-lg p-1 text-[#6B675E] hover:bg-[#EFECE4]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="max-h-[54vh] overflow-y-auto p-2.5 space-y-3">
          {grouped.length === 0 ? (
            <div className="py-8 text-center text-[13px] text-[#757168]">
              No matches for &ldquo;{query}&rdquo;
            </div>
          ) : (
            grouped.map(({ group, entries }) => (
              <div key={group}>
                <div className="px-2.5 pb-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-[#8A857A]">
                  {group}
                </div>
                <div className="space-y-0.5">
                  {entries.map(({ item, index }) => {
                    const Icon = item.icon;
                    const active = index === activeIdx;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onMouseEnter={() => setActiveIdx(index)}
                        onClick={() => {
                          item.action();
                          onClose();
                        }}
                        className={`w-full flex items-center justify-between gap-3 rounded-xl px-3 py-2 text-left text-[13.5px] transition-colors ${
                          active
                            ? 'bg-[#E3EAFF] text-[#1D3AD8]'
                            : 'text-[#1A1A18] hover:bg-[#EFECE4]'
                        }`}
                      >
                        <span className="flex items-center gap-2.5 min-w-0">
                          <Icon
                            className={`h-4 w-4 shrink-0 ${
                              active ? 'text-[#2F5BFF]' : 'text-[#6A675F]'
                            }`}
                          />
                          <span className="font-medium truncate">{item.label}</span>
                        </span>
                        <span className="font-mono text-[10.5px] text-[#757168] truncate shrink-0">
                          {item.hint}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            ))
          )}
        </div>

        <div className="flex items-center justify-between border-t border-[#E6E1D6] bg-[#F4F1EA] px-4 py-2 text-[10.5px] text-[#757168] font-mono">
          <span>↑↓ navigate · ↵ open</span>
          <span>esc to close</span>
        </div>
      </div>
    </div>
  );
}
