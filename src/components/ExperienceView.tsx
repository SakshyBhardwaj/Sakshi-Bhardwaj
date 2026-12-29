import {
  Check,
  ChevronDown,
  Copy,
  Download,
  FileText,
  Linkedin,
  Mail,
  X,
} from 'lucide-react';
import { useEffect, useState } from 'react';
import { EXPERIENCE_COMPANIES } from '../data/portfolioData';

interface ExperienceViewProps {
  onNotify?: (msg: string) => void;
  onNavigateContact?: () => void;
}

export function ExperienceView({ onNotify, onNavigateContact }: ExperienceViewProps) {
  const [expandedIds, setExpandedIds] = useState<Record<string, boolean>>({
    gemini: true,
  });
  const [resumeOpen, setResumeOpen] = useState(false);
  const [copiedResumeLink, setCopiedResumeLink] = useState(false);

  useEffect(() => {
    if (!resumeOpen) return;
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setResumeOpen(false);
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [resumeOpen]);

  const toggleCompany = (id: string) => {
    setExpandedIds((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  const handleCopyResumeLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopiedResumeLink(true);
      onNotify?.('Resume link copied to clipboard');
      window.setTimeout(() => setCopiedResumeLink(false), 2000);
    } catch {
      onNotify?.('Copy the portfolio URL from your browser address bar');
    }
  };

  const handlePrintResumePdf = () => {
    const resumeHtml = `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <title>Sakshi Bhardwaj — Resume</title>
  <link href="https://fonts.googleapis.com/css2?family=Pinyon+Script&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap" rel="stylesheet" />
  <style>
    @page { margin: 18mm 16mm; }
    * { box-sizing: border-box; }
    body { font-family: "Plus Jakarta Sans", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif; color: #1A1A18; margin: 0; padding: 0; line-height: 1.5; font-size: 12.5px; }
    h1 { font-family: "Snell Roundhand", "Pinyon Script", cursive; font-size: 40px; font-weight: 400; margin: 0 0 2px; line-height: 1.15; letter-spacing: -0.03em; }
    .sub { color: #5D5A52; font-size: 13.5px; margin-top: 3px; font-weight: 500; }
    .meta { color: #6B675E; font-size: 12px; margin-top: 8px; padding-bottom: 14px; border-bottom: 1.5px solid #E6E1D6; }
    h2 { font-size: 10px; font-weight: 700; letter-spacing: 0.14em; text-transform: uppercase; color: #2F5BFF; margin: 20px 0 8px; }
    .company { page-break-inside: avoid; margin-bottom: 14px; }
    .role-head { display: flex; justify-content: space-between; font-weight: 700; font-size: 13.5px; color: #1A1A18; }
    .subrole { display: flex; justify-content: space-between; font-size: 12px; color: #524F47; margin-top: 2px; }
    p { font-size: 12px; color: #3A3832; margin: 5px 0 0; }
  </style>
</head>
<body>
  <h1>Sakshi Bhardwaj</h1>
  <div class="sub">Lead UI/UX Designer &amp; UX Leadership</div>
  <div class="meta">work.sakshibhardwaj@gmail.com &nbsp;&middot;&nbsp; linkedin.com/in/sakshi-bhardwaj</div>
  <h2>About</h2>
  <p>Product Design Leader and Design Manager with 13+ years across SaaS, enterprise, and consumer platforms. I lead end-to-end UX, build scalable design systems, and mentor teams to ship work that measurably moves the needle. Currently leading design at Gemini Solutions for US enterprise clients.</p>
  <h2>Experience</h2>
  ${EXPERIENCE_COMPANIES.map(
    (c) => `
    <div class="company">
      <div class="role-head"><span>${c.company}</span><span>${c.period}</span></div>
      ${c.subRoles.map((r) => `<div class="subrole"><span>${r.title}</span><span>${r.period}</span></div>`).join('')}
      <p>${c.learned}</p>
    </div>
  `,
  ).join('')}
  <h2>Core Capabilities</h2>
  <p>UX Strategy &middot; Product Design &middot; Design Systems &middot; Design Leadership &middot; User Research &middot; Prototyping &middot; Figma &middot; Interaction Design &middot; Brand Systems &middot; AI-Assisted Design (Claude, Lovable, Figma Make)</p>
</body>
</html>`;

    const iframe = document.createElement('iframe');
    iframe.setAttribute('aria-hidden', 'true');
    iframe.style.position = 'fixed';
    iframe.style.right = '0';
    iframe.style.bottom = '0';
    iframe.style.width = '0';
    iframe.style.height = '0';
    iframe.style.border = '0';
    document.body.appendChild(iframe);

    const frameWindow = iframe.contentWindow;
    const frameDoc = frameWindow?.document;
    if (!frameWindow || !frameDoc) {
      iframe.remove();
      onNotify?.('Unable to open print dialog in this browser');
      return;
    }

    frameDoc.open();
    frameDoc.write(resumeHtml);
    frameDoc.close();

    window.setTimeout(() => {
      frameWindow.focus();
      frameWindow.print();
      window.setTimeout(() => iframe.remove(), 1000);
    }, 180);

    onNotify?.('Choose “Save as PDF” in the print dialog');
  };

  return (
    <div className="space-y-6">
      {/* Header Row matching video */}
      <header className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="font-serif text-[32px] sm:text-[36px] font-semibold tracking-tight text-[#1A1A18] leading-tight">
            Experience
          </h1>
        </div>

        <div className="flex flex-wrap items-center gap-2 self-start">
          <a
            href="mailto:work.sakshibhardwaj@gmail.com"
            data-cursor="Email"
            aria-label="Email Sakshi Bhardwaj"
            className="inline-flex items-center gap-1.5 rounded-xl border border-[#DFD9CC] bg-[#FAF8F4] px-3.5 py-2 text-[13px] font-medium text-[#1A1A18] transition-colors hover:bg-white whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2F5BFF]"
          >
            <Mail className="h-3.5 w-3.5 text-[#116A47]" />
            <span>Email</span>
          </a>
          <a
            href="https://www.linkedin.com/in/sakshi-bhardwaj/"
            target="_blank"
            rel="noopener noreferrer"
            data-cursor="LinkedIn"
            aria-label="Connect with Sakshi Bhardwaj on LinkedIn"
            className="inline-flex items-center gap-1.5 rounded-xl border border-[#DFD9CC] bg-[#FAF8F4] px-3.5 py-2 text-[13px] font-medium text-[#1A1A18] transition-colors hover:bg-white whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2F5BFF]"
          >
            <Linkedin className="h-3.5 w-3.5 text-[#0A66C2]" />
            <span>LinkedIn</span>
          </a>
          <button
            type="button"
            onClick={() => setResumeOpen(true)}
            data-cursor="Resume"
            className="inline-flex items-center gap-2 rounded-xl border border-[#DFD9CC] bg-[#0B1F16] px-4 py-2 text-[13px] font-medium text-[#FAF8F4] transition-all duration-150 hover:bg-[#173527] hover:shadow-xs whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2F5BFF]"
          >
            <FileText className="h-3.5 w-3.5" />
            <span>View Resume</span>
          </button>
        </div>
      </header>

      {/* Scannable 4-Stat Leadership Impact Strip */}
      <section
        aria-label="Leadership impact highlights"
        className="grid grid-cols-2 lg:grid-cols-4 gap-3"
      >
        {[
          { value: '13+ yrs', label: 'Product design & systems' },
          { value: '20', label: 'Designers mentored & reviewed' },
          { value: '−35%', label: 'Production time via token kits' },
          { value: '−20%', label: 'Revision cycles via critiques' },
        ].map((stat) => (
          <div
            key={stat.label}
            className="rounded-2xl border border-[#E6E1D6] bg-[#FAF8F4] px-4 py-3.5"
          >
            <div className="text-[22px] sm:text-[24px] font-bold tracking-tight text-[#2F5BFF] tabular-nums leading-none">
              {stat.value}
            </div>
            <div className="mt-1.5 text-[12px] font-medium text-[#524F47] leading-snug">
              {stat.label}
            </div>
          </div>
        ))}
      </section>

      {/* Main Two-Column Layout: Left Quick Summary + Right Accordion Timeline */}
      <div className="grid grid-cols-1 lg:grid-cols-[260px_1fr] gap-6 items-start">
        {/* Left: Dark Quick Summary Card */}
        <aside className="rounded-[20px] bg-[#0B1F16] p-6 text-white shadow-[0_14px_32px_rgba(11,31,22,0.12)] lg:sticky lg:top-6">
          <h2 className="font-serif text-[22px] sm:text-[24px] font-semibold tracking-tight text-white leading-tight">
            Quick Summary
          </h2>

          <div className="mt-4 space-y-4 text-[13px] leading-[1.65] text-white/85">
            <p>
              I&apos;ve spent 13+ years as a Lead Product Designer and Design Manager across consumer
              and enterprise SaaS products — from graphic design roots to leading UX strategy,
              design systems, and UX research for US enterprise clients. Today I act as a Product
              Design Leader at Gemini Solutions, focused on UX mentorship and bridging user needs
              with business goals.
            </p>
            <p>
              I&apos;m deeply invested in AI-assisted UX workflows and Design Ops — using Claude,
              Lovable, and Figma Make to think faster, build interactive prototypes, and keep craft
              and accessibility (WCAG) high at scale.
            </p>
          </div>

          <div className="mt-5 pt-4 border-t border-white/15">
            <div className="text-[10px] font-semibold tracking-[0.14em] uppercase text-[#A7E6C5]">
              Core Focus
            </div>
            <p className="mt-1.5 text-[12px] leading-relaxed text-white/75">
              UX Strategy · Design Systems · Design Ops · AI UX Workflows · Enterprise SaaS · UX
              Mentorship
            </p>
          </div>
        </aside>

        {/* Right: Expandable Timeline */}
        <div className="relative pl-6 sm:pl-7 space-y-3">
          {/* Vertical Spine */}
          <div
            aria-hidden="true"
            className="absolute left-[8px] sm:left-[10px] top-7 bottom-7 w-[1.5px] bg-[#E3DDD0]"
          />

          {EXPERIENCE_COMPANIES.map((exp, idx) => {
            const isOpen = Boolean(expandedIds[exp.id]);
            const isFirst = idx === 0;

            return (
              <div key={exp.id} className="relative">
                {/* Timeline Indicator Dot */}
                <span
                  aria-hidden="true"
                  className={`absolute -left-[21px] sm:-left-[25px] top-6 z-10 h-3 w-3 rounded-full transition-all duration-150 ${
                    isFirst || isOpen
                      ? 'bg-[#2F5BFF] ring-4 ring-[#2F5BFF]/18'
                      : 'bg-[#FAF8F4] border-2 border-[#D2CBB9]'
                  }`}
                />

                <article
                  className={`rounded-[18px] border transition-colors ${
                    isOpen
                      ? 'border-[#DFD9CC] bg-[#FAF8F4] shadow-xs'
                      : 'border-[#E6E1D6] bg-[#F4F1EA] hover:bg-[#F8F5EE]'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => toggleCompany(exp.id)}
                    aria-expanded={isOpen}
                    data-cursor={isOpen ? 'Collapse' : 'Expand'}
                    className="w-full flex items-center justify-between gap-4 px-5 py-4 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2F5BFF] rounded-[18px]"
                  >
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <h3 className="text-[15.5px] font-semibold text-[#1A1A18]">
                          {exp.company}
                        </h3>
                        {exp.isCurrent && (
                          <span className="rounded-full bg-[#EAE5DA] px-2 py-0.5 text-[10.5px] font-medium text-[#5D5A52]">
                            Current
                          </span>
                        )}
                      </div>
                      <div className="mt-0.5 text-[12.5px] text-[#757168]">
                        {exp.headlineRole} &middot; {exp.period}
                      </div>
                    </div>

                    <ChevronDown
                      className={`h-4 w-4 text-[#757168] shrink-0 transition-transform duration-200 ${
                        isOpen ? 'rotate-180 text-[#1A1A18]' : ''
                      }`}
                    />
                  </button>

                  {isOpen && (
                    <div className="px-5 pb-5 pt-1 space-y-4 border-t border-[#EAE5DA]/80">
                      <div>
                        <div className="text-[10px] font-semibold tracking-[0.12em] uppercase text-[#8A857A]">
                          Roles
                        </div>
                        <div className="mt-2 space-y-1.5">
                          {exp.subRoles.map((role) => (
                            <div
                              key={`${exp.id}-${role.title}`}
                              className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-[#EAE5DA] bg-white px-4 py-2.5 text-[13px]"
                            >
                              <span className="font-medium text-[#1A1A18]">{role.title}</span>
                              <span className="text-[12px] text-[#6B675E] tabular-nums">
                                {role.period}
                              </span>
                            </div>
                          ))}
                        </div>
                      </div>

                      <div>
                        <div className="text-[10px] font-semibold tracking-[0.12em] uppercase text-[#8A857A]">
                          What I Learned
                        </div>
                        <p className="mt-1.5 text-[13px] leading-[1.65] text-[#4F4D46]">
                          {exp.learned}
                        </p>
                      </div>
                    </div>
                  )}
                </article>
              </div>
            );
          })}
        </div>
      </div>

      {/* Resume Viewer Modal matching screen recording 00:12–00:18 */}
      {resumeOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Sakshi Bhardwaj Resume"
          onClick={() => setResumeOpen(false)}
          className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-[#0B1F16]/55 backdrop-blur-xs"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="animate-modal-enter w-full max-w-[780px] max-h-[88dvh] flex flex-col rounded-[22px] sm:rounded-[26px] border border-[#E4DFD3] bg-[#F7F5EF] shadow-2xl overflow-hidden"
          >
            {/* Modal Top Bar */}
            <div className="flex items-center justify-between gap-2 px-4 sm:px-6 py-3.5 sm:py-4 border-b border-[#E6E1D6] bg-[#FAF8F4]">
              <div className="flex items-center gap-2 min-w-0">
                <FileText className="h-4 w-4 text-[#2F5BFF] shrink-0" />
                <span className="text-[14px] font-semibold text-[#1A1A18] truncate">Resume</span>
              </div>

              <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
                <button
                  type="button"
                  onClick={handlePrintResumePdf}
                  data-cursor="Save PDF"
                  className="inline-flex items-center gap-1.5 rounded-xl bg-[#2F5BFF] px-3 sm:px-3.5 py-1.5 text-[12px] sm:text-[12.5px] font-semibold text-white hover:bg-[#1F47D9] transition-colors whitespace-nowrap"
                >
                  <Download className="h-3.5 w-3.5" />
                  <span>Save / Print PDF</span>
                </button>
                <button
                  type="button"
                  onClick={() => setResumeOpen(false)}
                  aria-label="Close resume"
                  className="rounded-lg p-1.5 text-[#6B675E] hover:bg-[#EFECE4]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Scrollable Resume Sheet */}
            <div className="flex-1 overflow-y-auto p-3.5 sm:p-6">
              <div className="rounded-2xl border border-[#E6E1D6] bg-white p-4 sm:p-8 space-y-5 shadow-xs">
                <div className="pb-4 border-b border-[#ECE8DF]">
                  <h2 className="font-signature text-[38px] sm:text-[42px] font-normal tracking-[-0.03em] leading-[1.15] text-[#1A1A18] pb-0.5 pr-1">
                    Sakshi Bhardwaj
                  </h2>
                  <div className="text-[13px] font-medium text-[#6B675E]">
                    Lead UI/UX Designer &amp; UX Leadership
                  </div>
                  <div className="mt-2.5 flex flex-wrap items-center gap-4 text-[12px] text-[#5D5A52]">
                    <span className="inline-flex items-center gap-1">
                      <Mail className="h-3 w-3 text-[#8A857A]" />
                      work.sakshibhardwaj@gmail.com
                    </span>
                    <a
                      href="https://www.linkedin.com/in/sakshi-bhardwaj/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 hover:text-[#2F5BFF] hover:underline transition-colors"
                    >
                      <Linkedin className="h-3 w-3 text-[#8A857A]" />
                      <span>LinkedIn</span>
                    </a>
                  </div>
                </div>

                <div>
                  <h3 className="text-[10.5px] font-semibold tracking-[0.14em] uppercase text-[#2F5BFF]">
                    About
                  </h3>
                  <p className="mt-1.5 text-[12.5px] leading-relaxed text-[#3A3832]">
                    Product Design Leader and Design Manager with 13+ years across SaaS, enterprise, and
                    consumer platforms. I lead end-to-end UX, build scalable design systems, and
                    mentor teams to ship work that measurably moves the needle. Currently leading
                    design at Gemini Solutions for US enterprise clients.
                  </p>
                </div>

                <div>
                  <h3 className="text-[10.5px] font-semibold tracking-[0.14em] uppercase text-[#2F5BFF]">
                    Experience
                  </h3>
                  <div className="mt-2.5 space-y-4">
                    {EXPERIENCE_COMPANIES.map((c) => (
                      <div key={`resume-${c.id}`} className="space-y-1">
                        <div className="flex items-baseline justify-between gap-2">
                          <span className="text-[13.5px] font-bold text-[#1A1A18]">
                            {c.company}
                          </span>
                          <span className="text-[11.5px] text-[#6B675E] tabular-nums">
                            {c.period}
                          </span>
                        </div>
                        {c.subRoles.map((sr) => (
                          <div
                            key={`resume-sr-${c.id}-${sr.title}`}
                            className="flex items-baseline justify-between gap-2 text-[12px] text-[#5D5A52]"
                          >
                            <span>{sr.title}</span>
                            <span className="tabular-nums text-[#7A756B]">{sr.period}</span>
                          </div>
                        ))}
                        <p className="pt-0.5 text-[12px] leading-relaxed text-[#4F4D46]">
                          {c.learned}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="pt-3 border-t border-[#ECE8DF]">
                  <h3 className="text-[10.5px] font-semibold tracking-[0.14em] uppercase text-[#2F5BFF]">
                    Core Capabilities
                  </h3>
                  <p className="mt-1.5 text-[12px] leading-relaxed text-[#4F4D46]">
                    UX Strategy &middot; Product Design &middot; Design Systems &middot; Design
                    Leadership &middot; User Research &middot; Prototyping &middot; Figma &middot;
                    Interaction Design &middot; Brand Systems &middot; AI-Assisted Design (Claude,
                    Lovable, Figma Make)
                  </p>
                </div>
              </div>
            </div>

            {/* Bottom Action Bar */}
            <div className="flex flex-wrap items-center justify-center gap-2.5 px-4 sm:px-6 py-3 border-t border-[#E6E1D6] bg-[#FAF8F4]">
              <button
                type="button"
                onClick={handleCopyResumeLink}
                className="inline-flex items-center gap-1.5 rounded-xl border border-[#DFD9CC] bg-white px-3.5 py-2 text-[12.5px] font-medium text-[#1A1A18] hover:bg-[#EFECE4] transition-colors"
              >
                {copiedResumeLink ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-[#116A47]" />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" />
                    <span>Copy link</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={() => {
                  setResumeOpen(false);
                  onNavigateContact?.();
                }}
                className="inline-flex items-center gap-1.5 rounded-xl border border-[#DFD9CC] bg-white px-3.5 py-2 text-[12.5px] font-medium text-[#1A1A18] hover:bg-[#D99A26] hover:border-[#C5891C] transition-colors"
              >
                <Mail className="h-3.5 w-3.5" />
                <span>Email</span>
              </button>

              <a
                href="https://www.linkedin.com/in/sakshi-bhardwaj/"
                target="_blank"
                rel="noopener noreferrer"
                data-cursor="LinkedIn"
                className="inline-flex items-center gap-1.5 rounded-xl border border-[#DFD9CC] bg-white px-3.5 py-2 text-[12.5px] font-medium text-[#1A1A18] hover:bg-[#D99A26] hover:border-[#C5891C] transition-colors"
              >
                <Linkedin className="h-3.5 w-3.5" />
                <span>LinkedIn</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
