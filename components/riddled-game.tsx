'use client';

import { useEffect, useState } from 'react';
import { riddles, type PlayerState, type Riddle } from '@/data/riddles';
import { formatClock, getDailyRiddle, getLocalDateKey } from '@/utils/getDailyRiddle';
import { emptyPlayerStats, readPlayerStats, recordCompletedGame, type LocalPlayerStats } from '@/utils/playerStats';
import { initialRound, RiddleRound, useRoundClock } from '@/components/riddle-round';
import { RiddledShell } from '@/components/riddled-shell';

const APP_PREFIX = 'riddled:v1';

function stateKey(riddle: Riddle, date: string) { return `${APP_PREFIX}:state:${date}:${riddle.id}`; }
function loadStoredState(riddle: Riddle, date: string): PlayerState {
  const initial = initialRound(riddle.id, date);
  try {
    const raw = window.localStorage.getItem(stateKey(riddle, date));
    if (!raw) return initial;
    const stored = JSON.parse(raw) as Partial<PlayerState>;
    const hasStarted = stored.hasStarted ?? typeof stored.startedAt === 'number';
    return { ...initial, ...stored, riddleId: riddle.id, date, hasStarted, startedAt: hasStarted ? stored.startedAt ?? Date.now() : null };
  } catch { return initial; }
}
function formattedDate(dateKey: string) { return new Intl.DateTimeFormat(undefined, { weekday: 'long', month: 'long', day: 'numeric' }).format(new Date(`${dateKey}T12:00:00`)); }

function Stat({ label, value }: { label: string; value: string | number }) { return <div><div className="font-mono text-lg font-bold text-[var(--r-text)]">{value}</div><div className="text-xs text-[var(--r-muted)]">{label}</div></div>; }
function PlayerStatsCard({ stats }: { stats: LocalPlayerStats }) {
  const max = Math.max(1, ...stats.clueDistribution);
  return <section className="mt-6 rounded-xl border border-[color:var(--r-border)] bg-[var(--r-surface)] p-5" aria-label="Your local statistics"><div className="mb-4 flex items-center justify-between"><h3 className="font-serif text-lg font-bold text-[var(--r-text)]">Your local record</h3><span className="font-mono text-sm text-amber-500">🔥 {stats.currentStreak} streak</span></div><div className="grid grid-cols-3 gap-3 text-center text-sm"><Stat label="Played" value={stats.gamesPlayed} /><Stat label="Win rate" value={`${stats.gamesPlayed === 0 ? 0 : Math.round((stats.wins / stats.gamesPlayed) * 100)}%`} /><Stat label="Best time" value={stats.fastestSolveSeconds === null ? '—' : formatClock(stats.fastestSolveSeconds)} /></div><div className="mt-5"><p className="mb-2 font-mono text-xs uppercase tracking-[.16em] text-[var(--r-muted)]">Solve distribution</p><div className="flex gap-3">{stats.clueDistribution.map((value, index) => <div key={index} className="flex flex-1 flex-col gap-1"><div className="flex h-16 items-end"><div className="w-full rounded-t bg-amber-500/80 transition-all" style={{ height: `${Math.max(8, (value / max) * 100)}%` }} /></div><span className="text-center font-mono text-xs text-[var(--r-muted)]">C{index + 1}: {value}</span></div>)}</div></div></section>;
}

export function RiddledGame() {
  const [riddle, setRiddle] = useState<Riddle | null>(null);
  const [dateKey, setDateKey] = useState('');
  const [player, setPlayer] = useState<PlayerState | null>(null);
  const [stats, setStats] = useState<LocalPlayerStats>(emptyPlayerStats);
  const [isDevPreview, setIsDevPreview] = useState(false);
  const [resetCount, setResetCount] = useState(0);
  const elapsedSeconds = useRoundClock(player);

  useEffect(() => {
    const daily = getDailyRiddle();
    const date = getLocalDateKey();
    setRiddle(daily);
    setDateKey(date);
    setPlayer(loadStoredState(daily, date));
    setStats(readPlayerStats());
    setIsDevPreview(process.env.NODE_ENV !== 'production' && new URLSearchParams(window.location.search).get('dev') === '1');
  }, []);
  useEffect(() => {
    if (riddle && player) window.localStorage.setItem(stateKey(riddle, dateKey), JSON.stringify(player));
  }, [riddle, player, dateKey]);
  useEffect(() => { if (!player || !player.hasStarted || player.status === 'playing' || player.statsRecorded || player.startedAt === null) return; const elapsed = Math.max(0, Math.floor(((player.endedAt ?? Date.now()) - player.startedAt) / 1000)); const next = recordCompletedGame(stats, { date: player.date, won: player.status === 'solved', cluesUsed: player.unlockedClues, timeSeconds: elapsed }); setStats(next); setPlayer((current) => current ? { ...current, statsRecorded: true } : current); }, [player, stats]);
  if (!riddle || !player) return <RiddledShell section="daily">{null}</RiddledShell>;
  const clueCount = player.hasStarted ? player.unlockedClues : 0;
  const riddleNumber = riddles.indexOf(riddle) + 1;
  function resetGame() {
    if (!riddle) return;
    window.localStorage.removeItem(stateKey(riddle, dateKey));
    setPlayer(initialRound(riddle.id, dateKey));
    setResetCount((count) => count + 1);
  }

  return <RiddledShell section="daily">
    <main className="mx-auto w-full max-w-2xl px-4 py-8 sm:py-12"><section className="mb-6 grid gap-4 border-b border-[color:var(--r-border)] pb-6 sm:grid-cols-2"><div><p className="font-mono text-xs uppercase tracking-[.18em] text-amber-500">Daily cultural riddle</p><h1 className="mt-2 font-serif text-3xl font-bold">Riddled #{riddleNumber}</h1><p className="mt-1 text-sm text-[var(--r-muted)]">{formattedDate(isDevPreview ? riddle.date : dateKey)}</p></div><div className="flex items-end gap-5 sm:justify-end"><div><p className="font-mono text-xs uppercase tracking-[.14em] text-[var(--r-muted)]">Time</p><p className="font-mono text-2xl font-bold text-amber-500">{formatClock(elapsedSeconds)}</p></div><div><p className="font-mono text-xs uppercase tracking-[.14em] text-[var(--r-muted)]">Clues</p><p className="font-mono text-2xl font-bold">{clueCount}/3</p></div></div></section>
      <RiddleRound key={`${riddle.id}:${resetCount}`} riddle={riddle} player={player} onChange={setPlayer} elapsedSeconds={elapsedSeconds}>
        <PlayerStatsCard stats={stats} />
      </RiddleRound>
      {isDevPreview && <div className="mt-5 flex items-center gap-3 rounded-lg border border-dashed border-[color:var(--r-border)] p-3 text-xs text-[var(--r-muted)]"><span>Dev preview</span><select value={riddle.id} onChange={(event) => { const next = riddles.find((entry) => entry.id === event.target.value); if (next) { const date = getLocalDateKey(); setRiddle(next); setDateKey(date); setPlayer(loadStoredState(next, date)); } }} className="rounded border border-[color:var(--r-border)] bg-[var(--r-surface)] p-1 text-[var(--r-text)]">{riddles.map((entry) => <option key={entry.id} value={entry.id}>{entry.id}</option>)}</select><button type="button" onClick={resetGame} className="underline">Reset progress</button></div>}</main>
  </RiddledShell>;
}
