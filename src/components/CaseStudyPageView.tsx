import {
  ArrowLeft,
  ArrowRight,
  Check,
  Copy,
  Lock,
  Mail,
  Search,
  Send,
  Shield,
  Sparkles,
} from 'lucide-react';
import { useEffect, useState } from 'react';
import { CASE_STUDIES, CaseStudy } from '../data/portfolioData';
import { EMAIL_PATTERN, INQUIRY_LIMITS, PUBLIC_CONTACT_EMAIL, submitInquiry } from '../lib/inquiries';
import { useOs } from './os/OsContext';

const REQUEST_EMAIL = PUBLIC_CONTACT_EMAIL;

const RYANAIR_IMAGE_MAP: Record<string, string> = {
  'img/desk-home.jpg': '/assets/aistudio/desk-home_303470a9.jpg',
  'img/desk-dest.jpg': '/assets/aistudio/desk-dest_dff702bd.jpg',
  'img/desk-pax.jpg': '/assets/aistudio/desk-pax_7856a625.jpg',
  'img/desk-cal.jpg': '/assets/aistudio/desk-cal_6f2d3a0f.jpg',
  'img/m1.jpg': '/assets/aistudio/m1_72fba0bb.jpg',
  'img/m2.jpg': '/assets/aistudio/m2_e37335b6.jpg',
  'img/m3.jpg': '/assets/aistudio/m3_d85ab243.jpg',
  'img/m4.jpg': '/assets/aistudio/m4_d3e4be67.jpg',
};

const FENNEL_COLOR_REPLACEMENTS: Array<[string, string]> = [
  ['#F4F2F8', '#FAF8F4'],
  ['#f4f2f8', '#FAF8F4'],
  ['#F6F4FA', '#F4F1EA'],
  ['#f6f4fa', '#F4F1EA'],
  ['#EAE6F4', '#EFECE4'],
  ['#eae6f4', '#EFECE4'],
  ['#E9E4F8', '#FAF8F4'],
  ['#ECE6FA', '#EFECE4'],
  ['#E6E0F7', '#EFECE4'],
  ['#E4DDFA', '#E6E1D6'],
  ['#E7E2F2', '#E6E1D6'],
  ['#DDD8EA', '#E2DDD0'],
  ['#D9D0F7', '#DCE4F8'],
  ['#E2DBF9', '#E6ECFF'],
  ['#C9B8F5', '#C7D6FA'],
  ['#C8C0E4', '#E2DDD0'],
  ['#B5ADD0', '#B5BFB7'],
  ['#ADA6C6', '#A7B2AA'],
  ['#8F87AB', '#757168'],
  ['#6B6483', '#6B675E'],
  ['#5E5873', '#5D5A52'],
  ['#3A2B6B', '#183C2B'],
  ['#342B52', '#264334'],
  ['#2B2152', '#1A1A18'],
  ['#2A2149', '#163024'],
  ['#2a2540', '#163024'],
  ['#1D1731', '#11251B'],
  ['#1B1530', '#0B1F16'],
  ['#17112A', '#0E241A'],
  ['#120E20', '#0B1F16'],
  ['#0B0818', '#081811'],
  ['#4a4560', '#2E4339'],
  ['#3a3550', '#1A3026'],
  ['#16121f', '#0B1F16'],
  ['#F2EEFB', '#FAF8F4'],
  ['#DAD2F5', '#EAE5DA'],
  ['#8F7AE0', '#2F5BFF'],
  ['#8C6BD9', '#2F5BFF'],
  ['#6A5BC2', '#1F47D9'],
  ['#D93A17', '#2F5BFF'],
  ['#FF7A55', '#D99A26'],
  ['#FF9B7D', '#E8B85B'],
  ['#FFE6DE', '#E3EAFF'],
  ['#FFE5D3', '#F5EBD4'],
  ['#FFC9B8', '#C8D6FA'],
  ['#3B2130', '#1C3529'],
  ['#1F7A4D', '#116A47'],
  ['#6FD39A', '#7BD9A8'],
  ['#B7E08A', '#DCEEE4'],
  ['#CDEBA9', '#E3F4EB'],
  ['#E5F3D0', '#EDF5F0'],
];

