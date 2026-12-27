import {
  Archive,
  Check,
  CheckCircle2,
  Copy,
  Inbox,
  Lock,
  LogOut,
  Mail,
  RefreshCw,
  RotateCcw,
  Search,
  Trash2,
} from 'lucide-react';
import { useCallback, useEffect, useMemo, useState } from 'react';
import { onAuthStateChanged, signInWithPopup, signOut, User } from 'firebase/auth';
import {
  collection,
  deleteDoc,
  doc,
  getDocs,
  limit,
  query,
  serverTimestamp,
  Timestamp,
  updateDoc,
  where,
} from 'firebase/firestore';
import {
  auth,
  db,
  googleProvider,
  handleFirestoreError,
  OperationType,
  testFirestoreConnection,
} from '../../lib/firebase';
import { InquiryKind, InquiryStatus, OWNER_EMAIL } from '../../lib/inquiries';
import { FirebaseErrorBoundary } from './FirebaseErrorBoundary';

interface InquiryRecord {
  id: string;
  kind: InquiryKind;
  name: string;
  email: string;
  subject: string;
  company?: string;
  studyId?: string;
  message?: string;
  status: InquiryStatus;
  createdAtMs: number;
}

type FilterTab = 'all' | 'new' | 'nda' | 'contact' | 'archived';

const STATUS_META: Record<InquiryStatus, { label: string; className: string }> = {
  new: {
    label: 'New',
    className: 'bg-[#2F5BFF]/12 text-[#2F5BFF] dark:bg-[#2F5BFF]/24 dark:text-[#9CB7FF]',
  },
  replied: {
    label: 'Replied',
    className: 'bg-[#116A47]/12 text-[#116A47] dark:bg-[#16A34A]/22 dark:text-[#86EFAC]',
  },
  archived: {
    label: 'Archived',
    className: 'bg-black/7 text-[#6B675E] dark:bg-white/10 dark:text-white/60',
  },
};

