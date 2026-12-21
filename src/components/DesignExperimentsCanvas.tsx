import {
  ArrowUpRight,
  HeartPulse,
  ReceiptText,
  Wrench,
} from 'lucide-react';
import { useState } from 'react';
import { NavSectionId } from '../data/portfolioData';

interface DesignExperimentsCanvasProps {
  onNavigate?: (section: NavSectionId) => void;
}

type AppTabId = 'hakuna' | 'khaata' | 'designday';

interface ShowcaseApp {
  id: AppTabId;
  tabLabel: string;
  title: string;
  category: string;
  url: string;
  displayUrl: string;
  howItWorks: string;
  ctaLabel: string;
}

const SHOWCASE_APPS: ShowcaseApp[] = [
  {
    id: 'designday',
    tabLabel: 'DesignDay Tools',
    title: 'DesignDay Tools',
    category: 'Resources',
    url: 'https://designdaytools.netlify.app/',
    displayUrl: 'designdaytools.netlify.app',
    howItWorks:
      'Browse a neatly shelved directory of AI tools, icons, fonts, color, and UX resources — filterable by free, freemium, or paid.',
    ctaLabel: 'Check out DesignDay Tools',
  },
  {
    id: 'hakuna',
    tabLabel: 'Hakuna',
    title: 'Hakuna — Health Companion',
    category: 'Health AI',
    url: 'https://hakuna.ai.studio/',
    displayUrl: 'hakuna.ai.studio',
    howItWorks:
      'Log daily symptoms, decode lab reports in plain language, and generate a focused checklist before your next doctor visit.',
    ctaLabel: 'Check out Hakuna',
  },
  {
    id: 'khaata',
    tabLabel: 'Khaata',
    title: 'Khaata — Household Bill Companion',
    category: 'Finance',
    url: 'https://mothlykhaata.ai.studio/',
    displayUrl: 'mothlykhaata.ai.studio',
    howItWorks:
      'Track recurring monthly bills, household expenses, and upcoming due dates together in one calm, organized ledger.',
    ctaLabel: 'Check out Khaata',
  },
];

function AppSnippetVisual({ id }: { id: AppTabId }) {
  if (id === 'hakuna') {
    return (
      <div className="rounded-xl border border-[#DCEEE4] bg-white p-3 space-y-2">
        <div className="flex items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-[#116A47]">
            <span className="h-2 w-2 rounded-full bg-[#116A47]" />
            <span>Morning Check-In</span>
          </span>
          <span className="font-mono text-[9.5px] text-[#6B675E]">Calm Mode</span>
        </div>
        <div className="grid grid-cols-3 gap-1.5 text-[10px]">
          <div className="rounded-lg bg-[#EDF5F0] px-2 py-1.5 text-[#116A47] font-medium truncate">
            Log symptoms
          </div>
          <div className="rounded-lg bg-[#E3EAFF] px-2 py-1.5 text-[#2F5BFF] font-medium truncate">
            Decode labs
          </div>
          <div className="rounded-lg bg-[#F5EBD4] px-2 py-1.5 text-[#7A5714] font-medium truncate">
            Doctor prep
          </div>
        </div>
      </div>
    );
  }

  if (id === 'khaata') {
    return (
      <div className="rounded-xl border border-[#E6E1D6] bg-white p-2.5 space-y-1.5">
        <div className="flex items-center justify-between text-[10.5px] px-1">
          <span className="flex items-center gap-1.5 text-[#1A1A18] font-medium">
            <span className="h-2 w-2 rounded-full bg-[#116A47]" />
            <span>Electricity &amp; Utilities</span>
          </span>
          <span className="font-mono text-[10px] text-[#116A47]">Paid</span>
        </div>
        <div className="flex items-center justify-between text-[10.5px] px-1 pt-1 border-t border-[#F1EDE4]">
          <span className="flex items-center gap-1.5 text-[#1A1A18] font-medium">
            <span className="h-2 w-2 rounded-full bg-[#D99A26]" />
            <span>Fiber Internet</span>
          </span>
          <span className="font-mono text-[10px] text-[#9A6700]">Due Soon</span>
        </div>
        <div className="flex items-center justify-between text-[10.5px] px-1 pt-1 border-t border-[#F1EDE4]">
          <span className="flex items-center gap-1.5 text-[#1A1A18] font-medium">
            <span className="h-2 w-2 rounded-full bg-[#2F5BFF]" />
            <span>Monthly Essentials</span>
          </span>
          <span className="font-mono text-[10px] text-[#2F5BFF]">Tracked</span>
        </div>
      </div>
    );
  }

  return (
    <div className="rounded-xl border border-[#E6E1D6] bg-[#0B1F16] p-3 text-white space-y-2">
      <div className="flex items-center justify-between">
        <span className="font-serif text-[14px] font-semibold tracking-tight text-[#FAF8F4]">
          Every design resource, neatly shelved
        </span>
        <span className="font-mono text-[9px] text-[#A7E6C5] uppercase">Free · Paid</span>
      </div>
      <div className="flex flex-wrap gap-1.5 text-[9.5px] font-medium">
        {['AI Tools', 'Color', 'Icons', 'Fonts', 'UX Tools', 'Builders'].map((chip) => (
          <span
            key={chip}
            className="rounded-md border border-white/15 bg-white/10 px-2 py-0.5 text-white/90"
          >
            {chip}
          </span>
        ))}
      </div>
    </div>
  );
}