const FENNEL_THEME_OVERRIDE = `
<link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@500;600;700&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&family=JetBrains+Mono:wght@400;500;600&display=swap" rel="stylesheet">
<style>
  :root,
  :root[data-theme="dark"],
  :root:not([data-theme="light"]) {
    color-scheme: light !important;
    --bg: #FAF8F4 !important;
    --surface: #FFFFFF !important;
    --ink: #1A1A18 !important;
    --muted: #6B675E !important;
    --line: #E6E1D6 !important;
    --accent: #2F5BFF !important;
    --on-accent: #FFFFFF !important;
    --accent-soft: #E3EAFF !important;
    --pist: #DCEEE4 !important;
    --lav: #E3EAFF !important;
    --band: #0B1F16 !important;
    --band-ink: #FAF8F4 !important;
    --band-muted: rgba(250, 248, 244, 0.72) !important;
    --band-line: rgba(255, 255, 255, 0.14) !important;
    --soft: #F4F1EA !important;
    --chip: #EFECE4 !important;
    --chip-ink: #34322E !important;
    --ok: #116A47 !important;
    --warn: #9A6700 !important;
    --inv: #FAF8F4 !important;
    --shadow: 0 1px 0 rgba(26, 26, 24, 0.05), 0 18px 38px -26px rgba(26, 26, 24, 0.28) !important;
    --f-d: "Cormorant Garamond", Georgia, serif !important;
    --f-b: "Plus Jakarta Sans", -apple-system, BlinkMacSystemFont, sans-serif !important;
  }

  body {
    background-color: #FAF8F4 !important;
    background-image: radial-gradient(circle, rgba(168, 146, 114, 0.2) 1.5px, transparent 1.5px) !important;
    background-size: 18px 18px !important;
    color: #1A1A18 !important;
    font-family: "Plus Jakarta Sans", -apple-system, BlinkMacSystemFont, sans-serif !important;
  }

  /* Match hero & dark bands to site forest green + warm amber dot aesthetic */
  .hero {
    background:
      radial-gradient(760px 520px at 78% 36%, rgba(217, 154, 38, 0.22) 0%, transparent 62%),
      radial-gradient(520px 380px at 8% 100%, rgba(47, 91, 255, 0.18) 0%, transparent 70%),
      radial-gradient(circle, rgba(255, 255, 255, 0.07) 1.2px, transparent 1.2px) 0 0 / 18px 18px,
      #0B1F16 !important;
    color: #FAF8F4 !important;
  }

  .hero .pill {
    background: rgba(255, 255, 255, 0.10) !important;
    color: #E3F4EB !important;
  }

  .hero .tag {
    color: rgba(250, 248, 244, 0.80) !important;
  }

  .hero .dots i.on {
    background: #D99A26 !important;
  }

  .hero .float {
    background: #FAF8F4 !important;
    color: #1A1A18 !important;
    border: 1px solid #E6E1D6 !important;
  }

  .hero .float small {
    color: #6B675E !important;
  }

  .band,
  .pst {
    background: #0B1F16 !important;
    color: #FAF8F4 !important;
  }

  .soft {
    background-color: rgba(244, 241, 234, 0.88) !important;
    border-top: 1px solid #E8E3D8;
    border-bottom: 1px solid #E8E3D8;
  }

  .card,
  .sum article,
  .demo,
  .iq {
    border: 1px solid #E6E1D6 !important;
  }

  .band .card {
    border-color: rgba(255, 255, 255, 0.12) !important;
  }

  .phone {
    background: linear-gradient(145deg, #2B4237, #0B1F16 45%, #1E3329) !important;
  }

  .ui {
    --u-ink: #1A1A18 !important;
    --u-mut: #6B675E !important;
    --u-ln: #E6E1D6 !important;
    --u-bg: #FAF8F4 !important;
    --u-ac: #2F5BFF !important;
    --u-pist: #DCEEE4 !important;
    --u-lav: #E3EAFF !important;
  }

  /* Hide previous/next fake links & duplicate top nav bars */
  #more,
  .pn,
  .nav {
    display: none !important;
  }
</style>
`;

const DARK_IFRAME_OVERRIDE = `
<style id="sakshi-dark-override">
  :root,
  html,
  body {
    color-scheme: dark !important;
    --bg: #111318 !important;
    --bg2: #171B22 !important;
    --card: #1B2029 !important;
    --surf: #1B2029 !important;
    --surface: #1B2029 !important;
    --ink: #F2F1EC !important;
    --text: #F2F1EC !important;
    --muted: rgba(242, 241, 236, 0.72) !important;
    --line: rgba(255, 255, 255, 0.12) !important;
    --border: rgba(255, 255, 255, 0.12) !important;
    background-color: #111318 !important;
    color: #F2F1EC !important;
  }
  body :is(section, header, footer, main, nav, article, aside, .sec, .hero, .wrap, .band) {
    background-color: #111318 !important;
    color: #F2F1EC !important;
  }
  body :is(.card, .panel, .box, .tile, .kpi, .stat, .metric, .quote, .step, .chip, .pill, .callout, .tbl, table, tr, td, th) {
    background-color: #191D25 !important;
    color: #F2F1EC !important;
    border-color: rgba(255, 255, 255, 0.12) !important;
  }
  body :is(h1, h2, h3, h4, h5, h6, strong, b) {
    color: #F7F6F1 !important;
  }
  body :is(p, li, span, td, small, figcaption) {
    color: rgba(242, 241, 236, 0.84) !important;
  }
  body img {
    filter: brightness(0.92) contrast(1.03);
  }
</style>
`;

const RYANAIR_CLEAN_OVERRIDE = `
<style>
  .hdr,
  .prog,
  .pn,
  .ftr,
  section:has(.pn) {
    display: none !important;
  }
  html {
    scroll-padding-top: 20px !important;
  }
  body {
    background-color: #FAF8F4 !important;
  }
</style>
`;

interface CaseStudyPageViewProps {
  study: CaseStudy;
  onBackToCaseStudies: () => void;
  onSelectStudy: (study: CaseStudy) => void;
  onNotify?: (msg: string) => void;
}

