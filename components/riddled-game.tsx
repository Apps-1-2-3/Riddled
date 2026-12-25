'use client';

import { useEffect, useMemo, useState } from 'react';
import { riddles, type PlayerState, type Riddle } from '@/data/riddles';
import { formatClock, getDailyRiddle, getLocalDateKey } from '@/utils/getDailyRiddle';
import { derivePlayerStats, type PlayerStats } from '@/utils/playerStats';
import { readDraft, removeDraft, writeDraft } from '@/utils/progressStorage';
import { dailyResult, editionId, progressPrefix, type DailyResult } from '@/utils/userProgress';
import { initialRound, RiddleRound, useRoundClock } from '@/components/riddle-round';
import { RiddledShell } from '@/components/riddled-shell';
import { ChallengeFriend } from '@/components/challenge-friend';
import { useUserProgress } from '@/components/progress-provider';

function formattedDate(date: string) {
  return new Intl.DateTimeFormat(undefined, { weekday: 'long', month: 'long', day: 'numeric' }).format(new Date(`${date}T12:00:00`));
}

function Stat({ label, value }: { label: string; value: string | number }) {
  return <div>
    <div className="font-mono text-lg font-bold">{value}</div>
    <div className="text-xs text-[var(--r-muted)]">{label}</div>
  </div>;
}

function PlayerStatsCard({ stats }: { stats: PlayerStats }) {
  const max = Math.max(1, ...stats.clueDistribution);
  return <section className="mt-6 rounded-xl border border-[color:var(--r-border)] bg-[var(--r-surface)] p-5" aria-label="Your game statistics">
    <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
      <h3 className="font-serif text-lg font-bold">Your record</h3>
      <span className="font-mono text-sm text-[var(--r-accent)]">🔥 {stats.currentStreak} streak</span>
    </div>
    <div className="grid grid-cols-2 gap-3 text-center sm:grid-cols-3">
      <Stat label="Played" value={stats.gamesPlayed} />
      <Stat label="Solved" value={stats.totalSolved} />
      <Stat label="Win rate" value={stats.gamesPlayed ? `${Math.round(stats.totalSolved / stats.gamesPlayed * 100)}%` : '0%'} />
      <Stat label="Longest streak" value={stats.maxStreak} />
      <Stat label="Best time" value={stats.fastestSolveSeconds === null ? '—' : formatClock(stats.fastestSolveSeconds)} />
    </div>
    <p className="mb-2 mt-5 font-mono text-xs uppercase tracking-[.16em] text-[var(--r-muted)]">Solve distribution</p>
    <div className="flex gap-3">
      {stats.clueDistribution.map((value, index) => <div key={index} className="flex flex-1 flex-col gap-1">
        <div className="flex h-16 items-end">
          <div className="w-full rounded-t bg-amber-500/80" style={{ height: `${Math.max(8, value / max * 100)}%` }} />
        </div>
        <span className="text-center font-mono text-xs text-[var(--r-muted)]">C{index + 1}: {value}</span>
      </div>)}
    </div>
  </section>;
}

function restoreRound(riddle: Riddle, date: string, result: DailyResult): PlayerState {
  const end = Date.parse(result.solved_at);
  return {
    ...initialRound(riddle.id, date),
    hasStarted: true,
    startedAt: end - result.elapsed_seconds * 1000,
    endedAt: end,
    status: result.solved ? 'solved' : 'failed',
    score: result.solved ? (4 - result.clues_used) as 1 | 2 | 3 : 0,
    unlockedClues: result.clues_used,
  };
}

