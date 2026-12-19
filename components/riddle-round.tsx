'use client';

import { motion } from 'framer-motion';
import { useEffect, useRef, useState, type FormEvent, type ReactNode } from 'react';
import type { PlayerState, Riddle } from '@/data/riddles';
import { checkGuess, normaliseGuess } from '@/utils/checkGuess';
import { formatClock } from '@/utils/getDailyRiddle';

export function initialRound(riddleId: string, date = ''): PlayerState {
  return { riddleId, date, startedAt: null, hasStarted: false, endedAt: null, status: 'playing', unlockedClues: 1, guesses: [], score: 0, statsRecorded: false };
}

export function useRoundClock(player: PlayerState | null) {
  const [now, setNow] = useState(Date.now);
  const startedAt = player?.startedAt;
  const endedAt = player?.endedAt;
  useEffect(() => {
    if (startedAt == null || endedAt != null) return;
    setNow(Date.now());
    const interval = window.setInterval(() => setNow(Date.now()), 250);
    return () => window.clearInterval(interval);
  }, [startedAt, endedAt]);
  return startedAt == null ? 0 : Math.max(0, Math.floor(((endedAt ?? now) - startedAt) / 1000));
}

export function RiddleRound({ riddle, player, onChange, elapsedSeconds, campaign = false, children }: {
  riddle: Omit<Riddle, 'date'>;
  player: PlayerState;
  onChange: (next: PlayerState) => void;
  elapsedSeconds: number;
  campaign?: boolean;
  children?: ReactNode;
}) {
  const [guess, setGuess] = useState('');
  const [suggestion, setSuggestion] = useState<string | null>(null);
  const [shake, setShake] = useState(0);
  const input = useRef<HTMLInputElement>(null);
  const focusOnStart = useRef(false);
  useEffect(() => {
    if (player.hasStarted && focusOnStart.current) {
      input.current?.focus();
      focusOnStart.current = false;
    }
  }, [player.hasStarted]);

  function submit(event?: FormEvent) {
    event?.preventDefault();
    const submitted = suggestion ?? guess;
    if (!submitted.trim()) return;
    const result = checkGuess(submitted, riddle);
    if (result.kind === 'DID_YOU_MEAN') {
      setSuggestion(result.canonicalAnswer);
      return;
    }
    if (result.kind === 'CORRECT') {
      onChange({ ...player, status: 'solved', endedAt: Date.now(), score: (4 - player.unlockedClues) as 1 | 2 | 3 });
    } else {
      setShake((count) => count + 1);
      advance(normaliseGuess(submitted));
    }
    setGuess('');
    setSuggestion(null);
  }

  function advance(wrongGuess?: string) {
    const guesses = wrongGuess === undefined ? player.guesses : [...player.guesses, wrongGuess];
    if (player.unlockedClues === 3) {
      onChange({ ...player, guesses, status: 'failed', endedAt: Date.now(), score: 0 });
    } else {
      onChange({ ...player, guesses, unlockedClues: player.unlockedClues === 1 ? 2 : 3 });
    }
    setSuggestion(null);
  }

  if (!player.hasStarted) {
    return <motion.section initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="rounded-2xl border border-[color:var(--r-border)] bg-[var(--r-card)] p-7 text-center shadow-xl sm:p-10">
      <h2 className="font-serif text-3xl font-bold">Ready when you are.</h2>
      <p className="mt-3 text-[var(--r-muted)]">The riddle stays hidden and the clock starts when you press Play.</p>
      <button type="button" className="mt-7 min-h-11 rounded-lg bg-amber-500 px-8 font-bold text-[#191104] hover:bg-amber-400" onClick={() => {
        focusOnStart.current = true;
        onChange({ ...player, hasStarted: true, startedAt: Date.now() });
      }}>Play</button>
    </motion.section>;
  }

  const finished = player.status !== 'playing';
  return <motion.section initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="rounded-2xl border border-[color:var(--r-border)] bg-[var(--r-card)] p-5 shadow-xl sm:p-7">
    <h2 className="font-serif text-2xl font-bold">{campaign ? 'Name the film, figure, or object' : 'What am I?'}</h2>
    <ol className="mt-6 space-y-3">
      {riddle.clues.map((clue, index) => {
        const open = index < player.unlockedClues;
        return <li key={index} className={`flex gap-3 rounded-xl border p-4 ${open ? 'border-amber-500/45 bg-amber-500/5' : 'border-[color:var(--r-border)] bg-[var(--r-surface)] text-[var(--r-muted)]'}`}>
          <span className={`grid h-7 w-7 shrink-0 place-items-center rounded-full font-mono text-xs font-bold ${open ? 'bg-amber-500 text-[#191104]' : 'border border-[color:var(--r-border)]'}`}>{index + 1}</span>
          <span className="leading-6">{open ? clue : 'Locked until your next move'}</span>
        </li>;
      })}
    </ol>
    {!finished ? <>
      <form onSubmit={submit} className="mt-6">
        <motion.div animate={{ x: shake === 0 ? 0 : shake % 2 ? [-8, 8, -5, 5, 0] : [0, -8, 8, -5, 5, 0] }} initial={false} transition={{ duration: 0.3 }}>
          <label className="sr-only" htmlFor="riddle-guess">Your answer</label>
          <input id="riddle-guess" ref={input} value={guess} onChange={(event) => { setGuess(event.target.value); setSuggestion(null); }} autoComplete="off" placeholder="Type your answer" className="min-h-11 w-full rounded-lg border border-[color:var(--r-border)] bg-[var(--r-surface)] px-4 text-base outline-none focus:border-amber-500" />
        </motion.div>
        <div className="mt-3 flex flex-wrap gap-3">
          <button type="submit" className="min-h-11 rounded-lg bg-amber-500 px-5 font-bold text-[#191104] hover:bg-amber-400">Submit</button>
          <button type="button" onClick={() => advance()} className="min-h-11 rounded-lg border border-[color:var(--r-border)] px-4 text-sm hover:bg-[var(--r-surface)]">{player.unlockedClues === 3 ? 'Reveal answer' : 'Reveal next clue'}</button>
        </div>
      </form>
      {suggestion && <p role="status" className="mt-3 rounded-lg border border-amber-500/40 bg-amber-500/10 p-3 text-sm">Did you mean: <button type="button" className="min-h-11 font-bold underline" onClick={() => submit()}>{suggestion}</button>? Press Enter to confirm.</p>}
      {player.guesses.length > 0 && <div className="mt-4 flex flex-wrap gap-2" aria-label="Previous guesses">{player.guesses.map((item, index) => <span key={index} className="rounded-full bg-[var(--r-surface)] px-3 py-1 font-mono text-xs text-[var(--r-muted)]">{item}</span>)}</div>}
    </> : <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="mt-7 border-t border-[color:var(--r-border)] pt-6">
      <p className="font-mono text-xs uppercase tracking-widest text-[var(--r-accent)]">{player.status === 'solved' ? 'Solved' : 'Answer revealed'}</p>
      <h2 className="mt-2 font-serif text-4xl font-bold">{riddle.answer}</h2>
      <p className="mt-3 leading-7 text-[var(--r-muted)]">{riddle.explanation}</p>
      <div className="mt-5 flex flex-wrap gap-3 font-mono text-sm">
        <span className="rounded-lg bg-amber-500/15 px-3 py-2">Clues Used: {player.unlockedClues} / 3</span>
        <span className="rounded-lg bg-amber-500/15 px-3 py-2">Time Taken: {formatClock(elapsedSeconds)}</span>
      </div>
      {children}
    </motion.div>}
  </motion.section>;
}
