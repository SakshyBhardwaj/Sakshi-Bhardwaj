import { LogOut, MessageSquareHeart, Send, Trash2 } from 'lucide-react';
import { FormEvent, useEffect, useState } from 'react';
import { onAuthStateChanged, signInWithPopup, signOut, User } from 'firebase/auth';
import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  getDocs,
  limit,
  query,
  serverTimestamp,
  Timestamp,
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
import { FirebaseErrorBoundary } from './FirebaseErrorBoundary';

type NoteColor = 'cream' | 'butter' | 'mint' | 'sky' | 'blush';

const COLOR_STYLES: Record<NoteColor, { bg: string; border: string; swatch: string; label: string }> = {
  cream: { bg: '#FFFDF7', border: '#E8E1D1', swatch: '#F5EFE0', label: 'Cream' },
  butter: { bg: '#FFF6CF', border: '#EEDB8C', swatch: '#FBE58D', label: 'Butter' },
  mint: { bg: '#EAF7EF', border: '#BEE4CC', swatch: '#BFE8CF', label: 'Mint' },
  sky: { bg: '#EBF3FF', border: '#C2D9FB', swatch: '#BDD7FA', label: 'Sky' },
  blush: { bg: '#FDEFF1', border: '#F4CBD2', swatch: '#F5C4CD', label: 'Blush' },
};

const AUTHOR_NAME_MAX = 60;
const ROLE_MAX = 60;
const MESSAGE_MIN = 2;
const MESSAGE_MAX = 240;

interface GuestbookNote {
  id: string;
  authorUid: string;
  authorName: string;
  role?: string;
  message: string;
  color: NoteColor;
  isPublic: boolean;
  createdAtMs: number;
}

