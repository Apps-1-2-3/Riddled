'use client';

import { useEffect, useRef, useState, type MouseEvent } from 'react';

function copyWithTextarea(text: string, button: HTMLButtonElement) {
  const previousFocus = document.activeElement;
  const field = document.createElement('textarea');
  field.value = text;
  field.readOnly = true;
  field.tabIndex = -1;
  field.style.cssText = 'position:fixed;top:0;left:0;opacity:0;pointer-events:none;font-size:16px';
  // In a modal dialog, the textarea must be inside the dialog to receive focus.
  (button.closest('dialog[open]') ?? document.body).appendChild(field);
  try {
    field.focus({ preventScroll: true });
    field.select();
    field.setSelectionRange(0, text.length);
    if (!document.execCommand('copy')) throw new Error('Clipboard copy unavailable');
  } finally {
    field.remove();
    if (previousFocus instanceof HTMLElement) previousFocus.focus({ preventScroll: true });
  }
}

export function ChallengeFriend({ path = '/' }: { path?: string }) {
  const [status, setStatus] = useState<'idle' | 'copied' | 'failed'>('idle');
  const [manualLink, setManualLink] = useState('');
  const reset = useRef<ReturnType<typeof setTimeout>>();
  const attempt = useRef(0);
  useEffect(() => () => {
    attempt.current += 1;
    clearTimeout(reset.current);
  }, []);

  async function share(event: MouseEvent<HTMLButtonElement>) {
    const button = event.currentTarget;
    const currentAttempt = ++attempt.current;
    clearTimeout(reset.current);
    const url = new URL(path, window.location.origin);
    url.searchParams.set('utm_source', 'friend_challenge');
    url.searchParams.set('utm_medium', 'share');
    try {
      try { await navigator.clipboard.writeText(url.href); }
      catch { copyWithTextarea(url.href, button); }
      if (currentAttempt !== attempt.current) return;
      setStatus('copied');
      reset.current = setTimeout(() => setStatus('idle'), 2500);
    } catch {
      if (currentAttempt !== attempt.current) return;
      setManualLink(url.href);
      setStatus('failed');
    }
  }

  return <div>
    <button type="button" onClick={share}
      className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg border border-amber-500/50 px-4 text-sm font-bold text-[var(--r-accent)] hover:bg-amber-500/10">
      <svg aria-hidden="true" viewBox="0 0 24 24" className="h-4 w-4 fill-none stroke-current stroke-2" strokeLinecap="round" strokeLinejoin="round">
        {status === 'copied' ? <path d="m5 12 4 4L19 6" /> : <path d="M10 13a4 4 0 0 0 6 0l4-4a4 4 0 0 0-6-6l-2 2m2 6a4 4 0 0 0-6 0l-4 4a4 4 0 0 0 6 6l2-2" />}
      </svg>
      <span aria-live="polite">{status === 'copied' ? 'Link copied!' : 'Challenge a Friend'}</span>
    </button>
    {status === 'failed' && <label className="mt-2 block text-sm text-[var(--r-muted)]">
      Copy this link manually
      <input readOnly value={manualLink} onFocus={(event) => event.currentTarget.select()}
        className="mt-1 block w-full rounded border border-[color:var(--r-border)] bg-[var(--r-surface)] p-2 text-base" />
    </label>}
  </div>;
}