function DailySession({ riddle, date, owner, preview, resetCount }: {
  riddle: Riddle;
  date: string;
  owner: string | null;
  preview: boolean;
  resetCount: number;
}) {
  const { progress, save, syncFailed } = useUserProgress();
  const edition = editionId(date);
  const storageKey = `${progressPrefix(owner)}daily_draft_${edition}`;
  const [draft, setDraft] = useState(() => {
    if (preview) return initialRound(riddle.id, date);
    const oldKey = owner ? undefined : `riddled:v1:state:${date}:${riddle.id}`;
    const stored = readDraft<PlayerState>(storageKey, oldKey);
    return stored?.riddleId === riddle.id ? stored : initialRound(riddle.id, date);
  });
  const saved = preview ? undefined : progress.daily[edition];
  const player = saved ? restoreRound(riddle, date, saved) : draft;
  const elapsedSeconds = useRoundClock(player);
  const stats = useMemo(() => derivePlayerStats(Object.values(progress.daily), edition), [progress.daily, edition]);
  const clueCount = player.hasStarted ? player.unlockedClues : 0;
  const riddleNumber = riddles.indexOf(riddle) + 1;

  function changeRound(round: PlayerState) {
    setDraft(round);
    if (preview) return;
    if (round.status === 'playing') {
      writeDraft(storageKey, round);
    } else {
      save(owner, { daily: { [edition]: dailyResult(round) }, campaigns: {} });
      removeDraft(storageKey);
    }
  }

  return <>
    <section className="mb-6 grid gap-4 border-b border-[color:var(--r-border)] pb-6 sm:grid-cols-2">
      <div>
        <p className="font-mono text-xs uppercase tracking-[.18em] text-[var(--r-accent)]">Daily cultural riddle</p>
        <h1 className="mt-2 font-serif text-3xl font-bold">Riddled #{riddleNumber}</h1>
        <p className="mt-1 text-sm text-[var(--r-muted)]">{formattedDate(preview ? riddle.date : date)}</p>
      </div>
      <div className="flex items-end gap-5 sm:justify-end">
        <div><p className="font-mono text-xs uppercase tracking-[.14em] text-[var(--r-muted)]">Time</p><p className="font-mono text-2xl font-bold text-[var(--r-accent)]">{formatClock(elapsedSeconds)}</p></div>
        <div><p className="font-mono text-xs uppercase tracking-[.14em] text-[var(--r-muted)]">Clues</p><p className="font-mono text-2xl font-bold">{clueCount}/3</p></div>
      </div>
    </section>
    <RiddleRound key={resetCount} riddle={riddle} player={player} onChange={changeRound} elapsedSeconds={elapsedSeconds}>
      <PlayerStatsCard stats={stats} />
      <div className="mt-5"><ChallengeFriend /></div>
    </RiddleRound>
    {syncFailed && <p role="status" className="mt-4 text-sm text-[var(--r-muted)]">Cloud sync is unavailable. Progress stays on this device and will retry.</p>}
  </>;
}

export function RiddledGame() {
  const { owner, ready } = useUserProgress();
  const [date, setDate] = useState('');
  const [preview, setPreview] = useState(false);
  const [previewId, setPreviewId] = useState('');
  const [resetCount, setResetCount] = useState(0);

  useEffect(() => {
    function updateDate() { setDate(getLocalDateKey()); }
    updateDate();
    setPreview(process.env.NODE_ENV !== 'production' && new URLSearchParams(window.location.search).get('dev') === '1');
    const timer = window.setInterval(updateDate, 15_000);
    window.addEventListener('focus', updateDate);
    return () => {
      window.clearInterval(timer);
      window.removeEventListener('focus', updateDate);
    };
  }, []);

  const riddle = date ? (preview && riddles.find((entry) => entry.id === previewId)) || getDailyRiddle(new Date(`${date}T12:00:00`)) : null;
  return <RiddledShell section="daily">
    {ready && owner !== undefined && riddle ? <main className="mx-auto w-full max-w-2xl px-4 py-8 sm:py-12">
      <DailySession key={`${owner ?? 'guest'}:${date}:${riddle.id}:${preview}:${resetCount}`}
        owner={owner} date={date} riddle={riddle} preview={preview} resetCount={resetCount} />
      {preview && <div className="mt-5 flex flex-wrap items-center gap-3 rounded-lg border border-dashed border-[color:var(--r-border)] p-3 text-xs text-[var(--r-muted)]">
        <label htmlFor="daily-preview">Dev preview</label>
        <select id="daily-preview" value={riddle.id} onChange={(event) => setPreviewId(event.target.value)}
          className="rounded border border-[color:var(--r-border)] bg-[var(--r-surface)] p-1 text-[var(--r-text)]">
          {riddles.map((entry) => <option key={entry.id} value={entry.id}>{entry.id}</option>)}
        </select>
        <button type="button" onClick={() => setResetCount((count) => count + 1)} className="underline">Reset progress</button>
      </div>}
    </main> : <p role="status" className="mx-auto max-w-2xl px-4 py-8 text-[var(--r-muted)]">Loading daily progress…</p>}
  </RiddledShell>;
}
