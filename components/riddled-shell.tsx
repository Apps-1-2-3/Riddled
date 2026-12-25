'use client';

import Link from 'next/link';
import { AnimatePresence, motion } from 'framer-motion';
import { useEffect, useState, type FormEvent, type ReactNode } from 'react';
import { AuthControl } from '@/components/auth-control';

function Modal({ title, onClose, children }: { title: string; onClose: () => void; children: React.ReactNode }) {
  return <motion.div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onMouseDown={onClose}>
    <motion.section role="dialog" aria-modal="true" aria-labelledby="modal-title" className="w-full max-w-lg rounded-2xl border border-[color:var(--r-border)] bg-[var(--r-card)] p-6 shadow-2xl" initial={{ y: 16, scale: .98 }} animate={{ y: 0, scale: 1 }} exit={{ y: 16, scale: .98 }} onMouseDown={(event) => event.stopPropagation()}>
      <div className="mb-5 flex items-center justify-between gap-4"><h2 id="modal-title" className="font-serif text-2xl font-bold text-[var(--r-text)]">{title}</h2><button type="button" aria-label="Close dialog" onClick={onClose} className="min-h-11 min-w-11 rounded-lg text-xl text-[var(--r-muted)] hover:bg-[var(--r-surface)] hover:text-[var(--r-text)]">×</button></div>
      {children}
    </motion.section>
  </motion.div>;
}

const themeKey = 'riddled:v1:theme';
const linkClass = 'inline-flex min-h-11 items-center rounded-full px-3 text-sm font-semibold';

