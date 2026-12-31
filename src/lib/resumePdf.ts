import { EXPERIENCE_COMPANIES } from '../data/portfolioData';
import { PUBLIC_CONTACT_EMAIL } from './contactConstants';

/**
 * Generates a clean, ATS-friendly printable HTML résumé and opens the browser's
 * native Print / Save as PDF dialog without leaving the current page.
 */
export function printResumePdf(onNotify?: (msg: string) => void): void {
  const resumeHtml = `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <title>Sakshi Bhardwaj — Resume</title>
  <link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap" rel="stylesheet" />
  <style>
    @page { margin: 16mm 15mm; }
    * { box-sizing: border-box; }
    body { font-family: "Plus Jakarta Sans", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif; color: #1A1A18; margin: 0; padding: 0; line-height: 1.5; font-size: 12px; }
    h1 { font-family: "Plus Jakarta Sans", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif; font-size: 26px; font-weight: 400; margin: 0 0 2px; line-height: 1.2; letter-spacing: -0.02em; }
    .sub { color: #5D5A52; font-size: 13px; margin-top: 2px; font-weight: 500; }
    .meta { color: #6B675E; font-size: 11.5px; margin-top: 6px; padding-bottom: 12px; border-bottom: 1.5px solid #E6E1D6; }
    h2 { font-size: 9.5px; font-weight: 700; letter-spacing: 0.14em; text-transform: uppercase; color: #2F5BFF; margin: 18px 0 7px; }
    .impact-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 8px; margin-top: 8px; }
    .impact-cell { border: 1px solid #E6E1D6; border-radius: 6px; padding: 7px 9px; }
    .impact-val { font-size: 15px; font-weight: 700; color: #1A1A18; line-height: 1.1; }
    .impact-lbl { font-size: 10px; color: #6B675E; margin-top: 2px; }
    .company { page-break-inside: avoid; margin-bottom: 13px; }
    .role-head { display: flex; justify-content: space-between; font-weight: 700; font-size: 13px; color: #1A1A18; }
    .subrole { display: flex; justify-content: space-between; font-size: 11.5px; color: #524F47; margin-top: 1.5px; }
    p { font-size: 11.5px; color: #3A3832; margin: 4px 0 0; }
  </style>
</head>
<body>
  <h1>Sakshi Bhardwaj</h1>
  <div class="sub">Product Design Leader &amp; Design Manager &middot; 13+ years</div>
  <div class="meta">${PUBLIC_CONTACT_EMAIL} &nbsp;&middot;&nbsp; linkedin.com/in/sakshi-bhardwaj &nbsp;&middot;&nbsp; India (GMT+5:30)</div>
  <h2>Leadership Impact</h2>
  <div class="impact-grid">
    <div class="impact-cell"><div class="impact-val">13+ yrs</div><div class="impact-lbl">Product design &amp; systems</div></div>
    <div class="impact-cell"><div class="impact-val">20</div><div class="impact-lbl">Designers mentored</div></div>
    <div class="impact-cell"><div class="impact-val">&minus;35%</div><div class="impact-lbl">Production time cut</div></div>
    <div class="impact-cell"><div class="impact-val">&minus;20%</div><div class="impact-lbl">Revision cycles cut</div></div>
  </div>
  <h2>Summary</h2>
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
  <p>UX Strategy &middot; Product Design &middot; Design Systems &middot; Design Leadership &middot; User Research &middot; Prototyping &middot; Figma &middot; Accessibility (WCAG) &middot; Interaction Design &middot; AI-Assisted Design (Claude, Lovable, Figma Make)</p>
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
    window.setTimeout(() => iframe.remove(), 1200);
  }, 180);

  onNotify?.('Choose “Save as PDF” in the print dialog');
}
