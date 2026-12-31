import { ArrowUpRight, Check, Coffee, Copy, Linkedin, Mail, Send } from 'lucide-react';
import { useState } from 'react';
import { EMAIL_PATTERN, INQUIRY_LIMITS, PUBLIC_CONTACT_EMAIL, submitInquiry } from '../lib/inquiries';

interface ContactViewProps {
  onNotify: (message: string) => void;
}

const TOPICS = [
  'Product Design Role',
  'Brainstorming & Critique',
  'Design System Consulting',
  'LinkedIn Mentorship',
];

export function ContactView({ onNotify }: ContactViewProps) {
  const [selectedTopic, setSelectedTopic] = useState(TOPICS[1]);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [saving, setSaving] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const [copiedMessage, setCopiedMessage] = useState(false);

  const myEmail = PUBLIC_CONTACT_EMAIL;
  const emailSubject = `${selectedTopic} — Note from ${name.trim() || 'a visitor'}`;
  const emailBody = [
    `Hi Sakshi,`,
    ``,
    message.trim(),
    ``,
    `---`,
    `Name: ${name.trim()}`,
    `Reply to: ${email.trim()}`,
    `Topic: ${selectedTopic}`,
  ].join('\n');
  const mailtoHref = `mailto:${myEmail}?subject=${encodeURIComponent(emailSubject)}&body=${encodeURIComponent(emailBody)}`;

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(myEmail);
      setCopied(true);
      onNotify('Copied work.sakshibhardwaj@gmail.com to clipboard');
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      onNotify(`Email: ${myEmail}`);
    }
  };

  const handleCopyMessage = async () => {
    const fullText = `To: ${myEmail}\nSubject: ${emailSubject}\n\n${emailBody}`;
    try {
      await navigator.clipboard.writeText(fullText);
      setCopiedMessage(true);
      onNotify('Note copied to clipboard');
      window.setTimeout(() => setCopiedMessage(false), 2200);
    } catch {
      onNotify(`Email directly to ${myEmail}`);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitError(null);
    const cleanName = name.trim();
    const cleanEmail = email.trim();
    const cleanMsg = message.trim();
    if (!cleanName || !cleanEmail || !cleanMsg) {
      setSubmitError('Please fill in your name, email address, and message.');
      return;
    }
    if (!EMAIL_PATTERN.test(cleanEmail)) {
      setSubmitError('Please enter a valid email address.');
      return;
    }
    setSaving(true);
    try {
      await submitInquiry({
        kind: 'contact',
        name: cleanName,
        email: cleanEmail,
        subject: selectedTopic,
        message: cleanMsg,
      });
      setSubmitted(true);
      onNotify("Saved privately to Sakshi's inbox");
    } catch {
      setSubmitError('Could not save your note right now. Please try emailing directly below.');
      onNotify('Could not save note — try email or copy instead');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-6">
      <header>
        <h1 className="font-serif text-[32px] sm:text-[36px] font-semibold tracking-tight text-[#1A1A18] leading-tight">
          Let&apos;s Brainstorm
        </h1>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-6 items-stretch">
        {/* Left info panel */}
        <div className="lg:col-span-2 rounded-[26px] bg-[#0B1F16] p-6 sm:p-7 text-white flex flex-col justify-between">
          <div className="space-y-5">
            <div className="inline-flex items-center gap-2 rounded-full bg-[#E3F4EB]/15 px-3 py-1.5 text-[12px] font-medium text-[#A7E6C5]">
              <Coffee className="h-3.5 w-3.5" />
              <span>Open to Brainstorming</span>
            </div>

            <h2 className="font-serif text-[22px] sm:text-[24px] font-semibold tracking-tight leading-snug text-white">
              Drop a quick note or grab a virtual chai.
            </h2>

            <p className="text-[13.5px] leading-relaxed text-white/75">
              Whether you&apos;re building something from scratch, untangling an enterprise workflow, or polishing your first portfolio case study—I&apos;d love to hear what you&apos;re working on.
            </p>
          </div>

          <div className="mt-8 pt-6 border-t border-white/15 space-y-3">
            <div className="text-[11.5px] uppercase tracking-wider text-white/55">
              Direct Email
            </div>
            <div className="flex items-center justify-between gap-2 rounded-xl bg-white/10 px-3.5 py-2.5">
              <div className="flex items-center gap-2 text-[13px] truncate">
                <Mail className="h-4 w-4 text-[#D99A26] shrink-0" />
                <span className="truncate">{myEmail}</span>
              </div>
              <button
                type="button"
                onClick={handleCopyEmail}
                data-cursor="Copy"
                className="rounded-lg bg-white/15 px-2.5 py-1 text-[11.5px] font-medium hover:bg-white/25 transition-colors inline-flex items-center gap-1 shrink-0"
              >
                {copied ? (
                  <>
                    <Check className="h-3 w-3 text-[#A7E6C5]" />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3 w-3" />
                    <span>Copy</span>
                  </>
                )}
              </button>
            </div>

            <a
              href="https://www.linkedin.com/in/sakshi-bhardwaj/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Connect with Sakshi Bhardwaj, Product Design Leader on LinkedIn"
              data-cursor="LinkedIn"
              className="flex items-center justify-between gap-2 rounded-xl bg-white/10 px-3.5 py-2.5 hover:bg-white/18 transition-colors group"
            >
              <div className="flex items-center gap-2 text-[13px] truncate">
                <Linkedin className="h-4 w-4 text-[#A8CBE4] shrink-0" />
                <span className="truncate">linkedin.com/in/sakshi-bhardwaj</span>
              </div>
              <span className="rounded-lg bg-white/15 px-2.5 py-1 text-[11.5px] font-medium group-hover:bg-white/25 transition-colors inline-flex items-center gap-1 shrink-0">
                <span>Connect</span>
                <ArrowUpRight className="h-3 w-3 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </span>
            </a>
          </div>
        </div>

        {/* Right Form */}
        <div className="lg:col-span-3 rounded-[26px] border border-[#E6E1D6] bg-[#F4F1EA] p-6 sm:p-8">
          {submitted ? (
            <div className="h-full flex flex-col justify-center space-y-5 py-4">
              <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-[#E3F4EB] text-[#116A47]">
                <Check className="h-6 w-6" />
              </div>
              <div>
                <h3 className="font-serif text-[26px] font-semibold text-[#1A1A18]">
                  Saved to Sakshi&apos;s inbox, {name}!
                </h3>
                <p className="mt-1.5 max-w-md text-[14px] leading-relaxed text-[#5D5A52]">
                  Your note has been saved privately for follow-up. You can also send a copy via
                  your email app to <span className="font-semibold text-[#1A1A18]">{myEmail}</span>{' '}
                  or copy it below.
                </p>
              </div>

              <div className="rounded-2xl border border-[#E6E1D6] bg-[#FAF8F4] p-4 text-[12.5px] text-[#4F4D46] space-y-1.5">
                <div>
                  <span className="font-semibold text-[#1A1A18]">Topic:</span> {selectedTopic}
                </div>
                <div>
                  <span className="font-semibold text-[#1A1A18]">Reply to:</span> {email}
                </div>
                <div className="pt-1 border-t border-[#E6E1D6] whitespace-pre-wrap leading-relaxed">
                  {message}
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <a
                  href={mailtoHref}
                  data-cursor="Email"
                  className="inline-flex items-center gap-2 rounded-xl bg-[#2F5BFF] px-5 py-2.5 text-[13px] font-semibold text-white hover:bg-[#1F47D9] transition-colors"
                >
                  <Mail className="h-4 w-4" />
                  <span>Open Email App</span>
                </a>
                <button
                  type="button"
                  onClick={handleCopyMessage}
                  data-cursor="Copy"
                  className="inline-flex items-center gap-1.5 rounded-xl border border-[#DFD9CC] bg-white px-4 py-2.5 text-[13px] font-medium text-[#1A1A18] hover:bg-[#EFECE4] transition-colors"
                >
                  {copiedMessage ? (
                    <>
                      <Check className="h-4 w-4 text-[#116A47]" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4" />
                      <span>Copy message</span>
                    </>
                  )}
                </button>
              </div>

              <button
                type="button"
                onClick={() => setSubmitted(false)}
                className="self-start text-[12.5px] font-medium text-[#6B675E] underline underline-offset-4 hover:text-[#1A1A18]"
              >
                Edit note
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label className="block text-[12.5px] font-semibold text-[#1A1A18] mb-2">
                  What would you like to chat about?
                </label>
                <div className="flex flex-wrap gap-2">
                  {TOPICS.map((topic) => (
                    <button
                      key={topic}
                      type="button"
                      onClick={() => setSelectedTopic(topic)}
                      className={`rounded-xl px-3.5 py-2 text-[12.5px] font-medium transition-all ${
                        selectedTopic === topic
                          ? 'bg-[#2F5BFF] text-white shadow-xs'
                          : 'bg-[#FAF8F4] text-[#4F4D46] border border-[#E3DDD0] hover:bg-white'
                      }`}
                    >
                      {topic}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-[12.5px] font-semibold text-[#1A1A18] mb-1.5"
                  >
                    Your name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    maxLength={INQUIRY_LIMITS.nameMax}
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Alex Rivera"
                    className="w-full rounded-xl border border-[#DFD9CC] bg-[#FAF8F4] px-3.5 py-2.5 text-[16px] sm:text-[14px] text-[#1A1A18] placeholder:text-[#9D978B] focus:outline-none focus:ring-2 focus:ring-[#2F5BFF]"
                  />
                </div>
                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-[12.5px] font-semibold text-[#1A1A18] mb-1.5"
                  >
                    Email address
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    maxLength={INQUIRY_LIMITS.emailMax}
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="alex@studio.com"
                    className="w-full rounded-xl border border-[#DFD9CC] bg-[#FAF8F4] px-3.5 py-2.5 text-[16px] sm:text-[14px] text-[#1A1A18] placeholder:text-[#9D978B] focus:outline-none focus:ring-2 focus:ring-[#2F5BFF]"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-[12.5px] font-semibold text-[#1A1A18] mb-1.5"
                >
                  Your message
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  required
                  maxLength={INQUIRY_LIMITS.messageMax}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Tell me a little about your project, team, or question..."
                  className="w-full rounded-xl border border-[#DFD9CC] bg-[#FAF8F4] px-3.5 py-2.5 text-[16px] sm:text-[14px] text-[#1A1A18] placeholder:text-[#9D978B] focus:outline-none focus:ring-2 focus:ring-[#2F5BFF] resize-none"
                />
              </div>

              {submitError && (
                <div className="rounded-xl border border-[#DC2626]/25 bg-[#FEF2F2] px-3.5 py-2.5 text-[12.5px] text-[#991B1B] flex flex-wrap items-center justify-between gap-2">
                  <span>{submitError}</span>
                  <a
                    href={mailtoHref}
                    aria-label="Open your email app to message Sakshi Bhardwaj"
                    className="font-semibold underline underline-offset-2 whitespace-nowrap"
                  >
                    Open email app
                  </a>
                </div>
              )}

              <button
                type="submit"
                disabled={saving}
                data-cursor="Send"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl bg-[#2F5BFF] px-5 py-3 text-[13.5px] font-semibold text-white hover:bg-[#1F47D9] disabled:opacity-60 transition-colors"
              >
                <Send className="h-4 w-4" />
                <span>{saving ? 'Saving note…' : 'Send Note'}</span>
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
