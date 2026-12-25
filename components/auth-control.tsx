'use client';

import type { User } from '@supabase/supabase-js';
import { FormEvent, useEffect, useState } from 'react';
import { createClient } from '@/utils/supabase/client';

type Profile = { display_name: string };
type Tab = 'login' | 'signup';

function AuthModal({ onClose }: { onClose: () => void }) {
  const [tab, setTab] = useState<Tab>('login');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [displayName, setDisplayName] = useState('');
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const close = (event: KeyboardEvent) => { if (event.key === 'Escape') onClose(); };
    window.addEventListener('keydown', close); return () => window.removeEventListener('keydown', close);
  }, [onClose]);

  async function googleSignIn() {
    const supabase = createClient();
    if (!supabase) { setMessage('Authentication is not configured yet.'); return; }
    setLoading(true); setMessage('');
    const { error } = await supabase.auth.signInWithOAuth({ provider: 'google', options: { redirectTo: `${window.location.origin}/auth/callback` } });
    if (error) { setMessage(error.message); setLoading(false); }
  }
  async function submit(event: FormEvent) {
    event.preventDefault();
    const supabase = createClient();
    if (!supabase) { setMessage('Authentication is not configured yet.'); return; }
    setLoading(true); setMessage('');
    if (tab === 'login') {
      const { error } = await supabase.auth.signInWithPassword({ email, password });
      if (error) setMessage(error.message); else onClose();
    } else {
      const { data, error } = await supabase.auth.signUp({ email, password, options: { data: { display_name: displayName }, emailRedirectTo: `${window.location.origin}/auth/callback` } });
      if (error) setMessage(error.message);
      else setMessage(data.session ? 'Account created — you are signed in.' : 'Check your email to confirm your account.');
    }
    setLoading(false);
  }
  return <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4" role="presentation" onMouseDown={onClose}>
    <section role="dialog" aria-modal="true" aria-labelledby="auth-title" className="w-full max-w-md rounded-2xl border border-[color:var(--r-border)] bg-[var(--r-card)] p-6 shadow-2xl" onMouseDown={(event) => event.stopPropagation()}>
      <div className="mb-5 flex items-center justify-between"><h2 id="auth-title" className="font-serif text-2xl font-bold text-[var(--r-text)]">Welcome to Riddled</h2><button type="button" aria-label="Close sign in" onClick={onClose} className="min-h-11 min-w-11 rounded-lg text-xl text-[var(--r-muted)] hover:bg-[var(--r-surface)]">×</button></div>
      <button type="button" onClick={googleSignIn} disabled={loading} className="flex min-h-11 w-full items-center justify-center gap-2 rounded-lg border border-[color:var(--r-border)] font-medium text-[var(--r-text)] hover:bg-[var(--r-surface)] disabled:opacity-60"><span aria-hidden="true" className="font-bold text-[#4285F4]">G</span>Continue with Google</button>
      <div className="my-5 flex items-center gap-3 text-xs text-[var(--r-muted)]"><span className="h-px flex-1 bg-[var(--r-border)]" />or<span className="h-px flex-1 bg-[var(--r-border)]" /></div>
      <div className="mb-4 grid grid-cols-2 rounded-lg bg-[var(--r-surface)] p-1"><button type="button" onClick={() => { setTab('login'); setMessage(''); }} className={`min-h-10 rounded-md text-sm font-semibold ${tab === 'login' ? 'bg-[var(--r-card)] text-[var(--r-text)] shadow' : 'text-[var(--r-muted)]'}`}>Log In</button><button type="button" onClick={() => { setTab('signup'); setMessage(''); }} className={`min-h-10 rounded-md text-sm font-semibold ${tab === 'signup' ? 'bg-[var(--r-card)] text-[var(--r-text)] shadow' : 'text-[var(--r-muted)]'}`}>Sign Up</button></div>
      <form onSubmit={submit} className="space-y-3">{tab === 'signup' && <input required value={displayName} onChange={(event) => setDisplayName(event.target.value)} placeholder="Display name" className="min-h-11 w-full rounded-lg border border-[color:var(--r-border)] bg-[var(--r-surface)] px-3 text-base outline-none focus:border-amber-500" />}<input required type="email" value={email} onChange={(event) => setEmail(event.target.value)} placeholder="Email address" className="min-h-11 w-full rounded-lg border border-[color:var(--r-border)] bg-[var(--r-surface)] px-3 text-base outline-none focus:border-amber-500" /><input required minLength={6} type="password" value={password} onChange={(event) => setPassword(event.target.value)} placeholder="Password (6+ characters)" className="min-h-11 w-full rounded-lg border border-[color:var(--r-border)] bg-[var(--r-surface)] px-3 text-base outline-none focus:border-amber-500" /><button disabled={loading} className="min-h-11 w-full rounded-lg bg-amber-500 font-bold text-[#191104] hover:bg-amber-400 disabled:opacity-60">{loading ? 'Please wait…' : tab === 'login' ? 'Log In' : 'Create Account'}</button></form>
      {message && <p role="status" className="mt-3 text-sm text-amber-600 dark:text-amber-300">{message}</p>}
    </section>
  </div>;
}