export function RiddledShell({ section, children }: { section: 'daily' | 'campaigns' | 'privacy'; children: ReactNode }) {
  const [theme, setTheme] = useState<'dark' | 'light'>('dark');
  const [howToPlayOpen, setHowToPlayOpen] = useState(false);
  const [feedbackOpen, setFeedbackOpen] = useState(false);
  const [feedback, setFeedback] = useState('');
  const [feedbackStatus, setFeedbackStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const wordCount = feedback.trim() ? feedback.trim().split(/\s+/).length : 0;

  useEffect(() => {
    try { if (window.localStorage.getItem(themeKey) === 'light') setTheme('light'); } catch { /* Storage can be disabled. */ }
  }, []);
  useEffect(() => {
    function escape(event: KeyboardEvent) {
      if (event.key === 'Escape') { setHowToPlayOpen(false); setFeedbackOpen(false); }
    }
    window.addEventListener('keydown', escape);
    return () => window.removeEventListener('keydown', escape);
  }, []);

  function toggleTheme() {
    const next = theme === 'dark' ? 'light' : 'dark';
    setTheme(next);
    try { window.localStorage.setItem(themeKey, next); } catch { /* Theme still applies for this visit. */ }
  }

  async function sendFeedback(event: FormEvent) {
    event.preventDefault();
    if (!wordCount || wordCount > 250) return;
    setFeedbackStatus('loading');
    try {
      const response = await fetch('/api/feedback', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ message: feedback }) });
      if (!response.ok) throw new Error();
      setFeedback('');
      setFeedbackStatus('success');
    } catch { setFeedbackStatus('error'); }
  }

  return <div className="riddled-shell flex min-h-dvh flex-col bg-[var(--r-bg)] text-[var(--r-text)]" data-theme={theme}>
    <header className="border-b border-[color:var(--r-border)] bg-[var(--r-nav)]">
      <nav aria-label="Main navigation" className="mx-auto flex w-full max-w-6xl flex-wrap items-center justify-between gap-x-4 gap-y-2 px-4 py-3 sm:px-6">
        <Link href="/" className="font-serif text-2xl font-bold tracking-tight">Riddled</Link>
        <div className="flex flex-wrap items-center gap-1 sm:gap-2">
          <Link href="/" aria-current={section === 'daily' ? 'page' : undefined} className={`${linkClass} ${section === 'daily' ? 'bg-amber-500 text-[#191104]' : 'hover:bg-[var(--r-surface)]'}`}>Daily</Link>
          <Link href="/campaigns" aria-current={section === 'campaigns' ? 'page' : undefined} className={`${linkClass} ${section === 'campaigns' ? 'bg-amber-500 text-[#191104]' : 'hover:bg-[var(--r-surface)]'}`}>Campaigns</Link>
          <button type="button" onClick={() => setHowToPlayOpen(true)} className="min-h-11 rounded-lg px-2 sm:px-3 text-sm font-medium text-[var(--r-muted)] hover:bg-[var(--r-surface)] hover:text-[var(--r-text)]">How to Play</button>
          <button type="button" onClick={() => { setFeedbackStatus('idle'); setFeedbackOpen(true); }} className="inline-flex min-h-11 items-center gap-2 rounded-lg px-3 text-sm font-medium text-[var(--r-muted)] hover:bg-[var(--r-surface)] hover:text-[var(--r-text)]"><svg aria-hidden="true" viewBox="0 0 24 24" className="h-4 w-4 fill-none stroke-current stroke-2"><path d="M20 15a4 4 0 0 1-4 4H8l-4 3v-7a4 4 0 0 1-1-3V8a4 4 0 0 1 4-4h9a4 4 0 0 1 4 4Z" /></svg>Feedback</button>
          <button type="button" aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`} onClick={toggleTheme} className="min-h-11 rounded-lg border border-[color:var(--r-border)] px-3 font-mono text-xs font-bold text-[var(--r-text)] hover:bg-[var(--r-surface)]">{theme === 'dark' ? 'Light' : 'Dark'}</button>
          <AuthControl />
        </div>
      </nav>
    </header>
    {children}
    <footer className="mt-auto border-t border-[color:var(--r-border)] px-4 text-center">
      <Link href="/privacy" aria-current={section === 'privacy' ? 'page' : undefined}
        className="inline-flex min-h-11 items-center px-2 text-xs text-[var(--r-muted)] hover:text-[var(--r-text)] hover:underline">
        Privacy
      </Link>
    </footer>
    <AnimatePresence>{howToPlayOpen && <Modal title="How to Play" onClose={() => setHowToPlayOpen(false)}><ul className="space-y-3 text-sm leading-6 text-[var(--r-muted)]"><li>The riddle stays hidden and the timer stays at 0:00 until you click <strong className="text-[var(--r-text)]">Play</strong>.</li><li>You get up to three progressive clues. Fewer clues earns a better score: clue 1 = 3/3, clue 2 = 2/3, clue 3 = 1/3.</li><li>A wrong guess or <strong className="text-[var(--r-text)]">Reveal Next Clue</strong> unlocks the next clue.</li><li>Minor spelling typos receive a free <strong className="text-[var(--r-text)]">Did you mean?</strong> prompt without costing a clue.</li><li>A new daily riddle unlocks at local midnight. Campaign levels unlock in order. The number of riddles in each level depends on the campaign.</li></ul></Modal>}{feedbackOpen && <Modal title="Send feedback" onClose={() => setFeedbackOpen(false)}><form onSubmit={sendFeedback}><label htmlFor="feedback" className="sr-only">Feedback message</label><textarea id="feedback" value={feedback} onChange={(event) => { setFeedback(event.target.value); setFeedbackStatus('idle'); }} rows={6} maxLength={2000} placeholder="What should Riddled do better?" className="w-full rounded-lg border border-[color:var(--r-border)] bg-[var(--r-surface)] p-3 text-base text-[var(--r-text)] outline-none focus:border-amber-500" /><div className={`mt-2 text-right font-mono text-xs ${wordCount > 250 ? 'text-red-400' : 'text-[var(--r-muted)]'}`}>{wordCount} / 250 words</div>{feedbackStatus === 'success' && <p className="mt-3 text-sm text-emerald-500">Thanks — your feedback was sent.</p>}{feedbackStatus === 'error' && <p className="mt-3 text-sm text-red-400">Couldn&apos;t send feedback. Please try again.</p>}<button type="submit" disabled={!feedback.trim() || wordCount > 250 || feedbackStatus === 'loading'} className="mt-4 min-h-11 rounded-lg bg-amber-500 px-5 font-bold text-[#191104] disabled:cursor-not-allowed disabled:opacity-50">{feedbackStatus === 'loading' ? 'Sending…' : 'Submit Feedback'}</button></form></Modal>}</AnimatePresence>
  </div>;
}