export function CaseStudyPageView({
  study,
  onBackToCaseStudies,
  onSelectStudy,
  onNotify,
}: CaseStudyPageViewProps) {
  const { prefs } = useOs();
  const isDark = prefs.darkMode;
  const currentIdx = CASE_STUDIES.findIndex((c) => c.id === study.id);
  const prevStudy =
    CASE_STUDIES[((currentIdx >= 0 ? currentIdx : 0) - 1 + CASE_STUDIES.length) % CASE_STUDIES.length];
  const nextStudy =
    CASE_STUDIES[(currentIdx >= 0 ? currentIdx + 1 : 0) % CASE_STUDIES.length];

  // Keyboard Left/Right navigation between case studies
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (target && ['INPUT', 'TEXTAREA', 'SELECT'].includes(target.tagName)) return;
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      if (e.key === 'ArrowRight') {
        e.preventDefault();
        onSelectStudy(nextStudy);
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        onSelectStudy(prevStudy);
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [nextStudy, prevStudy, onSelectStudy]);

  // Neo interactive state
  const [neoQuery, setNeoQuery] = useState('');
  const [neoRole, setNeoRole] = useState<'New Hire' | 'Designer' | 'Manager'>('Designer');
  const [iaTab, setIaTab] = useState<'after' | 'before'>('after');

  // NDA Request Access form state
  const [reqName, setReqName] = useState('');
  const [reqEmail, setReqEmail] = useState('');
  const [reqCompany, setReqCompany] = useState('');
  const [reqNote, setReqNote] = useState('');
  const [reqSubmitted, setReqSubmitted] = useState(false);
  const [reqSaving, setReqSaving] = useState(false);
  const [reqError, setReqError] = useState<string | null>(null);
  const [reqCopied, setReqCopied] = useState(false);

  // Patched iframe sources
  const [fennelSrcDoc, setFennelSrcDoc] = useState<string | null>(null);
  const [ryanairSrcDoc, setRyanairSrcDoc] = useState<string | null>(null);
  const [ryanairError, setRyanairError] = useState<string | null>(null);

  useEffect(() => {
    if (study.id !== 'fennel') return;
    let cancelled = false;
    fetch('/assets/aistudio/Fennel_Case_Study_8114f881.html')
      .then((res) => (res.ok ? res.text() : Promise.reject(new Error('Failed to load'))))
      .then((html) => {
        if (cancelled) return;
        let patched = html.replace(/<section id="more">[\s\S]*?<\/section>/i, '');
        for (const [from, to] of FENNEL_COLOR_REPLACEMENTS) {
          patched = patched.split(from).join(to);
        }
        const themeAttr = isDark ? 'dark' : 'light';
        const darkCss = isDark ? DARK_IFRAME_OVERRIDE : '';
        patched = patched.replace(
          /<\/head>/i,
          `${FENNEL_THEME_OVERRIDE}${darkCss}<script>try{document.documentElement.setAttribute('data-theme','${themeAttr}')}catch(e){}</script></head>`,
        );
        setFennelSrcDoc(patched);
      })
      .catch(() => {
        if (!cancelled) setFennelSrcDoc(null);
      });
    return () => {
      cancelled = true;
    };
  }, [study.id, isDark]);

  useEffect(() => {
    if (study.id !== 'ryanair') return;
    let cancelled = false;
    setRyanairError(null);
    fetch('/assets/aistudio/ryanair_bfa0d95f.html')
      .then((res) => (res.ok ? res.text() : Promise.reject(new Error(`HTTP ${res.status}`))))
      .then((html) => {
        if (cancelled) return;
        let patched = html;
        const origin = window.location.origin;
        for (const [rel, abs] of Object.entries(RYANAIR_IMAGE_MAP)) {
          patched = patched.split(rel).join(`${origin}${abs}`);
        }
        const anchorScript = `<script>document.addEventListener('click',function(e){var a=e.target&&e.target.closest?e.target.closest('a[href^="#"]'):null;if(!a)return;var id=a.getAttribute('href').slice(1);if(!id)return;var t=document.getElementById(id);if(t){e.preventDefault();t.scrollIntoView({behavior:'smooth',block:'start'});}},true);</script>`;
        const darkCss = isDark ? DARK_IFRAME_OVERRIDE : '';
        const themeAttr = isDark ? 'dark' : 'light';
        patched = patched.replace(
          /<\/head>/i,
          `${RYANAIR_CLEAN_OVERRIDE}${darkCss}${anchorScript}<script>try{document.documentElement.setAttribute('data-theme','${themeAttr}')}catch(e){}</script></head>`,
        );
        setRyanairSrcDoc(patched);
      })
      .catch(() => {
        if (!cancelled) {
          setRyanairSrcDoc(null);
          setRyanairError('Unable to load the Ryanair UX case study right now. Please refresh and try again.');
        }
      });
    return () => {
      cancelled = true;
    };
  }, [study.id, isDark]);

  const neoApps = [
    {
      name: 'First-Week Checklist',
      tag: 'Onboarding',
      detail: 'Laptop setup, buddy intro & security steps in one view',
      roles: ['New Hire'],
    },
    {
      name: 'Figma Systems',
      tag: 'Design',
      detail: '48 semantic tokens, variables & live component docs',
      roles: ['New Hire', 'Designer'],
    },
    {
      name: 'PTO & Leave',
      tag: 'People',
      detail: '2-tap leave requests synced with squad calendar',
      roles: ['New Hire', 'Designer', 'Manager'],
    },
    {
      name: 'Squad Approvals',
      tag: 'Leadership',
      detail: '2 pending items surfaced right inside morning briefing',
      roles: ['Manager'],
    },
    {
      name: 'Critique Schedule',
      tag: 'Design Ops',
      detail: 'Outcome-first review slots & async pre-read decks',
      roles: ['Designer', 'Manager'],
    },
    {
      name: 'IT Helpdesk',
      tag: 'Support',
      detail: 'Guided intake cards resolving tickets 2.1x faster',
      roles: ['New Hire', 'Designer', 'Manager'],
    },
    {
      name: 'Quarterly OKRs',
      tag: 'Strategy',
      detail: 'Cross-squad milestones linked to shipped outcomes',
      roles: ['Manager'],
    },
  ].filter(
    (app) =>
      app.roles.includes(neoRole) &&
      `${app.name} ${app.tag} ${app.detail}`.toLowerCase().includes(neoQuery.toLowerCase()),
  );

  const ndaSubject = `NDA Access Request: ${study.title} Case Studies — ${reqName || 'Reviewer'}`;
  const ndaBody = [
    `Hi Sakshi,`,
    ``,
    `I'd like to request view-only access to the ${study.title} case studies (under NDA).`,
    ``,
    `Name: ${reqName}`,
    `Work Email: ${reqEmail}`,
    `Company / Role: ${reqCompany}`,
    reqNote.trim() ? `Context: ${reqNote.trim()}` : null,
    ``,
    `Thank you!`,
  ]
    .filter((line) => line !== null)
    .join('\n');

  const mailtoHref = `mailto:${REQUEST_EMAIL}?subject=${encodeURIComponent(ndaSubject)}&body=${encodeURIComponent(ndaBody)}`;

  const handleNdaSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setReqError(null);
    const cleanName = reqName.trim();
    const cleanEmail = reqEmail.trim();
    const cleanCompany = reqCompany.trim();
    const cleanNote = reqNote.trim();
    if (!cleanName || !cleanEmail || !cleanCompany) {
      setReqError('Please enter your name, work email, and company/role.');
      return;
    }
    if (!EMAIL_PATTERN.test(cleanEmail)) {
      setReqError('Please enter a valid work email address.');
      return;
    }
    setReqSaving(true);
    try {
      await submitInquiry({
        kind: 'nda',
        name: cleanName,
        email: cleanEmail,
        subject: `${study.title} NDA Access`,
        company: cleanCompany,
        studyId: study.id,
        message: cleanNote || undefined,
      });
      setReqSubmitted(true);
      onNotify?.("NDA request saved privately to Sakshi's inbox");
    } catch {
      setReqError('Could not save your request right now. Please send it via email below.');
      onNotify?.('Could not save request — try email or copy instead');
    } finally {
      setReqSaving(false);
    }
  };

  const handleCopyNdaRequest = async () => {
    const fullText = `To: ${REQUEST_EMAIL}\nSubject: ${ndaSubject}\n\n${ndaBody}`;
    try {
      await navigator.clipboard.writeText(fullText);
      setReqCopied(true);
      onNotify?.('Request details copied to clipboard');
      window.setTimeout(() => setReqCopied(false), 2200);
    } catch {
      onNotify?.(`Email your request directly to ${REQUEST_EMAIL}`);
    }
  };

  return (
    <div className="min-h-[100dvh] w-full flex flex-col pb-24 sm:pb-28">
      {/* Compact Back, Prev/Next & Title Case Study Navigation Bar */}
      <nav
        aria-label="Case study navigation"
        className="sticky top-[36px] z-20 flex h-[52px] items-center justify-between gap-2 border-b border-[#E8E3D8] dark:border-white/10 bg-[#F7F5EF]/95 dark:bg-[#14171D]/95 backdrop-blur-md px-3 sm:px-6 transition-colors"
      >
        <div className="flex items-center gap-2 min-w-0">
          <button
            type="button"
            onClick={onBackToCaseStudies}
            data-cursor="Back"
            className="inline-flex items-center gap-1.5 rounded-xl border border-[#DFD9CC] dark:border-white/14 bg-[#FAF8F4] dark:bg-white/8 px-3 py-1.5 text-[12.5px] font-medium text-[#1A1A18] dark:text-white transition-colors hover:bg-white dark:hover:bg-white/14 hover:text-[#2F5BFF] whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2F5BFF]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Back</span>
          </button>
          <span className="hidden md:inline font-serif text-[16px] font-semibold text-[#1A1A18] dark:text-white truncate">
            {study.title}
          </span>
        </div>

        <div className="flex items-center gap-1.5 shrink-0">
          <span className="hidden lg:inline mr-2 text-[11px] font-mono text-[#7A756B] dark:text-white/45 tabular-nums">
            {currentIdx + 1} / {CASE_STUDIES.length}
          </span>
          <button
            type="button"
            onClick={() => onSelectStudy(prevStudy)}
            aria-label={`Previous: ${prevStudy.shortTitle ?? prevStudy.title}`}
            title={`Previous: ${prevStudy.shortTitle ?? prevStudy.title} (←)`}
            data-cursor="Prev"
            className="inline-flex items-center gap-1.5 rounded-xl border border-[#DFD9CC] dark:border-white/14 bg-[#FAF8F4] dark:bg-white/8 px-2.5 sm:px-3 py-1.5 text-[12px] font-medium text-[#1A1A18] dark:text-white transition-colors hover:bg-white dark:hover:bg-white/14 whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2F5BFF]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">{prevStudy.shortTitle ?? prevStudy.title}</span>
          </button>
          <button
            type="button"
            onClick={() => onSelectStudy(nextStudy)}
            title={`Next: ${nextStudy.shortTitle ?? nextStudy.title} (→)`}
            data-cursor="Next"
            className="inline-flex items-center gap-1.5 rounded-xl bg-[#0B1F16] dark:bg-white px-3 sm:px-3.5 py-1.5 text-[12px] font-medium text-[#FAF8F4] dark:text-[#111110] transition-colors hover:opacity-90 whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2F5BFF]"
          >
            {nextStudy.isLocked && <Lock className="h-3 w-3 text-[#F5D799] dark:text-[#B7791F]" />}
            <span className="hidden sm:inline">{nextStudy.shortTitle ?? nextStudy.title}</span>
            <span className="sm:hidden">Next</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </div>
      </nav>

      {/* Slim Key-Impact & Context Strip across all case studies */}
      <div className="border-b border-[#E8E3D8] dark:border-white/10 bg-[#FFFDF8] dark:bg-[#171A21] px-4 sm:px-6 py-2.5 transition-colors">
        <div className="mx-auto flex max-w-[1180px] flex-wrap items-center justify-between gap-x-6 gap-y-2 text-[12px]">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-0.5 text-[#5D5A52] dark:text-white/65">
            <span className="font-semibold text-[#1A1A18] dark:text-white">{study.role}</span>
            <span aria-hidden="true" className="opacity-40">&middot;</span>
            <span>{study.timeline}</span>
          </div>
          {study.outcomes.length > 0 && (
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
              {study.outcomes.slice(0, 3).map((m) => (
                <div key={m.label} className="inline-flex items-baseline gap-1.5 whitespace-nowrap">
                  <span className="font-semibold text-[#1A1A18] dark:text-[#F5D799] tabular-nums">
                    {m.value}
                  </span>
                  <span className="text-[11px] text-[#7A756B] dark:text-white/50">
                    {m.label}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* 1. Fennel — Warm/Dark-Synced Interactive Case Study */}
      {study.id === 'fennel' &&
        (fennelSrcDoc ? (
          <iframe
            key={`fennel-${isDark ? 'dark' : 'light'}`}
            srcDoc={fennelSrcDoc}
            title="Fennel Case Study"
            className={`w-full h-[calc(100dvh-152px)] lg:h-[calc(100dvh-100px)] border-0 block transition-colors ${
              isDark ? 'bg-[#111318]' : 'bg-[#FAF8F4]'
            }`}
          />
        ) : (
          <div className="flex h-[calc(100dvh-152px)] lg:h-[calc(100dvh-100px)] items-center justify-center text-[14px] text-[#6B675E] dark:text-white/55">
            Loading Fennel Case Study…
          </div>
        ))}

      {/* 2. Ryanair UX — Dark-Synced Interactive HTML Case Study */}
      {study.id === 'ryanair' &&
        (ryanairSrcDoc ? (
          <iframe
            key={`ryanair-${isDark ? 'dark' : 'light'}`}
            srcDoc={ryanairSrcDoc}
            title="Ryanair UX Case Study"
            className={`w-full h-[calc(100dvh-152px)] lg:h-[calc(100dvh-100px)] border-0 block transition-colors ${
              isDark ? 'bg-[#111318]' : 'bg-[#FAF8F4]'
            }`}
          />
        ) : (
          <div className="flex h-[calc(100dvh-152px)] lg:h-[calc(100dvh-100px)] items-center justify-center px-6 text-center text-[14px] text-[#6B675E] dark:text-white/55">
            {ryanairError ?? 'Loading Ryanair UX Case Study…'}
          </div>
        ))}

      {/* 3. Neo — Full-Page Enterprise Launchpad Case Study */}
      {study.id === 'neo' && (
        <div className="mx-auto w-full max-w-[1040px] px-5 sm:px-8 py-8 sm:py-10 space-y-10">
          <section className="rounded-[28px] bg-[#11251B] p-7 sm:p-10 text-white">
            <div className="text-[12px] font-mono uppercase tracking-wider text-[#A7E6C5]">
              {study.domain} &middot; {study.timeline} &middot; {study.role}
            </div>
            <h1 className="mt-2 font-serif text-[32px] sm:text-[36px] font-semibold tracking-tight leading-tight">
              {study.title}
            </h1>
            <p className="mt-2 max-w-2xl text-[14px] leading-relaxed text-white/85">
              {study.summary}
            </p>

            <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-4">
              {study.outcomes.map((m) => (
                <div
                  key={m.label}
                  className="rounded-2xl border border-white/15 bg-white/8 p-4"
                >
                  <div className="text-[30px] font-bold text-[#D99A26] tabular-nums leading-none">
                    {m.value}
                  </div>
                  <div className="mt-2 text-[13.5px] font-semibold">{m.label}</div>
                  <div className="mt-0.5 text-[12px] text-white/65">{m.context}</div>
                </div>
              ))}
            </div>
          </section>

          {/* Interactive Prototype */}
          <section className="rounded-[24px] border border-[#E6E1D6] bg-white p-6 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="font-serif text-[22px] sm:text-[24px] font-semibold tracking-tight flex items-center gap-2 leading-tight">
                  <Sparkles className="h-4 w-4 text-[#2F5BFF]" />
                  <span>Interactive Role-Adaptive Launchpad</span>
                </h2>
                <p className="text-[13px] text-[#6B675E]">
                  Switch roles or search below to see how Neo adapts widgets to daily intent
                </p>
              </div>

              <div className="flex flex-wrap sm:inline-flex rounded-xl bg-[#EFECE4] p-1 gap-0.5">
                {(['New Hire', 'Designer', 'Manager'] as const).map((r) => (
                  <button
                    key={r}
                    type="button"
                    onClick={() => setNeoRole(r)}
                    className={`rounded-lg px-3 sm:px-3.5 py-1.5 text-[12px] font-semibold transition-colors whitespace-nowrap ${
                      neoRole === r ? 'bg-[#172219] text-white' : 'text-[#5D5A52]'
                    }`}
                  >
                    {r} View
                  </button>
                ))}
              </div>
            </div>

            <div className="rounded-2xl bg-[#101C14] p-4 sm:p-5 text-white space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center gap-3">
                <div className="relative flex-1">
                  <Search className="h-4 w-4 text-white/50 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={neoQuery}
                    onChange={(e) => setNeoQuery(e.target.value)}
                    placeholder="Command-K quick launch apps, critiques, or colleagues..."
                    className="w-full rounded-xl bg-white/10 border border-white/15 pl-10 pr-4 py-2.5 text-[16px] sm:text-[13px] text-white placeholder:text-white/45 focus:outline-none focus:ring-2 focus:ring-[#C9DFC5]"
                  />
                </div>
                <span className="font-mono text-[11px] text-[#C9DFC5] shrink-0 tabular-nums">
                  {neoApps.length} {neoApps.length === 1 ? 'card' : 'cards'} shown
                </span>
              </div>

              {neoApps.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {neoApps.map((app) => (
                    <div
                      key={app.name}
                      className="rounded-xl bg-white/8 border border-white/12 p-3.5 flex flex-col justify-between gap-1.5 transition-colors hover:bg-white/12"
                    >
                      <div>
                        <div className="flex items-center justify-between gap-2">
                          <div className="text-[14px] font-semibold">{app.name}</div>
                        </div>
                        <div className="text-[11px] font-mono uppercase tracking-wider text-[#C9DFC5] mt-0.5">
                          {app.tag}
                        </div>
                      </div>
                      <p className="text-[12px] leading-snug text-white/70">{app.detail}</p>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="rounded-xl border border-white/10 bg-white/5 px-4 py-6 text-center text-[13px] text-white/65">
                  No portal cards match &ldquo;{neoQuery}&rdquo; in {neoRole} view.
                </div>
              )}
            </div>
          </section>

          {/* Challenge & Research */}
          <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="rounded-[22px] border border-[#E6E1D6] bg-[#F4F1EA] p-6">
              <h2 className="font-serif text-[22px] sm:text-[24px] font-semibold tracking-tight leading-tight">The Challenge</h2>
              <p className="mt-2.5 text-[14px] leading-relaxed text-[#4F4D46]">
                {study.challenge}
              </p>
            </div>
            <div className="rounded-[22px] border border-[#E6E1D6] bg-[#F4F1EA] p-6">
              <h2 className="font-serif text-[22px] sm:text-[24px] font-semibold tracking-tight leading-tight">Research Insights</h2>
              <ul className="mt-3 space-y-2.5 text-[13.5px] text-[#4F4D46]">
                {study.researchInsights.map((ins) => (
                  <li key={ins} className="flex items-start gap-2.5">
                    <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-[#2F5BFF] shrink-0" />
                    <span>{ins}</span>
                  </li>
                ))}
              </ul>
            </div>
          </section>

          {/* IA Evolution */}
          <section className="rounded-[24px] border border-[#E6E1D6] bg-[#F4F1EA] p-6 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h2 className="font-serif text-[22px] sm:text-[24px] font-semibold tracking-tight leading-tight">Information Architecture Evolution</h2>
              <div className="inline-flex rounded-xl bg-[#E7E2D6] p-1">
                <button
                  type="button"
                  onClick={() => setIaTab('before')}
                  className={`rounded-lg px-3 py-1 text-[12px] font-medium ${
                    iaTab === 'before' ? 'bg-white text-[#1A1A18]' : 'text-[#6B675E]'
                  }`}
                >
                  Before Overhaul
                </button>
                <button
                  type="button"
                  onClick={() => setIaTab('after')}
                  className={`rounded-lg px-3 py-1 text-[12px] font-medium ${
                    iaTab === 'after' ? 'bg-[#11251B] text-white' : 'text-[#6B675E]'
                  }`}
                >
                  After Redesign
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {(iaTab === 'after' ? study.iaAfter : study.iaBefore).map((item, idx) => (
                <div
                  key={item}
                  className="rounded-xl border border-[#E3DDD0] bg-[#FAF8F4] p-4 text-[13.5px]"
                >
                  <div className="font-mono text-[11px] text-[#2F5BFF] mb-1.5">0{idx + 1}</div>
                  {item}
                </div>
              ))}
            </div>
          </section>

          {/* Design System Pillars & Key Highlights */}
          <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {study.highlights.map((item) => (
              <div
                key={item.title}
                className="rounded-[22px] border border-[#B7D1B2] bg-[#C9DFC5]/55 p-6 space-y-2"
              >
                <div className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-[#3E5241]">
                  Design Decision
                </div>
                <h3 className="font-serif text-[20px] font-semibold tracking-tight text-[#19241B]">
                  {item.title}
                </h3>
                <p className="text-[13.5px] leading-relaxed text-[#3E5241]">
                  {item.detail}
                </p>
              </div>
            ))}
          </section>

          {/* Architecture & Governance Snapshot */}
          <section className="rounded-[24px] border border-[#E6E1D6] bg-white p-6 space-y-4">
            <div>
              <h2 className="font-serif text-[22px] sm:text-[24px] font-semibold tracking-tight leading-tight text-[#1A1A18]">
                System &amp; Rollout Foundations
              </h2>
              <p className="mt-1 text-[13px] text-[#6B675E]">
                How Neo scaled cleanly across 1,400+ employees without fragmenting squads
              </p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="rounded-2xl border border-[#EAE5DA] bg-[#FAF8F4] p-4">
                <div className="text-[22px] font-bold text-[#172219] tabular-nums">48</div>
                <div className="text-[12.5px] font-semibold text-[#1A1A18] mt-0.5">
                  Semantic Tokens
                </div>
                <p className="mt-1 text-[12px] text-[#6B675E] leading-relaxed">
                  Shared color, spacing, and elevation tokens supporting light paper and dark forest themes.
                </p>
              </div>
              <div className="rounded-2xl border border-[#EAE5DA] bg-[#FAF8F4] p-4">
                <div className="text-[22px] font-bold text-[#172219] tabular-nums">420</div>
                <div className="text-[12.5px] font-semibold text-[#1A1A18] mt-0.5">
                  Search Logs Audited
                </div>
                <p className="mt-1 text-[12px] text-[#6B675E] leading-relaxed">
                  Replaced guesswork navigation with the top 12 real daily intents employees actually search.
                </p>
              </div>
              <div className="rounded-2xl border border-[#EAE5DA] bg-[#FAF8F4] p-4">
                <div className="text-[22px] font-bold text-[#172219] tabular-nums">14 → 1</div>
                <div className="text-[12.5px] font-semibold text-[#1A1A18] mt-0.5">
                  Unified Entry Point
                </div>
                <p className="mt-1 text-[12px] text-[#6B675E] leading-relaxed">
                  Collapsed scattered intranet folders, HR links, and Slack updates into one calm home.
                </p>
              </div>
            </div>
          </section>
        </div>
      )}

      {/* 4. AI Design Ops — Locked NDA Request Gate */}
      {study.isLocked && (
        <div className="mx-auto w-full max-w-[920px] px-5 sm:px-8 py-8 sm:py-12">
          <div className="rounded-[28px] border border-[#E2DDD0] bg-[#F4F1EA] overflow-hidden shadow-[0_18px_46px_rgba(11,31,22,0.08)] grid grid-cols-1 lg:grid-cols-12">
            {/* Left Dark NDA Explanation Panel */}
            <section className="lg:col-span-5 bg-[#0B1F16] p-7 sm:p-8 text-white flex flex-col justify-between gap-8">
              <div className="space-y-5">
                <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl border border-[#D99A26]/45 bg-white/8">
                  <Lock className="h-5 w-5 text-[#F5D799]" />
                </div>

                <div>
                  <div className="font-mono text-[10.5px] uppercase tracking-[0.16em] text-[#F5D799]">
                    Protected &middot; Under NDA
                  </div>
                  <h1 className="mt-2 font-serif text-[32px] sm:text-[36px] font-semibold tracking-tight leading-tight text-white">
                    {study.title}
                  </h1>
                </div>

                <p className="text-[14px] leading-relaxed text-white/80">
                  These enterprise AI workflow case studies are protected under client NDAs and are
                  not published publicly. Request view-only access below — I review every request
                  personally and share a private copy manually.
                </p>
              </div>

              <div className="space-y-3 pt-6 border-t border-white/12">
                <div className="flex items-start gap-2.5 text-[12.5px] text-white/75">
                  <Shield className="h-4 w-4 text-[#A7E6C5] shrink-0 mt-0.5" />
                  <span>View-only link sent manually after review to protect confidential work.</span>
                </div>
                <div className="flex items-center gap-2 text-[12.5px] text-white/70">
                  <Mail className="h-4 w-4 text-[#D99A26] shrink-0" />
                  <span className="truncate font-mono text-[11.5px]">{REQUEST_EMAIL}</span>
                </div>
                <div className="pt-2">
                  <a
                    href={mailtoHref}
                    data-cursor="Email"
                    className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-[#D99A26] px-4 py-2.5 text-[13px] font-semibold text-[#0B1F16] hover:bg-[#E5AA3B] transition-colors"
                  >
                    <Mail className="h-4 w-4" />
                    <span>Request NDA Access</span>
                  </a>
                </div>
              </div>
            </section>

            {/* Right Request Access Form */}
            <section className="lg:col-span-7 p-7 sm:p-8 bg-[#FAF8F4]">
              {reqSubmitted ? (
                <div className="h-full flex flex-col justify-center space-y-5 py-4">
                  <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-[#E3F4EB] text-[#116A47]">
                    <Check className="h-6 w-6" />
                  </div>

                  <div>
                    <h2 className="font-serif text-[22px] sm:text-[24px] font-semibold tracking-tight text-[#1A1A18] leading-tight">
                      Saved privately to Sakshi&apos;s inbox
                    </h2>
                    <p className="mt-1.5 text-[14px] leading-relaxed text-[#6B675E]">
                      Once reviewed, I&apos;ll send the view-only link to{' '}
                      <span className="font-semibold text-[#1A1A18]">{reqEmail}</span>. You can also
                      follow up via email to{' '}
                      <span className="font-semibold text-[#1A1A18]">{REQUEST_EMAIL}</span>.
                    </p>
                  </div>

                  <div className="rounded-2xl border border-[#E6E1D6] bg-white p-4 text-[12.5px] text-[#4F4D46] space-y-1.5">
                    <div>
                      <span className="font-semibold text-[#1A1A18]">Name:</span> {reqName}
                    </div>
                    <div>
                      <span className="font-semibold text-[#1A1A18]">Email:</span> {reqEmail}
                    </div>
                    <div>
                      <span className="font-semibold text-[#1A1A18]">Company / Role:</span>{' '}
                      {reqCompany}
                    </div>
                    {reqNote.trim() && (
                      <div>
                        <span className="font-semibold text-[#1A1A18]">Context:</span> {reqNote}
                      </div>
                    )}
                  </div>

                  <div className="flex flex-wrap items-center gap-3 pt-1">
                    <a
                      href={mailtoHref}
                      className="inline-flex items-center gap-2 rounded-xl bg-[#2F5BFF] px-5 py-2.5 text-[13px] font-semibold text-white hover:bg-[#1F47D9] transition-colors"
                    >
                      <Mail className="h-4 w-4" />
                      <span>Send Request via Email</span>
                    </a>

                    <button
                      type="button"
                      onClick={handleCopyNdaRequest}
                      className="inline-flex items-center gap-1.5 rounded-xl border border-[#DFD9CC] bg-white px-4 py-2.5 text-[13px] font-medium text-[#1A1A18] hover:bg-[#EFECE4] transition-colors"
                    >
                      {reqCopied ? (
                        <>
                          <Check className="h-4 w-4 text-[#116A47]" />
                          <span>Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-4 w-4" />
                          <span>Copy Details</span>
                        </>
                      )}
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={() => setReqSubmitted(false)}
                    className="self-start text-[12.5px] font-medium text-[#6B675E] underline underline-offset-4 hover:text-[#1A1A18]"
                  >
                    Edit request details
                  </button>
                </div>
              ) : (
                <form onSubmit={handleNdaSubmit} className="space-y-4">
                  <div>
                    <h2 className="font-serif text-[22px] sm:text-[24px] font-semibold tracking-tight text-[#1A1A18] leading-tight">
                      Request view-only access
                    </h2>
                    <p className="mt-1 text-[13.5px] text-[#6B675E]">
                      Share a few quick details so I know where to send the private link.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-1">
                    <div>
                      <label
                        htmlFor="nda-name"
                        className="block text-[12.5px] font-semibold text-[#1A1A18] mb-1.5"
                      >
                        Full name
                      </label>
                      <input
                        id="nda-name"
                        type="text"
                        required
                        maxLength={INQUIRY_LIMITS.nameMax}
                        value={reqName}
                        onChange={(e) => setReqName(e.target.value)}
                        placeholder="Alex Rivera"
                        className="w-full rounded-xl border border-[#DFD9CC] bg-white px-3.5 py-2.5 text-[16px] sm:text-[13.5px] text-[#1A1A18] placeholder:text-[#9D978B] focus:outline-none focus:ring-2 focus:ring-[#2F5BFF]"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="nda-email"
                        className="block text-[12.5px] font-semibold text-[#1A1A18] mb-1.5"
                      >
                        Work email
                      </label>
                      <input
                        id="nda-email"
                        type="email"
                        required
                        maxLength={INQUIRY_LIMITS.emailMax}
                        value={reqEmail}
                        onChange={(e) => setReqEmail(e.target.value)}
                        placeholder="alex@company.com"
                        className="w-full rounded-xl border border-[#DFD9CC] bg-white px-3.5 py-2.5 text-[16px] sm:text-[13.5px] text-[#1A1A18] placeholder:text-[#9D978B] focus:outline-none focus:ring-2 focus:ring-[#2F5BFF]"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="nda-company"
                      className="block text-[12.5px] font-semibold text-[#1A1A18] mb-1.5"
                    >
                      Company &amp; role
                    </label>
                    <input
                      id="nda-company"
                      type="text"
                      required
                      maxLength={INQUIRY_LIMITS.companyMax}
                      value={reqCompany}
                      onChange={(e) => setReqCompany(e.target.value)}
                      placeholder="Design Director, Acme Corp"
                      className="w-full rounded-xl border border-[#DFD9CC] bg-white px-3.5 py-2.5 text-[16px] sm:text-[13.5px] text-[#1A1A18] placeholder:text-[#9D978B] focus:outline-none focus:ring-2 focus:ring-[#2F5BFF]"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="nda-note"
                      className="block text-[12.5px] font-semibold text-[#1A1A18] mb-1.5"
                    >
                      Reason for request <span className="font-normal text-[#8A857A]">(optional)</span>
                    </label>
                    <textarea
                      id="nda-note"
                      rows={3}
                      maxLength={INQUIRY_LIMITS.messageMax}
                      value={reqNote}
                      onChange={(e) => setReqNote(e.target.value)}
                      placeholder="Hiring review, portfolio walkthrough, or collaboration..."
                      className="w-full rounded-xl border border-[#DFD9CC] bg-white px-3.5 py-2.5 text-[16px] sm:text-[13.5px] text-[#1A1A18] placeholder:text-[#9D978B] focus:outline-none focus:ring-2 focus:ring-[#2F5BFF] resize-none"
                    />
                  </div>

                  {reqError && (
                    <div className="rounded-xl border border-[#DC2626]/25 bg-[#FEF2F2] px-3.5 py-2.5 text-[12.5px] text-[#991B1B] flex flex-wrap items-center justify-between gap-2">
                      <span>{reqError}</span>
                      <a href={mailtoHref} className="font-semibold underline underline-offset-2 whitespace-nowrap">
                        Email directly
                      </a>
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={reqSaving}
                    data-cursor="Request"
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl bg-[#0B1F16] px-5 py-3 text-[13px] font-semibold text-[#FAF8F4] hover:bg-[#173527] disabled:opacity-60 transition-colors"
                  >
                    <Send className="h-4 w-4 text-[#F5D799]" />
                    <span>{reqSaving ? 'Saving request…' : 'Request View-Only Access'}</span>
                  </button>
                </form>
              )}
            </section>
          </div>
        </div>
      )}
    </div>
  );
}