export function DesignExperimentsCanvas({
  onNavigate,
}: DesignExperimentsCanvasProps) {
  const [activeTab, setActiveTab] = useState<AppTabId>('designday');
  const activeApp = SHOWCASE_APPS.find((a) => a.id === activeTab) ?? SHOWCASE_APPS[0];

  const Icon =
    activeApp.id === 'hakuna'
      ? HeartPulse
      : activeApp.id === 'khaata'
        ? ReceiptText
        : Wrench;

  return (
    <div className="flex h-full flex-col justify-between">
      {/* Header */}
      <div className="flex items-start justify-between gap-3">
        <div>
          <h2 className="font-serif text-[22px] sm:text-[24px] font-semibold tracking-tight text-[#1A1A18] leading-tight">
            AI Playground
          </h2>
          <p className="mt-0.5 text-[12.5px] text-[#6B675E]">
            Live AI apps and curated tools I&apos;ve built
          </p>
        </div>

        {onNavigate && (
          <button
            type="button"
            onClick={() => onNavigate('lab')}
            data-cursor="Explore"
            className="inline-flex items-center gap-1 rounded-lg border border-[#DFD9CC] bg-[#FAF8F4] px-2.5 py-1 text-[11px] font-medium text-[#4F4D46] hover:bg-white hover:text-[#2F5BFF] transition-colors whitespace-nowrap shrink-0"
          >
            <span>View all</span>
            <ArrowUpRight className="h-3 w-3" />
          </button>
        )}
      </div>

      {/* Tab Selector */}
      <div className="mt-3 flex items-center gap-1 rounded-xl bg-[#EAE5DA] p-1 overflow-x-auto">
        {SHOWCASE_APPS.map((app) => {
          const isActive = activeTab === app.id;
          return (
            <button
              key={app.id}
              type="button"
              onClick={() => setActiveTab(app.id)}
              data-cursor={app.tabLabel}
              className={`flex-1 rounded-lg px-2.5 py-1.5 text-[11.5px] font-medium transition-colors whitespace-nowrap shrink-0 ${
                isActive
                  ? 'bg-white text-[#1A1A18] shadow-xs'
                  : 'text-[#6B675E] hover:text-[#1A1A18]'
              }`}
            >
              {app.tabLabel}
            </button>
          );
        })}
      </div>

      {/* Interactive App Snippet Preview matching Career Highlights height */}
      <div
        key={activeApp.id}
        className="animate-pill-slide mt-3 h-[218px] rounded-2xl border border-[#EAE5DA] bg-[#FAF8F4] p-4 flex flex-col justify-between overflow-hidden"
      >
        <div className="flex items-center justify-between gap-2 text-[11.5px] text-[#6B675E]">
          <span className="inline-flex items-center gap-1.5 font-semibold text-[#1A1A18] truncate">
            <Icon className="h-3.5 w-3.5 text-[#2F5BFF] shrink-0" />
            <span className="truncate">{activeApp.title}</span>
          </span>
          <span className="font-mono text-[10px] uppercase tracking-wider text-[#116A47] shrink-0">
            {activeApp.category}
          </span>
        </div>

        <div className="space-y-2.5 my-auto">
          <AppSnippetVisual id={activeApp.id} />
          <p className="text-[11.5px] leading-snug text-[#524F47] line-clamp-2">
            {activeApp.howItWorks}
          </p>
        </div>

        <div className="flex items-center justify-between gap-2 pt-1 text-[11px] text-[#6B675E]">
          <span className="truncate font-mono text-[10.5px]">
            {activeApp.displayUrl}
          </span>
          <a
            href={activeApp.url}
            target="_blank"
            rel="noopener noreferrer"
            data-cursor="Visit"
            className="inline-flex items-center gap-1 font-semibold text-[#2F5BFF] hover:underline whitespace-nowrap shrink-0"
          >
            <span>{activeApp.ctaLabel}</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>
    </div>
  );
}
