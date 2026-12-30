import { Check, Copy, Share2, Terminal, X } from 'lucide-react';
import { lazy, Suspense, useEffect, useRef, useState } from 'react';
import { CustomCursor } from './components/CustomCursor';
import { DesktopHomeView } from './components/DesktopHomeView';
import { DockMenu } from './components/DockMenu';
import { MenuBar } from './components/MenuBar';
import { DesktopContextMenu } from './components/os/DesktopContextMenu';
import { OsProvider, useOs } from './components/os/OsContext';
import { OsOverlays } from './components/os/OsOverlays';
import { OsWindows } from './components/os/OsWindows';
import { StickyNoteWidget } from './components/os/StickyNoteWidget';
import { getWallpaperStyle } from './components/os/wallpapers';
import { WelcomeSplash } from './components/WelcomeSplash';

const AboutView = lazy(() =>
  import('./components/AboutView').then((m) => ({ default: m.AboutView })),
);
const CaseStudyPageView = lazy(() =>
  import('./components/CaseStudyPageView').then((m) => ({ default: m.CaseStudyPageView })),
);
const CommandPalette = lazy(() =>
  import('./components/CommandPalette').then((m) => ({ default: m.CommandPalette })),
);
const ContactView = lazy(() =>
  import('./components/ContactView').then((m) => ({ default: m.ContactView })),
);
const CreativeLabView = lazy(() =>
  import('./components/CreativeLabView').then((m) => ({ default: m.CreativeLabView })),
);
const ExperienceView = lazy(() =>
  import('./components/ExperienceView').then((m) => ({ default: m.ExperienceView })),
);
const PlaygroundView = lazy(() =>
  import('./components/PlaygroundView').then((m) => ({ default: m.PlaygroundView })),
);
import {
  CASE_STUDIES,
  CHANGELOG_RELEASES,
  CaseStudy,
  NavSectionId,
} from './data/portfolioData';

const SECTION_TO_HASH: Record<NavSectionId, string> = {
  home: '#home',
  playground: '#case-studies',
  about: '#about',
  experience: '#experience',
  lab: '#ai-playground',
  contact: '#contact',
};

const SECTION_LABELS: Record<NavSectionId, string> = {
  home: 'Home',
  playground: 'Case Studies',
  about: 'About Me',
  experience: 'Experience',
  lab: 'AI Playground',
  contact: 'Contact',
};

const SECTION_SEO: Record<NavSectionId, { title: string; description: string }> = {
  home: {
    title: 'Sakshi Bhardwaj — Product Design Leader & UX Portfolio',
    description:
      'Product Design Leader with 13+ years in SaaS, AI workflows, and design systems. Explore UX case studies, leadership impact, and live prototypes.',
  },
  playground: {
    title: 'UX Case Studies — Sakshi Bhardwaj | Product Design Leader',
    description:
      'Deep-dive UX case studies spanning AI health guidance (Fennel), enterprise portals (Neo), travel redesign (Ryanair UX), and AI Design Ops.',
  },
  about: {
    title: 'About Sakshi Bhardwaj — Product Design Leader & Mentor',
    description:
      'Meet Sakshi Bhardwaj: 13+ years shaping calm SaaS, consumer products, and design teams. Principles, music, travel notes, and life beyond pixels.',
  },
  experience: {
    title: 'Experience & Resume — Sakshi Bhardwaj | Design Leadership',
    description:
      'Career timeline, leadership impact metrics, and resume of Sakshi Bhardwaj — mentoring 20 designers and scaling design systems across US enterprise SaaS.',
  },
  lab: {
    title: 'AI Playground & Live Apps — Sakshi Bhardwaj',
    description:
      'Explore live AI apps (Hakuna, Khaata, DesignDay Tools) and interactive UI micro-prototypes built by Product Design Leader Sakshi Bhardwaj.',
  },
  contact: {
    title: 'Contact Sakshi Bhardwaj — Product Design & Mentorship',
    description:
      'Connect with Sakshi Bhardwaj for product design leadership roles, design systems consulting, portfolio critiques, or UX mentorship.',
  },
};