export function AuthControl() {
  const [user, setUser] = useState<User | null>(null);
  const [profile, setProfile] = useState<Profile | null>(null);
  const [open, setOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [editing, setEditing] = useState(false);
  const [displayName, setDisplayName] = useState('');
  const [status, setStatus] = useState('');

  useEffect(() => {
    const supabase = createClient();
    if (!supabase) return;
    const { data } = supabase.auth.onAuthStateChange((_event, session) => setUser(session?.user ?? null));
    return () => data.subscription.unsubscribe();
  }, []);

  const userId = user?.id;
  useEffect(() => {
    setProfile(null);
    setDisplayName('');
    setMenuOpen(false);
    setEditing(false);
    setStatus('');
    if (userId) setOpen(false);
    const supabase = createClient();
    if (!userId || !supabase) return;
    let active = true;
    void (async () => {
      const { data, error } = await supabase.from('profiles').select('display_name').eq('id', userId).single();
      if (!active) return;
      if (error) console.error('Could not load Riddled profile', error);
      if (data) {
        setProfile(data);
        setDisplayName(data.display_name);
      }
    })();
    return () => { active = false; };
  }, [userId]);
  async function saveName(event: FormEvent) {
    event.preventDefault(); if (!user || !displayName.trim()) return;
    const supabase = createClient(); if (!supabase) return;
    const { error } = await supabase.from('profiles').update({ display_name: displayName.trim() }).eq('id', user.id);
    if (error) setStatus(error.message); else { setProfile((current) => current ? { ...current, display_name: displayName.trim() } : current); setEditing(false); setStatus('Saved.'); }
  }
  async function signOut() { const supabase = createClient(); if (supabase) await supabase.auth.signOut(); setMenuOpen(false); }
  if (!user) return <>{open && <AuthModal onClose={() => setOpen(false)} />}<button type="button" onClick={() => setOpen(true)} className="min-h-11 rounded-lg bg-amber-500 px-4 text-sm font-bold text-[#191104] hover:bg-amber-400">Sign In</button></>;
  const name = profile?.display_name || user.user_metadata.display_name || user.email?.split('@')[0] || 'Player';
  return <div className="relative"><button type="button" onClick={() => setMenuOpen((current) => !current)} aria-expanded={menuOpen} className="inline-flex min-h-11 items-center rounded-full border border-[color:var(--r-border)] px-3 text-sm font-semibold hover:bg-[var(--r-surface)]"><span className="max-w-24 truncate">{name}</span></button>{menuOpen && <div className="absolute right-0 z-40 mt-2 w-72 rounded-xl border border-[color:var(--r-border)] bg-[var(--r-card)] p-3 shadow-xl">{editing ? <form onSubmit={saveName}><label className="mb-1 block text-xs text-[var(--r-muted)]" htmlFor="display-name">Display name</label><input id="display-name" value={displayName} onChange={(event) => setDisplayName(event.target.value)} className="min-h-11 w-full rounded-lg border border-[color:var(--r-border)] bg-[var(--r-surface)] px-3 text-base outline-none focus:border-amber-500" /><div className="mt-2 flex gap-2"><button className="min-h-11 rounded-lg bg-amber-500 px-3 text-sm font-bold text-[#191104]">Save</button><button type="button" onClick={() => setEditing(false)} className="min-h-11 px-3 text-sm text-[var(--r-muted)]">Cancel</button></div></form> : <><button type="button" onClick={() => { setEditing(true); setStatus(''); }} className="min-h-11 w-full rounded-lg px-3 text-left text-sm hover:bg-[var(--r-surface)]">Edit Display Name</button><button type="button" onClick={signOut} className="min-h-11 w-full rounded-lg px-3 text-left text-sm text-red-500 hover:bg-[var(--r-surface)]">Sign Out</button></>}{status && <p className="mt-2 text-xs text-[var(--r-muted)]">{status}</p>}</div>}</div>;
}