function GuestbookInner({ onNotify }: { onNotify: (msg: string) => void }) {
  const [user, setUser] = useState<User | null>(auth.currentUser);
  const [notes, setNotes] = useState<GuestbookNote[]>([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [authorName, setAuthorName] = useState('');
  const [role, setRole] = useState('');
  const [message, setMessage] = useState('');
  const [color, setColor] = useState<NoteColor>('butter');

  const fetchNotes = async () => {
    setLoading(true);
    setLoadError(null);
    const path = 'guestbook_notes';
    try {
      const q = query(
        collection(db, path),
        where('isPublic', '==', true),
        limit(30),
      );
      const snap = await getDocs(q);
      const items: GuestbookNote[] = snap.docs
        .map((d) => {
          const data = d.data();
          const ts = data.createdAt;
          const createdAtMs = ts instanceof Timestamp ? ts.toMillis() : Date.now();
          return {
            id: d.id,
            authorUid: String(data.authorUid ?? ''),
            authorName: String(data.authorName ?? 'Visitor'),
            role: typeof data.role === 'string' && data.role.trim() ? data.role : undefined,
            message: String(data.message ?? ''),
            color: (data.color in COLOR_STYLES ? data.color : 'cream') as NoteColor,
            isPublic: Boolean(data.isPublic),
            createdAtMs,
          };
        })
        .sort((a, b) => b.createdAtMs - a.createdAtMs);
      setNotes(items);
    } catch (error) {
      setLoadError('Could not load visitor notes right now. Please try again.');
      try {
        handleFirestoreError(error, OperationType.LIST, path);
      } catch {
        // Already logged structured error info
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    void testFirestoreConnection();
    const unsub = onAuthStateChanged(auth, (u) => {
      setUser(u);
      if (u?.displayName && !authorName) {
        setAuthorName(u.displayName.slice(0, AUTHOR_NAME_MAX));
      }
    });
    void fetchNotes();
    return unsub;
  }, []);

  const handleSignIn = async () => {
    try {
      const cred = await signInWithPopup(auth, googleProvider);
      if (cred.user.displayName && !authorName) {
        setAuthorName(cred.user.displayName.slice(0, AUTHOR_NAME_MAX));
      }
      onNotify(`Signed in as ${cred.user.displayName ?? 'visitor'}`);
    } catch {
      onNotify('Sign-in was cancelled');
    }
  };

  const handleSignOut = async () => {
    await signOut(auth);
    onNotify('Signed out');
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!user) {
      onNotify('Please sign in with Google to leave a note');
      return;
    }
    const cleanName = authorName.trim().slice(0, AUTHOR_NAME_MAX);
    const cleanRole = role.trim().slice(0, ROLE_MAX);
    const cleanMsg = message.trim().slice(0, MESSAGE_MAX);
    if (cleanName.length < 1 || cleanMsg.length < MESSAGE_MIN) {
      onNotify('Add your name and a short note first');
      return;
    }

    setSubmitting(true);
    const path = 'guestbook_notes';
    try {
      const payload: Record<string, unknown> = {
        authorUid: user.uid,
        authorName: cleanName,
        message: cleanMsg,
        color,
        isPublic: true,
        createdAt: serverTimestamp(),
      };
      if (cleanRole) payload.role = cleanRole;

      const created = await addDoc(collection(db, path), payload);
      const newNote: GuestbookNote = {
        id: created.id,
        authorUid: user.uid,
        authorName: cleanName,
        role: cleanRole || undefined,
        message: cleanMsg,
        color,
        isPublic: true,
        createdAtMs: Date.now(),
      };
      setNotes((prev) => [newNote, ...prev].slice(0, 30));
      setMessage('');
      setRole('');
      onNotify('Note pinned to Sakshi’s guestbook!');
    } catch (error) {
      const raw = error instanceof Error ? error.message : '';
      if (raw.toLowerCase().includes('quota')) {
        onNotify('Guestbook daily limit reached. Please try again tomorrow.');
      } else {
        onNotify('Could not post note. Please verify your Google sign-in.');
      }
      try {
        handleFirestoreError(error, OperationType.CREATE, path);
      } catch {
        // Logged structured context
      }
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (note: GuestbookNote) => {
    if (!user || user.uid !== note.authorUid) return;
    const path = `guestbook_notes/${note.id}`;
    try {
      await deleteDoc(doc(db, 'guestbook_notes', note.id));
      setNotes((prev) => prev.filter((n) => n.id !== note.id));
      onNotify('Note removed');
    } catch (error) {
      onNotify('Could not delete note');
      try {
        handleFirestoreError(error, OperationType.DELETE, path);
      } catch {
        // Logged structured context
      }
    }
  };

  const formatDate = (ms: number) =>
    new Date(ms).toLocaleDateString('en-US', { month: 'short', day: 'numeric' });

  return (
    <div className="p-5 sm:p-6 space-y-5">
      {/* Header */}
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <div className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.12em] text-[#7A756B] dark:text-white/50">
            <MessageSquareHeart className="h-3.5 w-3.5 text-[var(--os-accent)]" />
            <span>Visitor Guestbook</span>
          </div>
          <h2 className="mt-1 font-serif text-[26px] font-semibold leading-tight tracking-tight">
            Leave a little note
          </h2>
          <p className="mt-0.5 text-[13px] text-[#6B675E] dark:text-white/60">
            Say hello, drop feedback, or share what you enjoyed exploring.
          </p>
        </div>

        {user ? (
          <button
            type="button"
            onClick={handleSignOut}
            className="inline-flex items-center gap-1.5 rounded-full border border-black/10 dark:border-white/15 px-3 py-1.5 text-[11.5px] font-medium hover:bg-black/5 dark:hover:bg-white/10 transition-colors"
          >
            <LogOut className="h-3 w-3" />
            <span>Sign out</span>
          </button>
        ) : (
          <button
            type="button"
            onClick={handleSignIn}
            className="inline-flex items-center gap-2 rounded-full bg-[#111110] dark:bg-white text-white dark:text-[#111110] px-4 py-1.5 text-[12px] font-semibold hover:opacity-90 transition-opacity whitespace-nowrap"
          >
            <span>Sign in to write</span>
          </button>
        )}
      </div>

      {/* Composer (only when signed in) */}
      {user && (
        <form
          onSubmit={handleSubmit}
          className="rounded-2xl border border-black/8 dark:border-white/12 bg-[#FAF8F4] dark:bg-[#22252E] p-4 space-y-3"
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            <input
              type="text"
              required
              maxLength={AUTHOR_NAME_MAX}
              value={authorName}
              onChange={(e) => setAuthorName(e.target.value)}
              placeholder="Your name"
              className="rounded-xl border border-black/10 dark:border-white/12 bg-white dark:bg-[#171A21] px-3 py-2 text-[13px] focus:outline-none focus:ring-2 focus:ring-[var(--os-accent)]"
            />
            <input
              type="text"
              maxLength={ROLE_MAX}
              value={role}
              onChange={(e) => setRole(e.target.value)}
              placeholder="Role or city (optional)"
              className="rounded-xl border border-black/10 dark:border-white/12 bg-white dark:bg-[#171A21] px-3 py-2 text-[13px] focus:outline-none focus:ring-2 focus:ring-[var(--os-accent)]"
            />
          </div>

          <textarea
            rows={2}
            required
            minLength={MESSAGE_MIN}
            maxLength={MESSAGE_MAX}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Write a kind note or favorite detail from the portfolio…"
            className="w-full resize-none rounded-xl border border-black/10 dark:border-white/12 bg-white dark:bg-[#171A21] px-3 py-2 text-[13px] focus:outline-none focus:ring-2 focus:ring-[var(--os-accent)]"
          />

          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-1.5">
              {(Object.keys(COLOR_STYLES) as NoteColor[]).map((c) => (
                <button
                  key={c}
                  type="button"
                  title={COLOR_STYLES[c].label}
                  onClick={() => setColor(c)}
                  style={{ backgroundColor: COLOR_STYLES[c].swatch }}
                  className={`h-5 w-5 rounded-full border transition-transform ${
                    color === c
                      ? 'scale-110 border-[#1A1A18] dark:border-white ring-2 ring-black/15'
                      : 'border-black/15 hover:scale-105'
                  }`}
                />
              ))}
              <span className="ml-2 text-[11px] tabular-nums text-[#7A756B] dark:text-white/45">
                {message.length}/{MESSAGE_MAX}
              </span>
            </div>

            <button
              type="submit"
              disabled={submitting || message.trim().length < MESSAGE_MIN}
              className="inline-flex items-center gap-1.5 rounded-full bg-[var(--os-accent)] px-4 py-1.5 text-[12px] font-semibold text-white hover:opacity-92 disabled:opacity-50 transition-opacity"
            >
              <Send className="h-3.5 w-3.5" />
              <span>{submitting ? 'Posting…' : 'Pin note'}</span>
            </button>
          </div>
        </form>
      )}

      {/* Notes Grid */}
      {loading ? (
        <div className="py-10 text-center text-[13px] text-[#7A756B] dark:text-white/50">
          Loading visitor notes…
        </div>
      ) : loadError ? (
        <div className="py-8 text-center space-y-2">
          <p className="text-[13px] text-[#7A756B] dark:text-white/60">{loadError}</p>
          <button
            type="button"
            onClick={fetchNotes}
            className="text-[12px] font-semibold text-[var(--os-accent)] underline underline-offset-4"
          >
            Retry
          </button>
        </div>
      ) : notes.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-black/12 dark:border-white/15 py-10 px-6 text-center space-y-2">
          <p className="text-[13.5px] font-medium">No notes pinned yet</p>
          <p className="text-[12.5px] text-[#6B675E] dark:text-white/55">
            Be the first visitor to leave a note on Sakshi&apos;s desktop wall.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {notes.map((note, idx) => {
            const theme = COLOR_STYLES[note.color];
            const isOwner = user?.uid === note.authorUid;
            const tilt = idx % 3 === 0 ? '-rotate-[0.6deg]' : idx % 3 === 1 ? 'rotate-[0.7deg]' : '';
            return (
              <article
                key={note.id}
                style={{ backgroundColor: theme.bg, borderColor: theme.border }}
                className={`group rounded-2xl border p-4 text-[#1A1A18] shadow-[0_6px_16px_rgba(26,26,24,0.06)] transition-transform duration-150 hover:rotate-0 hover:-translate-y-0.5 ${tilt}`}
              >
                <p className="text-[13px] leading-relaxed whitespace-pre-wrap break-words">
                  {note.message}
                </p>
                <div className="mt-3 pt-2.5 border-t border-black/8 flex items-center justify-between gap-2 text-[11.5px]">
                  <div className="min-w-0">
                    <span className="font-semibold text-[#1A1A18] truncate block">
                      {note.authorName}
                    </span>
                    <span className="text-[#6B675E] truncate block">
                      {[note.role, formatDate(note.createdAtMs)].filter(Boolean).join(' · ')}
                    </span>
                  </div>
                  {isOwner && (
                    <button
                      type="button"
                      onClick={() => handleDelete(note)}
                      aria-label="Delete your note"
                      className="rounded-lg p-1.5 text-[#7A756B] hover:bg-black/8 hover:text-[#DC2626] transition-colors shrink-0"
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

export function GuestbookWindow({ onNotify }: { onNotify: (msg: string) => void }) {
  return (
    <FirebaseErrorBoundary>
      <GuestbookInner onNotify={onNotify} />
    </FirebaseErrorBoundary>
  );
}