function setMetaTag(attr: 'name' | 'property', key: string, content: string) {
  let tag = document.head.querySelector(`meta[${attr}="${key}"]`);
  if (!tag) {
    tag = document.createElement('meta');
    tag.setAttribute(attr, key);
    document.head.appendChild(tag);
  }
  tag.setAttribute('content', content);
}

function setCanonicalLink(url: string) {
  let link = document.head.querySelector('link[rel="canonical"]');
  if (!link) {
    link = document.createElement('link');
    link.setAttribute('rel', 'canonical');
    document.head.appendChild(link);
  }
  link.setAttribute('href', url);
}

function parseRouteFromHash(): { section: NavSectionId; study: CaseStudy | null } {
  if (typeof window === 'undefined') return { section: 'home', study: null };
  const hash = window.location.hash.trim();
  const workMatch = hash.match(/^#work\/(.+)$/);
  if (workMatch) {
    const found = CASE_STUDIES.find((c) => c.id === workMatch[1]) ?? null;
    if (found) return { section: 'playground', study: found };
  }
  switch (hash.toLowerCase()) {
    case '#case-studies':
    case '#playground':
      return { section: 'playground', study: null };
    case '#about':
      return { section: 'about', study: null };
    case '#experience':
      return { section: 'experience', study: null };
    case '#ai-playground':
    case '#lab':
      return { section: 'lab', study: null };
    case '#contact':
      return { section: 'contact', study: null };
    case '#home':
    default:
      return { section: 'home', study: null };
  }
}

export default function App() {
  const [toastMsg, setToastMsg] = useState<string | null>(null);

  useEffect(() => {
    if (!toastMsg) return;
    const timer = window.setTimeout(() => setToastMsg(null), 2600);
    return () => window.clearTimeout(timer);
  }, [toastMsg]);

  return (
    <OsProvider onNotify={setToastMsg}>
      <AppShell toastMsg={toastMsg} showToast={setToastMsg} />
    </OsProvider>
  );
}

function AppShell({
  toastMsg,
  showToast,
}: {
  toastMsg: string | null;
  showToast: (msg: string) => void;
}) {
  const { prefs, activeWindowId, closeWindow, minimizeWindow, openWindow } = useOs();
  const [activeSection, setActiveSection] = useState<NavSectionId>(
    () => parseRouteFromHash().section,
  );
  const [selectedStudy, setSelectedStudy] = useState<CaseStudy | null>(
    () => parseRouteFromHash().study,
  );
  const [changelogOpen, setChangelogOpen] = useState(false);
  const [shareOpen, setShareOpen] = useState(false);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [trailEnabled, setTrailEnabled] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);
  const [replayIntroToken, setReplayIntroToken] = useState(0);
  const [splashActive, setSplashActive] = useState(false);

  useEffect(() => {
    const handleKeys = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const isEditable = Boolean(
        target &&
          (['INPUT', 'TEXTAREA', 'SELECT'].includes(target.tagName) || target.isContentEditable),
      );
      if (e.metaKey || e.ctrlKey) {
        const key = e.key.toLowerCase();
        if (key === 'k') {
          e.preventDefault();
          setPaletteOpen((prev) => !prev);
          return;
        }
        if (isEditable) return;
        if (key === 'm') {
          e.preventDefault();
          minimizeWindow();
          return;
        }
        if (key === 'o') {
          e.preventDefault();
          setSelectedStudy(null);
          setActiveSection('playground');
          window.location.hash = SECTION_TO_HASH.playground;
          return;
        }
        if (key === 'n') {
          e.preventDefault();
          openWindow('mail');
          return;
        }
      }
      if (e.key === 'Escape') {
        if (changelogOpen || shareOpen || paletteOpen) {
          setChangelogOpen(false);
          setShareOpen(false);
          setPaletteOpen(false);
          return;
        }
        if (activeWindowId) {
          closeWindow(activeWindowId);
        }
      }
    };
    window.addEventListener('keydown', handleKeys);
    return () => window.removeEventListener('keydown', handleKeys);
  }, [activeWindowId, changelogOpen, closeWindow, minimizeWindow, openWindow, paletteOpen, shareOpen]);

  useEffect(() => {
    const syncFromHash = () => {
      const next = parseRouteFromHash();
      setActiveSection(next.section);
      setSelectedStudy(next.study);
    };
    window.addEventListener('hashchange', syncFromHash);
    return () => window.removeEventListener('hashchange', syncFromHash);
  }, []);

  useEffect(() => {
    const rawDescription = selectedStudy
      ? `${selectedStudy.tagline}. ${selectedStudy.cardBlurb}`
      : SECTION_SEO[activeSection].description;
    const description =
      rawDescription.length > 158
        ? `${rawDescription.slice(0, 155).replace(/\s+\S*$/, '')}…`
        : rawDescription;
    const seo = selectedStudy
      ? {
          title: `${selectedStudy.title} Case Study — Sakshi Bhardwaj`,
          description,
        }
      : {
          title: SECTION_SEO[activeSection].title,
          description,
        };

    document.title = seo.title;
    setMetaTag('name', 'description', seo.description);
    setMetaTag('property', 'og:title', seo.title);
    setMetaTag('property', 'og:description', seo.description);
    setMetaTag('name', 'twitter:title', seo.title);
    setMetaTag('name', 'twitter:description', seo.description);

    const canonicalBase = `${window.location.origin}${window.location.pathname}`;
    const hash = selectedStudy ? `#work/${selectedStudy.id}` : SECTION_TO_HASH[activeSection];
    const fullUrl = `${canonicalBase}${hash === '#home' ? '' : hash}`;
    const ogImageUrl = `${window.location.origin}/og-image.jpg`;
    setCanonicalLink(fullUrl);
    setMetaTag('property', 'og:url', fullUrl);
    setMetaTag('property', 'og:image', ogImageUrl);
    setMetaTag('name', 'twitter:image', ogImageUrl);
  }, [activeSection, selectedStudy]);

  const getCurrentShareUrl = () => {
    if (typeof window === 'undefined') return 'https://sakshi.design';
    const base = window.location.href.split('#')[0];
    const hash = selectedStudy ? `#work/${selectedStudy.id}` : SECTION_TO_HASH[activeSection];
    return `${base}${hash}`;
  };

  const currentShareLabel = selectedStudy
    ? `${selectedStudy.title} case study`
    : `${SECTION_LABELS[activeSection]} page`;

  const openStudyPage = (study: CaseStudy) => {
    setActiveSection('playground');
    setSelectedStudy(study);
    window.location.hash = `#work/${study.id}`;
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const handleNavigate = (section: NavSectionId) => {
    setSelectedStudy(null);
    setActiveSection(section);
    const targetHash = SECTION_TO_HASH[section];
    if (window.location.hash !== targetHash) {
      window.location.hash = targetHash;
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleCopyPortfolioLink = async () => {
    const shareUrl = getCurrentShareUrl();
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopiedLink(true);
      showToast(`Copied link to ${currentShareLabel}`);
      window.setTimeout(() => setCopiedLink(false), 2000);
    } catch {
      showToast('Ready to share: copy the URL from your address bar');
    }
  };

  const wallpaperInfo = getWallpaperStyle(prefs.wallpaper, prefs.customWallpaper);
  const wallpaperLayerRef = useRef<HTMLDivElement>(null);

  // Subtle pointer-driven wallpaper parallax depth (desktop fine pointers only)
  useEffect(() => {
    const el = wallpaperLayerRef.current;
    if (!el) return;
    const prefersReduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    const isFine = window.matchMedia?.('(pointer: fine)').matches;
    if (!wallpaperInfo.isPhoto || prefersReduced || !isFine) {
      el.style.transform = 'translate3d(0, 0, 0) scale(1)';
      return;
    }

    let rafId: number | null = null;
    let targetX = 0;
    let targetY = 0;
    let curX = 0;
    let curY = 0;

    const tick = () => {
      curX += (targetX - curX) * 0.08;
      curY += (targetY - curY) * 0.08;
      el.style.transform = `translate3d(${curX.toFixed(2)}px, ${curY.toFixed(2)}px, 0) scale(1.05)`;
      if (Math.abs(targetX - curX) > 0.05 || Math.abs(targetY - curY) > 0.05) {
        rafId = window.requestAnimationFrame(tick);
      } else {
        rafId = null;
      }
    };

    const handleMove = (e: MouseEvent) => {
      const nx = (e.clientX / window.innerWidth - 0.5) * -2;
      const ny = (e.clientY / window.innerHeight - 0.5) * -2;
      targetX = nx * 10;
      targetY = ny * 8;
      if (rafId === null) rafId = window.requestAnimationFrame(tick);
    };

    el.style.transform = 'translate3d(0, 0, 0) scale(1.05)';
    window.addEventListener('mousemove', handleMove, { passive: true });
    return () => {
      window.removeEventListener('mousemove', handleMove);
      if (rafId !== null) window.cancelAnimationFrame(rafId);
    };
  }, [wallpaperInfo.isPhoto, prefs.wallpaper]);

  return (
    <div className="isolate relative min-h-[100dvh] w-full text-[#1A1A18] dark:text-[#F4F3EE] overflow-x-clip">
      {/* Dedicated Wallpaper Layer (supports smooth pointer parallax without affecting fixed children) */}
      <div className="fixed inset-0 -z-20 overflow-hidden pointer-events-none" aria-hidden="true">
        <div
          key={prefs.wallpaper}
          ref={wallpaperLayerRef}
          style={{
            backgroundColor: 'transparent',
            backgroundImage: 'none',
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            backgroundRepeat: 'repeat',
            ...wallpaperInfo.style,
          }}
          className="h-full w-full will-change-transform transition-[background-color] duration-300"
        />
        {wallpaperInfo.isPhoto && (
          <div
            className={`absolute inset-0 transition-colors duration-300 ${
              prefs.darkMode
                ? 'bg-gradient-to-b from-black/45 via-black/28 to-black/52'
                : 'bg-gradient-to-b from-white/24 via-transparent to-black/22'
            }`}
          />
        )}
      </div>

      {/* Figma-to-OS intro choreography (plays once per session or on Replay Intro) */}
      <WelcomeSplash
        replayToken={replayIntroToken}
        onActiveChange={setSplashActive}
      />

      {/* Creative spring-physics cursor & petal trail (paused during intro or multiplayer cursor mode) */}
      <CustomCursor
        trailEnabled={trailEnabled}
        paused={splashActive || prefs.multiplayerCursor}
      />

      {/* OS Overlays: Layout Grid, Night Shift, Multiplayer Cursor & Lock Screen */}
      <OsOverlays />

      {/* macOS-style Top Menu Bar */}
      <MenuBar
        activeSectionLabel={selectedStudy ? selectedStudy.title : SECTION_LABELS[activeSection]}
        onSelectSection={handleNavigate}
        onOpenCaseStudy={openStudyPage}
        onOpenPalette={() => setPaletteOpen(true)}
        onReplayIntro={() => setReplayIntroToken((t) => t + 1)}
        onNotify={showToast}
      />

      {/* Main Content Canvas */}
      <main className="pt-9">
        {selectedStudy ? (
          <div className="os-page-surface bg-[#FAF8F4] dark:bg-[#111318] text-[#1A1A18] dark:text-[#F4F3EE] min-h-[calc(100dvh-36px)] transition-colors duration-300">
            <Suspense
              fallback={
                <div className="flex min-h-[60dvh] items-center justify-center text-[13.5px] text-[#6B675E] dark:text-white/55">
                  Loading case study…
                </div>
              }
            >
              <CaseStudyPageView
                study={selectedStudy}
                onBackToCaseStudies={() => handleNavigate('playground')}
                onSelectStudy={(study) => openStudyPage(study)}
                onNotify={showToast}
              />
            </Suspense>
          </div>
        ) : activeSection === 'home' ? (
          <DesktopHomeView
            isDarkWallpaper={wallpaperInfo.isDark}
            isPhotoWallpaper={wallpaperInfo.isPhoto}
            onOpenCaseStudy={(study) => openStudyPage(study)}
            onNavigate={handleNavigate}
          />
        ) : activeSection === 'about' ? (
          <div className="os-page-surface bg-[#FAF8F4]/92 dark:bg-[#101217]/94 backdrop-blur-sm text-[#1A1A18] dark:text-[#F4F3EE] overflow-hidden transition-colors duration-300">
            <div className="mx-auto w-full max-w-[1260px] px-4 sm:px-7 pt-5 sm:pt-6 pb-28 sm:pb-[88px]">
              <Suspense
                fallback={
                  <div className="flex min-h-[55dvh] items-center justify-center text-[13.5px] text-[#6B675E] dark:text-white/55">
                    Loading About…
                  </div>
                }
              >
                <AboutView onNavigate={handleNavigate} />
              </Suspense>
            </div>
          </div>
        ) : (
          <div className="os-page-surface min-h-[calc(100dvh-36px)] bg-[#FAF8F4]/92 dark:bg-[#101217]/94 backdrop-blur-sm text-[#1A1A18] dark:text-[#F4F3EE] transition-colors duration-300">
            <div className="mx-auto max-w-[1160px] px-4 sm:px-8 lg:px-9 pt-5 sm:pt-8 pb-28 sm:pb-32">
              <Suspense
                fallback={
                  <div className="flex min-h-[55dvh] items-center justify-center text-[13.5px] text-[#6B675E] dark:text-white/55">
                    Loading view…
                  </div>
                }
              >
                {activeSection === 'playground' && (
                  <PlaygroundView
                    onOpenCaseStudy={(study) => openStudyPage(study)}
                  />
                )}
                {activeSection === 'experience' && (
                  <ExperienceView
                    onNotify={showToast}
                    onNavigateContact={() => handleNavigate('contact')}
                  />
                )}
                {activeSection === 'lab' && (
                  <CreativeLabView
                    trailEnabled={trailEnabled}
                    onToggleTrail={() => setTrailEnabled((t) => !t)}
                  />
                )}
                {activeSection === 'contact' && (
                  <ContactView onNotify={showToast} />
                )}
              </Suspense>
            </div>
          </div>
        )}
      </main>

      {/* Desktop Right-Click Context Menu & Draggable Local Sticky Note */}
      <DesktopContextMenu enabled={!selectedStudy && activeSection === 'home'} />
      <StickyNoteWidget visible={!selectedStudy && activeSection === 'home'} />

      {/* Floating Interactive macOS Windows */}
      <OsWindows
        onOpenCaseStudy={openStudyPage}
        onNavigate={handleNavigate}
        onNotify={showToast}
      />

      {/* Portfolio Git Tag Changelog Modal */}
      {changelogOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Portfolio release changelog"
          onClick={() => setChangelogOpen(false)}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0B1F16]/55 backdrop-blur-xs"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="animate-modal-enter w-full max-w-lg rounded-[26px] border border-[#E4DFD3] bg-[#FAF8F4] p-6 shadow-2xl"
          >
            <div className="flex items-center justify-between pb-4 border-b border-[#E8E3D8]">
              <div className="flex items-center gap-2">
                <Terminal className="h-4 w-4 text-[#2F5BFF]" />
                <h2 className="font-mono text-[14px] font-semibold text-[#1A1A18]">
                  ~/portfolio $ git tag
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setChangelogOpen(false)}
                aria-label="Close changelog"
                className="rounded-lg p-1.5 text-[#6B675E] hover:bg-[#EFECE4]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-4 space-y-4">
              {CHANGELOG_RELEASES.map((rel) => (
                <div
                  key={rel.tag}
                  className="rounded-2xl border border-[#E8E3D8] bg-[#F4F1EA] p-4"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2 font-mono text-[13px]">
                      <span className="font-semibold text-[#2F5BFF]">{rel.tag}</span>
                      <span className="text-[#757168]">· {rel.status}</span>
                    </div>
                    <span className="text-[12px] text-[#757168] tabular-nums">
                      {rel.date}
                    </span>
                  </div>
                  <ul className="mt-2.5 space-y-1.5 text-[13px] text-[#4F4D46]">
                    {rel.notes.map((n) => (
                      <li key={n} className="flex items-start gap-2">
                        <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-[#D99A26] shrink-0" />
                        <span>{n}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Share Portfolio Modal */}
      {shareOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Share portfolio"
          onClick={() => setShareOpen(false)}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0B1F16]/55 backdrop-blur-xs"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="animate-modal-enter w-full max-w-md rounded-[26px] border border-[#E4DFD3] bg-[#FAF8F4] p-6 shadow-2xl"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Share2 className="h-4 w-4 text-[#2F5BFF]" />
                <h2 className="font-serif text-[22px] font-semibold text-[#1A1A18]">
                  Share my portfolio
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setShareOpen(false)}
                aria-label="Close share dialog"
                className="rounded-lg p-1.5 text-[#6B675E] hover:bg-[#EFECE4]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-4 flex items-center gap-2 rounded-xl border border-[#DFD9CC] bg-white p-2">
              <span className="flex-1 truncate px-2 font-mono text-[12px] text-[#4F4D46]">
                {getCurrentShareUrl()}
              </span>
              <button
                type="button"
                onClick={handleCopyPortfolioLink}
                className="inline-flex items-center gap-1.5 rounded-lg bg-[#2F5BFF] px-3.5 py-2 text-[12.5px] font-semibold text-white hover:bg-[#1F47D9] transition-colors shrink-0"
              >
                {copiedLink ? (
                  <>
                    <Check className="h-3.5 w-3.5" />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" />
                    <span>Copy Link</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Quick-Jump Command Palette (Cmd/Ctrl+K) */}
      {paletteOpen && (
        <Suspense fallback={null}>
          <CommandPalette
            open={paletteOpen}
            onClose={() => setPaletteOpen(false)}
            onNavigate={handleNavigate}
            onOpenCaseStudy={openStudyPage}
            onOpenShare={() => setShareOpen(true)}
            onOpenChangelog={() => setChangelogOpen(true)}
            onNotify={showToast}
          />
        </Suspense>
      )}

      {/* macOS-style Floating Bottom Dock Navigation */}
      <DockMenu
        activeSection={selectedStudy ? 'playground' : activeSection}
        onSelectSection={handleNavigate}
        onOpenMusic={() => {
          handleNavigate('about');
          let attempts = 0;
          const scrollToRotation = () => {
            const target = document.getElementById('on-rotation');
            if (target) {
              target.scrollIntoView({ behavior: 'smooth', block: 'center' });
              return;
            }
            attempts += 1;
            if (attempts < 40) {
              window.setTimeout(scrollToRotation, 60);
            }
          };
          window.setTimeout(scrollToRotation, 60);
        }}
        onOpenChangelog={() => setChangelogOpen(true)}
        onOpenShare={() => setShareOpen(true)}
        onOpenPalette={() => setPaletteOpen(true)}
        onReplayIntro={() => setReplayIntroToken((t) => t + 1)}
      />

      {/* Subtle Toast Notification */}
      {toastMsg && (
        <div
          role="status"
          className="fixed bottom-[max(5.75rem,calc(env(safe-area-inset-bottom)+4.75rem))] left-1/2 -translate-x-1/2 sm:left-auto sm:translate-x-0 sm:bottom-24 sm:right-6 z-50 max-w-[calc(100vw-24px)] rounded-xl bg-[#11251B] px-4 py-2.5 text-[12.5px] sm:text-[13px] font-medium text-white shadow-lg border border-white/10 text-center sm:text-left"
        >
          {toastMsg}
        </div>
      )}
    </div>
  );
}
