import {
  Award,
  Briefcase,
  Home,
  Mail,
  Search,
  Share2,
  Sparkles,
  User,
  X,
} from 'lucide-react';
import { NavSectionId } from '../data/portfolioData';
import { AnimatedLogo } from './AnimatedLogo';

interface SidebarProps {
  activeSection: NavSectionId;
  onSelectSection: (section: NavSectionId) => void;
  onOpenChangelog: () => void;
  onOpenShare: () => void;
  onOpenCommandPalette: () => void;
  mobileOpen: boolean;
  onCloseMobile: () => void;
}

const PRIMARY_NAV: { id: NavSectionId; label: string; icon: typeof Home }[] = [
  { id: 'home', label: 'Home', icon: Home },
  { id: 'playground', label: 'Case Studies', icon: Briefcase },
  { id: 'about', label: 'About Me', icon: User },
  { id: 'experience', label: 'Experience', icon: Award },
];

const OTHER_NAV: { id: NavSectionId; label: string; icon: typeof Sparkles }[] = [
  { id: 'lab', label: 'AI Playground', icon: Sparkles },
  { id: 'contact', label: 'Contact', icon: Mail },
];

export function Sidebar({
  activeSection,
  onSelectSection,
  onOpenChangelog,
  onOpenShare,
  onOpenCommandPalette,
  mobileOpen,
  onCloseMobile,
}: SidebarProps) {
  const handleNavClick = (id: NavSectionId) => {
    onSelectSection(id);
    onCloseMobile();
  };

  const sidebarContent = (
    <div className="flex h-full flex-col justify-between bg-[#F7F5EF]/90 backdrop-blur-[2px] px-4 py-6 border-r border-[#E8E3D8]">
      <div>
        {/* Brand lockup */}
        <div className="flex items-start justify-between px-2 pb-6">
          <button
            type="button"
            onClick={() => handleNavClick('home')}
            data-cursor="Home"
            className="flex items-center gap-3 text-left group focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2F5BFF] rounded-xl"
          >
            <AnimatedLogo size="md" />
            <div>
              <div className="font-serif text-[21px] font-semibold leading-tight tracking-tight text-[#1E1D1A]">
                Sakshi Bhardwaj
              </div>
              <div className="mt-0.5 text-[9.5px] font-medium tracking-[0.14em] uppercase text-[#757168] whitespace-nowrap">
                Product Design Leader
              </div>
            </div>
          </button>

          <button
            type="button"
            onClick={onCloseMobile}
            aria-label="Close navigation menu"
            className="lg:hidden rounded-lg p-1.5 text-[#5D5A52] hover:bg-[#ECE8DF]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Subtle Quick Jump trigger */}
        <button
          type="button"
          onClick={() => {
            onOpenCommandPalette();
            onCloseMobile();
          }}
          data-cursor="Search"
          className="mb-4 w-full flex items-center justify-between gap-2 rounded-xl border border-[#E5E0D5] bg-[#FAF8F3] px-3 py-2 text-[12.5px] text-[#757168] hover:border-[#CBC3B3] hover:bg-white hover:text-[#1A1A18] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2F5BFF]"
        >
          <span className="inline-flex items-center gap-2 min-w-0">
            <Search className="h-3.5 w-3.5 shrink-0" />
            <span className="truncate">Quick jump…</span>
          </span>
          <kbd className="hidden [@media(hover:hover)]:inline-flex items-center rounded border border-[#E0DACD] bg-[#F4F1EA] px-1.5 py-0.5 font-mono text-[9.5px] text-[#6B675E] shrink-0">
            ⌘K
          </kbd>
        </button>

        {/* Primary navigation */}
        <nav aria-label="Primary" className="space-y-1">
          {PRIMARY_NAV.map((item) => {
            const Icon = item.icon;
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNavClick(item.id)}
                data-cursor="Go"
                className={`w-full flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-[14px] font-medium transition-all duration-150 whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2F5BFF] ${
                  isActive
                    ? 'bg-[#E3EAFF] text-[#2F5BFF]'
                    : 'text-[#4F4D46] hover:bg-[#EFECE4] hover:text-[#1A1A18]'
                }`}
              >
                <Icon
                  className={`h-[17px] w-[17px] shrink-0 ${
                    isActive ? 'text-[#2F5BFF]' : 'text-[#6A675F]'
                  }`}
                />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>

        {/* Secondary navigation */}
        <div className="mt-7">
          <div className="px-3.5 pb-2 text-[11px] font-semibold tracking-[0.1em] uppercase text-[#8A857A]">
            Other
          </div>
          <nav aria-label="Secondary" className="space-y-1">
            {OTHER_NAV.map((item) => {
              const Icon = item.icon;
              const isActive = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNavClick(item.id)}
                  data-cursor="Explore"
                  className={`w-full flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-[14px] font-medium transition-all duration-150 whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2F5BFF] ${
                    isActive
                      ? 'bg-[#E3EAFF] text-[#2F5BFF]'
                      : 'text-[#4F4D46] hover:bg-[#EFECE4] hover:text-[#1A1A18]'
                  }`}
                >
                  <Icon
                    className={`h-[17px] w-[17px] shrink-0 ${
                      isActive ? 'text-[#2F5BFF]' : 'text-[#6A675F]'
                    }`}
                  />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>
        </div>
      </div>

      {/* Terminal Changelog + Share Button */}
      <div className="mt-4 space-y-2.5">
        <div className="rounded-2xl border border-[#E5E0D5] bg-[#FAF8F3] p-3.5 shadow-[0_1px_2px_rgba(26,26,24,0.03)]">
            <div className="flex items-center justify-between pb-2">
              <div className="flex items-center gap-1.5" aria-hidden="true">
                <span className="h-2.5 w-2.5 rounded-full bg-[#DF5B4E]" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#E5AD3E]" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#245C42]" />
              </div>
              <span className="font-mono text-[10px] font-medium tracking-wider uppercase text-[#8A6D2F]">
                Building
              </span>
            </div>

            <div className="font-mono text-[11px] leading-relaxed text-[#4D4A42]">
              <div className="text-[#1A1A18] font-medium">~/portfolio $ git tag</div>
              <div className="mt-1 flex items-center gap-1.5">
                <span className="text-[#2F5BFF] font-medium">v15</span>
                <span className="text-[#8A857A]">← deployed</span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="text-[#116A47] font-medium">v16</span>
                <span className="text-[#6F6B62]">← latest</span>
              </div>
              <div className="mt-1.5 space-y-1 pl-2">
                <div className="inline-block rounded bg-[#EADAA8] px-1.5 py-0.5 text-[10.5px] text-[#4E3D16]">
                  deep links &amp; NDA flow
                </div>
                <div className="inline-block rounded bg-[#EADAA8] px-1.5 py-0.5 text-[10.5px] text-[#4E3D16]">
                  live apps &amp; impact strip
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={onOpenChangelog}
              data-cursor="Inspect"
              className="mt-2.5 inline-flex items-center gap-1 font-mono text-[11px] text-[#6B675E] underline decoration-[#CFC8BA] underline-offset-4 hover:text-[#2F5BFF] hover:decoration-[#2F5BFF] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2F5BFF] rounded"
            >
              <span>↳ view details</span>
            </button>
          </div>

        <button
          type="button"
          onClick={onOpenShare}
          data-cursor="Share"
          className="w-full flex items-center justify-center gap-2 rounded-xl border border-[#E3DDD0] bg-[#FAF8F3] px-4 py-2.5 text-[13px] font-medium text-[#34322E] transition-all duration-150 hover:border-[#CBC3B3] hover:bg-white hover:shadow-xs whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2F5BFF]"
        >
          <Share2 className="h-3.5 w-3.5 text-[#5D5A52]" />
          <span>Share my portfolio</span>
        </button>
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop fixed sidebar */}
      <aside className="hidden lg:block lg:fixed lg:inset-y-0 lg:left-0 lg:w-[248px] z-30">
        {sidebarContent}
      </aside>

      {/* Mobile drawer overlay */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            className="fixed inset-0 bg-[#11251B]/35 backdrop-blur-[2px]"
            onClick={onCloseMobile}
            aria-hidden="true"
          />
          <aside className="relative z-10 w-[264px] max-w-[82vw] h-full shadow-2xl">
            {sidebarContent}
          </aside>
        </div>
      )}
    </>
  );
}
