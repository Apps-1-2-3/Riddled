'use client';

import { useEffect, useRef, useState } from 'react';
import type { CampaignLevel } from '@/data/campaigns';
import type { PlayerState } from '@/data/riddles';
import { initialRound, RiddleRound, useRoundClock } from '@/components/riddle-round';
import { formatClock } from '@/utils/getDailyRiddle';
import type { LevelStats } from '@/utils/campaignProgress';
import { readDraft, removeDraft, writeDraft } from '@/utils/progressStorage';

type Totals = Pick<LevelStats, 'clues_used' | 'elapsed_seconds'>;
type Run = { index: number; totals: Totals; round: PlayerState };

function loadRun(key: string, legacyKey: string, level: CampaignLevel): Run {
  const initial: Run = { index: 0, totals: { clues_used: 0, elapsed_seconds: 0 }, round: initialRound(level.riddles[0].id) };
  try {
    const saved = readDraft<Run>(key, legacyKey);
    if (!saved || !Number.isInteger(saved.index) || saved.round?.riddleId !== level.riddles[saved.index]?.id
      || !level.riddles[saved.index] || !Number.isFinite(saved.totals?.clues_used)
      || !Number.isFinite(saved.totals?.elapsed_seconds)) return initial;
    return saved;
  } catch { return initial; }
}

function completedRound(round: PlayerState): Totals {
  return {
    clues_used: round.unlockedClues,
    elapsed_seconds: Math.max(0, Math.floor(((round.endedAt ?? 0) - (round.startedAt ?? 0)) / 1000)),
  };
}

export function LevelRunner({ level, stage, puzzle, storageKey, legacyKey, prompt, onComplete, onBack }: {
  level: CampaignLevel;
  stage: number;
  puzzle: number;
  storageKey: string;
  legacyKey: string;
  prompt?: string;
  onComplete: (stats: LevelStats) => void;
  onBack: () => void;
}) {
  const heading = useRef<HTMLHeadingElement>(null);
  const [run, setRun] = useState(() => loadRun(storageKey, legacyKey, level));
  const elapsedSeconds = useRoundClock(run.round);
  const riddle = level.riddles[run.index];
  const lastRiddle = run.index === level.riddles.length - 1;

  useEffect(() => { heading.current?.focus(); }, []);

  function save(next: Run) {
    setRun(next);
    writeDraft(storageKey, next);
  }

  function totalWith(round: PlayerState): Totals {
    const result = completedRound(round);
    return { clues_used: run.totals.clues_used + result.clues_used, elapsed_seconds: run.totals.elapsed_seconds + result.elapsed_seconds };
  }

  function changeRound(round: PlayerState) {
    if (lastRiddle && round.status !== 'playing') {
      setRun({ ...run, round });
      onComplete({ ...totalWith(round), completed_at: new Date(round.endedAt ?? Date.now()).toISOString() });
      removeDraft(storageKey);
      return;
    }
    save({ ...run, round });
  }

  function nextRiddle() {
    if (lastRiddle) return;
    const index = run.index + 1;
    save({ index, totals: totalWith(run.round), round: initialRound(level.riddles[index].id) });
  }

  return <main className="mx-auto w-full max-w-2xl px-4 py-8 sm:py-12">
    <button type="button" onClick={onBack} className="min-h-11 text-sm text-[var(--r-muted)] hover:text-[var(--r-text)]">← Back to map</button>
    <div className="mb-6 mt-3 flex flex-wrap items-end justify-between gap-4">
      <div>
        <p className="font-mono text-sm uppercase tracking-widest text-[var(--r-accent)]">Level {stage} · Puzzle {puzzle}</p>
        <h1 ref={heading} tabIndex={-1} className="mt-1 scroll-mt-6 font-serif text-3xl font-bold">{level.riddles.length === 1 ? 'Riddle' : `Riddle ${run.index + 1} of ${level.riddles.length}`}</h1>
      </div>
      <div className="flex gap-4 font-mono text-sm">
        <div><p className="text-xs uppercase text-[var(--r-muted)]">Time</p><p className="text-lg font-bold">{formatClock(elapsedSeconds)}</p></div>
        <div><p className="text-xs uppercase text-[var(--r-muted)]">Clues</p><p className="text-lg font-bold">{run.round.hasStarted ? run.round.unlockedClues : 0}/3</p></div>
      </div>
    </div>
    <RiddleRound key={riddle.id} prompt={prompt} riddle={riddle} player={run.round} onChange={changeRound} elapsedSeconds={elapsedSeconds}>
      {!lastRiddle && <button type="button" onClick={nextRiddle} className="mt-6 min-h-11 rounded-lg bg-amber-500 px-5 font-bold text-[#191104] hover:bg-amber-400">Next riddle →</button>}
    </RiddleRound>
  </main>;
}