function InboxInner({ onNotify }: { onNotify: (msg: string) => void }) {
  const [user, setUser] = useState<User | null>(auth.currentUser);
  const [authReady, setAuthReady] = useState(false);
  const [items, setItems] = useState<InquiryRecord[]>([]);
  const [loading, setLoading] = useState(false);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [filter, setFilter] = useState<FilterTab>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [busyId, setBusyId] = useState<string | null>(null);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);

  const isVerifiedOwner = Boolean(
    user && user.emailVerified && user.email?.toLowerCase() === OWNER_EMAIL.toLowerCase(),
  );

  const fetchInquiries = useCallback(async () => {
    setLoading(true);
    setLoadError(null);
    const path = 'inquiries';
    try {
      const q = query(
        collection(db, path),
        where('status', 'in', ['new', 'replied', 'archived']),
        limit(50),
      );
      const snap = await getDocs(q);
      const records: InquiryRecord[] = snap.docs
        .map((d) => {
          const data = d.data();
          const ts = data.createdAt;
          const createdAtMs = ts instanceof Timestamp ? ts.toMillis() : Date.now();
          const rawKind: InquiryKind = data.kind === 'nda' ? 'nda' : 'contact';
          const rawStatus: InquiryStatus =
            data.status === 'replied' || data.status === 'archived' ? data.status : 'new';
          return {
            id: d.id,
            kind: rawKind,
            name: String(data.name ?? 'Visitor'),
            email: String(data.email ?? ''),
            subject: String(data.subject ?? 'Portfolio inquiry'),
            company: typeof data.company === 'string' && data.company.trim() ? data.company : undefined,
            studyId: typeof data.studyId === 'string' && data.studyId.trim() ? data.studyId : undefined,
            message: typeof data.message === 'string' && data.message.trim() ? data.message : undefined,
            status: rawStatus,
            createdAtMs,
          };
        })
        .sort((a, b) => b.createdAtMs - a.createdAtMs);
      setItems(records);
    } catch (error) {
      setLoadError('Could not load inbox messages right now. Please try again.');
      try {
        handleFirestoreError(error, OperationType.LIST, path);
      } catch {
        // Logged structured context
      }
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void testFirestoreConnection();
    const unsub = onAuthStateChanged(auth, (u) => {
      setUser(u);
      setAuthReady(true);
    });
    return unsub;
  }, []);

  useEffect(() => {
    if (isVerifiedOwner) {
      void fetchInquiries();
    } else {
      setItems([]);
      setLoadError(null);
    }
  }, [isVerifiedOwner, fetchInquiries]);

  const handleSignIn = async () => {
    try {
      const cred = await signInWithPopup(auth, googleProvider);
      if (cred.user.email?.toLowerCase() === OWNER_EMAIL.toLowerCase() && cred.user.emailVerified) {
        onNotify('Welcome back, Sakshi');
      } else {
        onNotify('Signed in, but this inbox is restricted to the portfolio owner');
      }
    } catch {
      onNotify('Sign-in was cancelled');
    }
  };

  const handleSignOut = async () => {
    await signOut(auth);
    onNotify('Signed out');
  };

  const handleCopyEmail = async (record: InquiryRecord) => {
    try {
      await navigator.clipboard.writeText(record.email);
      setCopiedId(record.id);
      onNotify(`Copied ${record.email}`);
      window.setTimeout(() => setCopiedId((curr) => (curr === record.id ? null : curr)), 2000);
    } catch {
      onNotify(record.email);
    }
  };

  const handleStatusChange = async (record: InquiryRecord, nextStatus: InquiryStatus) => {
    setBusyId(record.id);
    const path = `inquiries/${record.id}`;
    try {
      await updateDoc(doc(db, 'inquiries', record.id), {
        status: nextStatus,
        updatedAt: serverTimestamp(),
      });
      setItems((prev) => prev.map((it) => (it.id === record.id ? { ...it, status: nextStatus } : it)));
      onNotify(
        nextStatus === 'replied'
          ? 'Marked as replied'
          : nextStatus === 'archived'
            ? 'Moved to archived'
            : 'Reopened as new',
      );
    } catch (error) {
      onNotify('Could not update message status');
      try {
        handleFirestoreError(error, OperationType.UPDATE, path);
      } catch {
        // Logged structured context
      }
    } finally {
      setBusyId(null);
    }
  };

  const handleDelete = async (record: InquiryRecord) => {
    setBusyId(record.id);
    const path = `inquiries/${record.id}`;
    try {
      await deleteDoc(doc(db, 'inquiries', record.id));
      setItems((prev) => prev.filter((it) => it.id !== record.id));
      setConfirmDeleteId(null);
      onNotify('Inquiry deleted');
    } catch (error) {
      onNotify('Could not delete inquiry');
      try {
        handleFirestoreError(error, OperationType.DELETE, path);
      } catch {
        // Logged structured context
      }
    } finally {
      setBusyId(null);
    }
  };

  const counts = useMemo(() => {
    const newCount = items.filter((i) => i.status === 'new').length;
    const ndaCount = items.filter((i) => i.kind === 'nda').length;
    const contactCount = items.filter((i) => i.kind === 'contact').length;
    const archivedCount = items.filter((i) => i.status === 'archived').length;
    return { all: items.length, new: newCount, nda: ndaCount, contact: contactCount, archived: archivedCount };
  }, [items]);

  const filteredItems = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return items.filter((it) => {
      if (filter === 'new' && it.status !== 'new') return false;
      if (filter === 'nda' && it.kind !== 'nda') return false;
      if (filter === 'contact' && it.kind !== 'contact') return false;
      if (filter === 'archived' && it.status !== 'archived') return false;
      if (!q) return true;
      return `${it.name} ${it.email} ${it.company ?? ''} ${it.subject} ${it.message ?? ''}`
        .toLowerCase()
        .includes(q);
    });
  }, [items, filter, searchQuery]);

  const formatTimestamp = (ms: number) =>
    new Date(ms).toLocaleString('en-US', {
      month: 'short',
      day: 'numeric',
      hour: 'numeric',
      minute: '2-digit',
    });

  if (!authReady) {
    return (
      <div className="p-8 text-center text-[13px] text-[#6B675E] dark:text-white/55">
        Checking sign-in…
      </div>
    );
  }

  if (!isVerifiedOwner) {
    return (
      <div className="p-7 sm:p-10 flex flex-col items-center text-center space-y-4">
        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#111110]/6 dark:bg-white/10 text-[#1A1A18] dark:text-white">
          <Lock className="h-5 w-5" />
        </div>
        <div className="max-w-md space-y-1.5">
          <h2 className="font-serif text-[26px] font-semibold tracking-tight leading-tight">
            Private Owner Inbox
          </h2>
          {user ? (
            <p className="text-[13.5px] leading-relaxed text-[#6B675E] dark:text-white/65">
              Signed in as <span className="font-semibold text-[#1A1A18] dark:text-white">{user.email}</span>.
              Contact notes and NDA access requests are private and only visible to{' '}
              <span className="font-medium">{OWNER_EMAIL}</span>.
            </p>
          ) : (
            <p className="text-[13.5px] leading-relaxed text-[#6B675E] dark:text-white/65">
              Sign in with Google using <span className="font-medium">{OWNER_EMAIL}</span> to read
              and manage Contact messages and NDA requests saved from the portfolio.
            </p>
          )}
        </div>
        <div className="flex flex-wrap items-center justify-center gap-2.5 pt-2">
          {user ? (
            <>
              <button
                type="button"
                onClick={handleSignOut}
                className="inline-flex items-center gap-1.5 rounded-full border border-black/14 dark:border-white/20 px-4 py-2 text-[12.5px] font-medium hover:bg-black/5 dark:hover:bg-white/10 transition-colors"
              >
                <LogOut className="h-3.5 w-3.5" />
                <span>Sign out</span>
              </button>
              <button
                type="button"
                onClick={handleSignIn}
                className="inline-flex items-center gap-2 rounded-full bg-[#111110] dark:bg-white text-white dark:text-[#111110] px-5 py-2 text-[12.5px] font-semibold hover:opacity-90 transition-opacity"
              >
                <span>Switch account</span>
              </button>
            </>
          ) : (
            <button
              type="button"
              onClick={handleSignIn}
              className="inline-flex items-center gap-2 rounded-full bg-[#111110] dark:bg-white text-white dark:text-[#111110] px-5 py-2.5 text-[13px] font-semibold hover:opacity-90 transition-opacity"
            >
              <span>Sign in with Google</span>
            </button>
          )}
        </div>
      </div>
    );
  }

  const filterTabs: Array<{ id: FilterTab; label: string; count: number }> = [
    { id: 'all', label: 'All', count: counts.all },
    { id: 'new', label: 'New', count: counts.new },
    { id: 'nda', label: 'NDA', count: counts.nda },
    { id: 'contact', label: 'Contact', count: counts.contact },
    { id: 'archived', label: 'Archived', count: counts.archived },
  ];

  return (
    <div className="p-5 sm:p-6 space-y-5">
      {/* Header */}
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <div className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.12em] text-[#7A756B] dark:text-white/50">
            <Inbox className="h-3.5 w-3.5 text-[var(--os-accent)]" />
            <span>Owner Inbox</span>
          </div>
          <h2 className="mt-1 font-serif text-[26px] font-semibold leading-tight tracking-tight">
            Inquiries &amp; NDA requests
          </h2>
          <p className="mt-0.5 text-[12.5px] text-[#6B675E] dark:text-white/60">
            Private to {OWNER_EMAIL} · Showing latest {items.length} submissions
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => void fetchInquiries()}
            disabled={loading}
            aria-label="Refresh inbox"
            className="inline-flex items-center gap-1.5 rounded-full border border-black/12 dark:border-white/15 px-3 py-1.5 text-[11.5px] font-medium hover:bg-black/5 dark:hover:bg-white/10 disabled:opacity-50 transition-colors"
          >
            <RefreshCw className={`h-3 w-3 ${loading ? 'animate-spin' : ''}`} />
            <span>Refresh</span>
          </button>
          <button
            type="button"
            onClick={handleSignOut}
            className="inline-flex items-center gap-1.5 rounded-full border border-black/12 dark:border-white/15 px-3 py-1.5 text-[11.5px] font-medium hover:bg-black/5 dark:hover:bg-white/10 transition-colors"
          >
            <LogOut className="h-3 w-3" />
            <span>Sign out</span>
          </button>
        </div>
      </div>

      {/* Filters & Search */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-black/7 dark:border-white/10 pb-3">
        <div className="flex flex-wrap items-center gap-1.5">
          {filterTabs.map((tab) => {
            const active = filter === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setFilter(tab.id)}
                className={`rounded-full px-3 py-1 text-[12px] font-medium transition-colors whitespace-nowrap ${
                  active
                    ? 'bg-[#111110] dark:bg-white text-white dark:text-[#111110]'
                    : 'bg-black/[0.045] dark:bg-white/[0.08] text-[#4F4D46] dark:text-white/75 hover:bg-black/10 dark:hover:bg-white/14'
                }`}
              >
                {tab.label}
                <span className="ml-1.5 font-mono text-[10.5px] opacity-70 tabular-nums">
                  {tab.count}
                </span>
              </button>
            );
          })}
        </div>

        <div className="relative sm:w-56">
          <Search className="h-3.5 w-3.5 text-[#7A756B] dark:text-white/45 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Filter by name, email…"
            className="w-full rounded-full border border-black/10 dark:border-white/14 bg-white dark:bg-[#171A21] pl-8 pr-3 py-1.5 text-[12px] focus:outline-none focus:ring-2 focus:ring-[var(--os-accent)]"
          />
        </div>
      </div>

      {/* Content */}
      {loading && items.length === 0 ? (
        <div className="py-10 text-center text-[13px] text-[#7A756B] dark:text-white/55">
          Loading inquiries…
        </div>
      ) : loadError ? (
        <div className="py-8 text-center space-y-2">
          <p className="text-[13px] text-[#7A756B] dark:text-white/65">{loadError}</p>
          <button
            type="button"
            onClick={() => void fetchInquiries()}
            className="text-[12px] font-semibold text-[var(--os-accent)] underline underline-offset-4"
          >
            Retry
          </button>
        </div>
      ) : filteredItems.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-black/12 dark:border-white/15 py-10 px-6 text-center space-y-1.5">
          <p className="text-[13.5px] font-medium">No matching messages</p>
          <p className="text-[12.5px] text-[#6B675E] dark:text-white/55">
            {items.length === 0
              ? 'New Contact notes and NDA requests will show up here automatically.'
              : 'Try clearing your filter or search term.'}
          </p>
        </div>
      ) : (
        <div className="space-y-3">
          {filteredItems.map((record) => {
            const statusMeta = STATUS_META[record.status];
            const isBusy = busyId === record.id;
            const replySubject = `Re: ${record.subject}`;
            const replyHref = `mailto:${record.email}?subject=${encodeURIComponent(replySubject)}`;

            return (
              <article
                key={record.id}
                className="rounded-2xl border border-black/8 dark:border-white/12 bg-[#FAF8F4] dark:bg-[#20232B] p-4 sm:p-5 space-y-3"
              >
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div className="min-w-0 space-y-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-semibold text-[14.5px] text-[#1A1A18] dark:text-white">
                        {record.name}
                      </span>
                      <span className="text-[11px] font-mono uppercase tracking-[0.06em] px-2 py-0.5 rounded-md bg-black/[0.06] dark:bg-white/12 text-[#4F4D46] dark:text-white/80">
                        {record.kind === 'nda' ? 'NDA Request' : 'Contact'}
                      </span>
                      <span
                        className={`text-[11px] font-semibold px-2 py-0.5 rounded-md ${statusMeta.className}`}
                      >
                        {statusMeta.label}
                      </span>
                    </div>

                    <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[12px] text-[#6B675E] dark:text-white/60">
                      <button
                        type="button"
                        onClick={() => void handleCopyEmail(record)}
                        className="inline-flex items-center gap-1 hover:text-[var(--os-accent)] transition-colors"
                        title="Copy email"
                      >
                        <span>{record.email}</span>
                        {copiedId === record.id ? (
                          <Check className="h-3 w-3 text-[#16A34A]" />
                        ) : (
                          <Copy className="h-3 w-3 opacity-65" />
                        )}
                      </button>
                      {record.company && (
                        <>
                          <span aria-hidden="true" className="opacity-40">·</span>
                          <span>{record.company}</span>
                        </>
                      )}
                      {record.studyId && (
                        <>
                          <span aria-hidden="true" className="opacity-40">·</span>
                          <span className="font-mono text-[11px]">{record.studyId}</span>
                        </>
                      )}
                    </div>
                  </div>

                  <span className="text-[11.5px] font-mono text-[#7A756B] dark:text-white/45 tabular-nums whitespace-nowrap">
                    {formatTimestamp(record.createdAtMs)}
                  </span>
                </div>

                <div className="space-y-1.5 border-t border-black/6 dark:border-white/8 pt-3">
                  <div className="text-[13px] font-semibold text-[#1A1A18] dark:text-white/92">
                    {record.subject}
                  </div>
                  {record.message && (
                    <p className="text-[13px] leading-relaxed text-[#4A4740] dark:text-white/78 whitespace-pre-wrap break-words">
                      {record.message}
                    </p>
                  )}
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <a
                      href={replyHref}
                      className="inline-flex items-center gap-1.5 rounded-full bg-[var(--os-accent)] px-3.5 py-1.5 text-[12px] font-semibold text-white hover:opacity-92 transition-opacity"
                    >
                      <Mail className="h-3.5 w-3.5" />
                      <span>Reply via Email</span>
                    </a>

                    {record.status !== 'replied' && (
                      <button
                        type="button"
                        disabled={isBusy}
                        onClick={() => void handleStatusChange(record, 'replied')}
                        className="inline-flex items-center gap-1 rounded-full border border-black/12 dark:border-white/15 bg-white dark:bg-white/8 px-3 py-1.5 text-[12px] font-medium hover:bg-black/5 dark:hover:bg-white/14 disabled:opacity-50 transition-colors"
                      >
                        <CheckCircle2 className="h-3.5 w-3.5 text-[#16A34A]" />
                        <span>Mark Replied</span>
                      </button>
                    )}

                    {record.status !== 'archived' ? (
                      <button
                        type="button"
                        disabled={isBusy}
                        onClick={() => void handleStatusChange(record, 'archived')}
                        className="inline-flex items-center gap-1 rounded-full border border-black/12 dark:border-white/15 bg-white dark:bg-white/8 px-3 py-1.5 text-[12px] font-medium hover:bg-black/5 dark:hover:bg-white/14 disabled:opacity-50 transition-colors"
                      >
                        <Archive className="h-3.5 w-3.5 opacity-75" />
                        <span>Archive</span>
                      </button>
                    ) : (
                      <button
                        type="button"
                        disabled={isBusy}
                        onClick={() => void handleStatusChange(record, 'new')}
                        className="inline-flex items-center gap-1 rounded-full border border-black/12 dark:border-white/15 bg-white dark:bg-white/8 px-3 py-1.5 text-[12px] font-medium hover:bg-black/5 dark:hover:bg-white/14 disabled:opacity-50 transition-colors"
                      >
                        <RotateCcw className="h-3.5 w-3.5 opacity-75" />
                        <span>Reopen</span>
                      </button>
                    )}
                  </div>

                  {confirmDeleteId === record.id ? (
                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        disabled={isBusy}
                        onClick={() => void handleDelete(record)}
                        className="rounded-full bg-[#DC2626] px-3 py-1 text-[11.5px] font-semibold text-white hover:opacity-90 disabled:opacity-50"
                      >
                        Confirm delete
                      </button>
                      <button
                        type="button"
                        onClick={() => setConfirmDeleteId(null)}
                        className="rounded-full border border-black/12 dark:border-white/15 px-2.5 py-1 text-[11.5px] font-medium"
                      >
                        Cancel
                      </button>
                    </div>
                  ) : (
                    <button
                      type="button"
                      disabled={isBusy}
                      onClick={() => setConfirmDeleteId(record.id)}
                      aria-label={`Delete inquiry from ${record.name}`}
                      className="rounded-lg p-1.5 text-[#7A756B] hover:bg-black/7 dark:hover:bg-white/10 hover:text-[#DC2626] transition-colors"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}

export function InboxWindow({ onNotify }: { onNotify: (msg: string) => void }) {
  return (
    <FirebaseErrorBoundary>
      <InboxInner onNotify={onNotify} />
    </FirebaseErrorBoundary>
  );
}
