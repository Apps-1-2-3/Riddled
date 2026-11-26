'use client';

import { AnimatePresence, motion } from 'framer-motion';
import { useEffect, useMemo, useRef, useState } from 'react';
import { riddles, type PlayerState, type Riddle } from '@/data/riddles';
import { createChallengeUrl, decodeChallenge, type ChallengePayload } from '@/utils/challenge';
import { checkGuess, normaliseGuess } from '@/utils/checkGuess';
import { getDailyRiddle, formatClock, formatCountdown, getLocalDateKey, getMillisecondsUntilLocalMidnight } from '@/utils/getDailyRiddle';
import { emptyPlayerStats, PLAYER_STATS_KEY, readPlayerStats, recordCompletedGame, type LocalPlayerStats } from '@/utils/playerStats';

const APP_PREFIX = 'riddled:v1';

function stateKey(riddle: Riddle, date: string) {
  return `${APP_PREFIX}:state:${date}:${riddle.id}`;
}

function makeInitialState(riddle: Riddle, date: string): PlayerState {
  return {
    riddleId: riddle.id,
    date,
    startedAt: Date.now(),
    endedAt: null,
    status: 'playing',
    unlockedClues: 1,
    guesses: [],
    score: 0,
    statsRecorded: false,
  };
}

function loadStoredPlayerState(riddle: Riddle, date: string): PlayerState {
  const saved = window.localStorage.getItem(stateKey(riddle, date));
  if (!saved) return makeInitialState(riddle, date);

  try {
    const parsed = JSON.parse(saved) as PlayerState;
    return parsed.riddleId === riddle.id && parsed.date === date
      ? parsed
      : makeInitialState(riddle, date);
  } catch {
    return makeInitialState(riddle, date);
  }
}

type DidYouMeanPrompt = { normalisedInput: string; canonicalAnswer: string };
type CopyFeedback = 'share' | 'challenge' | null;

function Stat({ label, value, accent = false }: { label: string; value: string; accent?: boolean }) {
  return (
    <div className="rounded-xl border border-white/10 bg-[#13161C] px-3 py-2.5 text-left shadow-[0_8px_28px_rgba(0,0,0,.2)]">
      <p className="text-[10px] font-semibold uppercase tracking-[.16em] text-zinc-500">{label}</p>
      <p className={`mt-0.5 font-mono text-sm font-bold tabular-nums ${accent ? 'text-[#F59E0B]' : 'text-[#F3F4F6]'}`}>{value}</p>
    </div>
  );
}

function ResultBadge({ label, value, amber = false }: { label: string; value: string; amber?: boolean }) {
  return (
    <div className="rounded-xl border border-white/10 bg-[#13161C] px-4 py-3">
      <p className="font-mono text-[10px] font-semibold uppercase tracking-[.15em] text-zinc-500">{label}</p>
      <p className={`mt-1 font-mono text-base font-bold tabular-nums ${amber ? 'text-[#F59E0B]' : 'text-[#F3F4F6]'}`}>{value}</p>
    </div>
  );
}

function PlayerStatsCard({ stats }: { stats: LocalPlayerStats }) {
  const winRate = stats.gamesPlayed === 0 ? 0 : Math.round((stats.wins / stats.gamesPlayed) * 100);
  const maximum = Math.max(...stats.clueDistribution, 1);

  return (
    <section className="mt-5 rounded-xl border border-white/10 bg-[#0B0D10]/55 p-4 sm:p-5" aria-label="Your local stats">
      <div className="flex items-center justify-between gap-3">
        <p className="font-mono text-[10px] font-bold uppercase tracking-[.18em] text-zinc-500">Your local stats</p>
        <span className="font-mono text-xs text-[#F59E0B]">🔥 {stats.currentStreak} streak</span>
      </div>
      <div className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-4">
        <ResultBadge label="Played" value={String(stats.gamesPlayed)} />
        <ResultBadge label="Win rate" value={`${winRate}%`} />
        <ResultBadge label="Best streak" value={String(stats.maxStreak)} />
        <ResultBadge label="Fastest" value={stats.fastestSolveSeconds === null ? '—' : formatClock(stats.fastestSolveSeconds)} amber />
      </div>
      <div className="mt-5">
        <p className="font-mono text-[10px] font-semibold uppercase tracking-[.15em] text-zinc-500">Solve distribution</p>
        <div className="mt-3 grid h-24 grid-cols-3 items-end gap-3" aria-label="Solve distribution by clue used">
          {stats.clueDistribution.map((count, index) => (
            <div key={index} className="flex h-full flex-col items-center justify-end gap-1.5">
              <span className="font-mono text-xs text-zinc-400">{count}</span>
              <div className="flex h-16 w-full max-w-16 items-end rounded-t-md bg-white/5 px-1">
                <motion.div
                  initial={{ height: 0 }}
                  animate={{ height: `${Math.max((count / maximum) * 100, count > 0 ? 12 : 0)}%` }}
                  className="w-full rounded-t-sm bg-[#F59E0B]"
                />
              </div>
              <span className="font-mono text-[10px] text-zinc-500">Clue {index + 1}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function HeadToHeadCard({ challenge, playerStatus, cluesUsed, timeSeconds }: {
  challenge: ChallengePayload;
  playerStatus: PlayerState['status'];
  cluesUsed: 1 | 2 | 3;
  timeSeconds: number;
}) {
  const playerWon = playerStatus === 'solved'
    && (cluesUsed < challenge.cluesUsed || (cluesUsed === challenge.cluesUsed && timeSeconds < challenge.timeSeconds));
  const tie = playerStatus === 'solved' && cluesUsed === challenge.cluesUsed && timeSeconds === challenge.timeSeconds;
  const headline = tie ? 'It’s a tie.' : playerWon ? 'You beat your friend.' : 'Your friend takes this one.';
  const detail = tie
    ? 'You both matched the same clue count and time.'
    : playerWon
      ? cluesUsed < challenge.cluesUsed
        ? `You used ${challenge.cluesUsed - cluesUsed} fewer clue${challenge.cluesUsed - cluesUsed === 1 ? '' : 's'}.`
        : `You were ${challenge.timeSeconds - timeSeconds}s faster.`
      : playerStatus === 'failed'
        ? 'You can challenge them again with tomorrow’s riddle.'
        : cluesUsed > challenge.cluesUsed
          ? `They used ${cluesUsed - challenge.cluesUsed} fewer clue${cluesUsed - challenge.cluesUsed === 1 ? '' : 's'}.`
          : `They were ${timeSeconds - challenge.timeSeconds}s faster.`;

  return (
    <section className="mt-5 rounded-xl border border-[#F59E0B]/30 bg-[#F59E0B]/[.08] p-4 sm:p-5">
      <p className="font-mono text-[10px] font-bold uppercase tracking-[.18em] text-[#F59E0B]">Head to head</p>
      <h3 className="mt-1 text-lg font-black text-[#F3F4F6]">{headline}</h3>
      <div className="mt-4 grid grid-cols-2 gap-2 font-mono text-sm">
        <div className="rounded-lg bg-black/20 p-3 text-zinc-300"><span className="block text-[10px] uppercase tracking-[.14em] text-zinc-500">Friend</span>{challenge.cluesUsed} clue{challenge.cluesUsed === 1 ? '' : 's'} · {challenge.timeSeconds}s</div>
        <div className="rounded-lg bg-black/20 p-3 text-zinc-300"><span className="block text-[10px] uppercase tracking-[.14em] text-zinc-500">You</span>{playerStatus === 'solved' ? `${cluesUsed} clue${cluesUsed === 1 ? '' : 's'} · ${timeSeconds}s` : 'Not solved'}</div>
      </div>
      <p className="mt-3 text-sm text-amber-100/75">{detail}</p>
    </section>
  );
}

function DevPreviewBar({ riddleId, onSelect, onReset, onChallenge }: {
  riddleId: string;
  onSelect: (id: string) => void;
  onReset: () => void;
  onChallenge: () => void;
}) {
  return (
    <aside className="mb-4 rounded-xl border border-sky-400/25 bg-sky-400/10 p-3 text-sky-100">
      <div className="flex flex-wrap items-center gap-2">
        <span className="mr-1 font-mono text-[10px] font-bold uppercase tracking-[.16em] text-sky-300">Dev preview</span>
        <label className="sr-only" htmlFor="dev-riddle">Preview riddle</label>
        <select id="dev-riddle" value={riddleId} onChange={(event) => onSelect(event.target.value)} className="min-h-11 max-w-40 rounded-lg border border-sky-300/25 bg-[#0B0D10] px-3 text-sm text-sky-50 outline-none focus:border-sky-300">
          {riddles.map((riddle) => <option key={riddle.id} value={riddle.id}>{riddle.id}</option>)}
        </select>
        <button type="button" onClick={onReset} className="min-h-11 rounded-lg border border-sky-300/30 px-3 text-xs font-bold hover:bg-sky-300/10">Reset progress</button>
        <button type="button" onClick={onChallenge} className="min-h-11 rounded-lg border border-sky-300/30 px-3 text-xs font-bold hover:bg-sky-300/10">Test challenge link</button>
      </div>
    </aside>
  );
}

export function RiddledGame() {
  const [riddle, setRiddle] = useState<Riddle | null>(null);
  const [player, setPlayer] = useState<PlayerState | null>(null);
  const [answer, setAnswer] = useState('');
  const [feedback, setFeedback] = useState<string | null>(null);
  const [didYouMean, setDidYouMean] = useState<DidYouMeanPrompt | null>(null);
  const [shakeCount, setShakeCount] = useState(0);
  const [stats, setStats] = useState<LocalPlayerStats>(() => emptyPlayerStats());
  const [challenge, setChallenge] = useState<ChallengePayload | null>(null);
  const [devMode, setDevMode] = useState(false);
  const [copyFeedback, setCopyFeedback] = useState<CopyFeedback>(null);
  const [fallbackText, setFallbackText] = useState<string | null>(null);
  const [now, setNow] = useState(() => Date.now());
  const answerInputRef = useRef<HTMLInputElement>(null);

  // This runs in the browser so the local calendar date is the player’s, not the server’s.
  useEffect(() => {
    const today = getLocalDateKey();
    const params = new URLSearchParams(window.location.search);
    const canUseDevTools = process.env.NODE_ENV !== 'production' && params.get('dev') === '1';
    const dailyRiddle = getDailyRiddle();
    const requestedId = params.get('riddle');
    const selectedRiddle = canUseDevTools && requestedId
      ? riddles.find((entry) => entry.id === requestedId) ?? dailyRiddle
      : dailyRiddle;

    setRiddle(selectedRiddle);
    setPlayer(loadStoredPlayerState(selectedRiddle, today));
    setStats(readPlayerStats());
    setDevMode(canUseDevTools);
  }, []);

  useEffect(() => {
    const interval = window.setInterval(() => setNow(Date.now()), 1000);
    return () => window.clearInterval(interval);
  }, []);

  // A tab left open overnight receives the new local-date puzzle without a refresh.
  useEffect(() => {
    if (devMode || !player || getLocalDateKey(new Date(now)) === player.date) return;

    const date = getLocalDateKey(new Date(now));
    const nextRiddle = getDailyRiddle(new Date(now));

    setRiddle(nextRiddle);
    setPlayer(loadStoredPlayerState(nextRiddle, date));
    setAnswer('');
    setDidYouMean(null);
    setFeedback('A new local daily riddle is ready.');
  }, [now, player, devMode]);

  useEffect(() => {
    if (riddle && player) {
      window.localStorage.setItem(stateKey(riddle, player.date), JSON.stringify(player));
    }
  }, [player, riddle]);

  useEffect(() => {
    if (!riddle) return;
    const incoming = decodeChallenge(new URLSearchParams(window.location.search).get('c'));
    setChallenge(incoming?.riddleId === riddle.id ? incoming : null);
  }, [riddle]);

  useEffect(() => {
    if (!player || !riddle || player.status === 'playing' || player.statsRecorded) return;

    const timeSeconds = Math.max(0, Math.floor(((player.endedAt ?? Date.now()) - player.startedAt) / 1000));
    const nextStats = recordCompletedGame(readPlayerStats(), {
      date: player.date,
      won: player.status === 'solved',
      cluesUsed: player.unlockedClues,
      timeSeconds,
    });

    window.localStorage.setItem(PLAYER_STATS_KEY, JSON.stringify(nextStats));
    setStats(nextStats);
    setPlayer({ ...player, statsRecorded: true });
  }, [player, riddle]);

  const timerSeconds = useMemo(() => {
    if (!player) return 0;
    const endpoint = player.endedAt ?? now;
    return Math.floor((endpoint - player.startedAt) / 1000);
  }, [now, player]);

  if (!riddle || !player) {
    return (
      <main className="grid min-h-dvh place-items-center bg-[#0B0D10] px-4 text-[#F3F4F6]">
        <div className="font-mono text-sm tracking-[.18em] text-[#F59E0B]">LOADING TODAY&apos;S RIDDLE</div>
      </main>
    );
  }

  // Capture non-null values for event handlers, which run after this render.
  const currentRiddle = riddle;
  const currentPlayer = player;
  const nextRiddleCountdown = formatCountdown(getMillisecondsUntilLocalMidnight(new Date(now)));
  const hasEnded = player?.status !== 'playing';
  const riddleNumber = Math.max(1, riddles.findIndex((entry) => entry.id === riddle.id) + 1);
  const finalTimeSeconds = Math.max(0, timerSeconds);
  const resultStats = currentPlayer.status === 'playing' || currentPlayer.statsRecorded
    ? stats
    : recordCompletedGame(stats, {
        date: currentPlayer.date,
        won: currentPlayer.status === 'solved',
        cluesUsed: currentPlayer.unlockedClues,
        timeSeconds: finalTimeSeconds,
      });

  function challengePayload(): ChallengePayload {
    return {
      riddleId: currentRiddle.id,
      cluesUsed: currentPlayer.unlockedClues,
      timeSeconds: finalTimeSeconds,
    };
  }

  async function copyToClipboard(text: string, type: Exclude<CopyFeedback, null>) {
    try {
      if (!navigator.clipboard?.writeText) throw new Error('Clipboard access is unavailable.');
      await navigator.clipboard.writeText(text);
      setCopyFeedback(type);
      window.setTimeout(() => setCopyFeedback((current) => current === type ? null : current), 2500);
    } catch {
      setFallbackText(text);
    }
  }

  function makeShareText() {
    const tiles = currentPlayer.status === 'solved'
      ? `${'🟨'.repeat(currentPlayer.unlockedClues)}${'⬛'.repeat(3 - currentPlayer.unlockedClues)}`
      : '⬛⬛⬛';
    const challengeUrl = createChallengeUrl(challengePayload());
    const result = `${currentPlayer.unlockedClues}/3 Clues`;

    return `Riddled #${riddleNumber} 🧠\n${tiles} ${result} | ⏱️ ${finalTimeSeconds}s | 🔥 Streak: ${resultStats.currentStreak}\nCan you beat my time? ${challengeUrl}`;
  }

  function shareResult() {
    void copyToClipboard(makeShareText(), 'share');
  }

  function challengeFriend() {
    void copyToClipboard(createChallengeUrl(challengePayload()), 'challenge');
  }

  function selectDevRiddle(id: string) {
    const nextRiddle = riddles.find((entry) => entry.id === id);
    if (!nextRiddle) return;

    const date = getLocalDateKey();
    const url = new URL(window.location.href);
    url.searchParams.set('dev', '1');
    url.searchParams.set('riddle', nextRiddle.id);
    window.history.replaceState(null, '', url.toString());
    setRiddle(nextRiddle);
    setPlayer(loadStoredPlayerState(nextRiddle, date));
    setAnswer('');
    setDidYouMean(null);
    setFeedback(`Previewing ${nextRiddle.id}.`);
  }

  function resetDevProgress() {
    window.localStorage.removeItem(stateKey(currentRiddle, currentPlayer.date));
    setPlayer(makeInitialState(currentRiddle, currentPlayer.date));
    setAnswer('');
    setDidYouMean(null);
    setFeedback('Timer and puzzle progress reset.');
  }

  function testDevChallenge() {
    const url = new URL(createChallengeUrl({ riddleId: currentRiddle.id, cluesUsed: 2, timeSeconds: 42 }));
    url.searchParams.set('dev', '1');
    url.searchParams.set('riddle', currentRiddle.id);
    window.location.assign(url.toString());
  }

  function revealNextClue() {
    if (!player || player.status !== 'playing' || player.unlockedClues >= 3) return;
    setFeedback(`Clue ${player.unlockedClues + 1} unlocked. Fewer clues mean more points.`);
    setPlayer({ ...player, unlockedClues: (player.unlockedClues + 1) as 2 | 3 });
  }

  function solveRiddle(canonicalAnswer: string) {
    if (!player) return;
    const score = (4 - player.unlockedClues) as 1 | 2 | 3;
    setPlayer({
      ...player,
      status: 'solved',
      score,
      endedAt: Date.now(),
    });
    setAnswer(canonicalAnswer);
    setDidYouMean(null);
    setFeedback('Correct. Your timer is locked.');
  }

  function submitAnswer(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!player || !riddle || player.status !== 'playing' || !answer.trim()) return;

    const cleanAnswer = answer.trim();
    const normalisedInput = normaliseGuess(cleanAnswer);

    if (didYouMean?.normalisedInput === normalisedInput) {
      solveRiddle(didYouMean.canonicalAnswer);
      return;
    }

    const evaluation = checkGuess(cleanAnswer, riddle);
    if (evaluation.kind === 'CORRECT') {
      solveRiddle(evaluation.canonicalAnswer);
      return;
    }

    if (evaluation.kind === 'DID_YOU_MEAN') {
      setDidYouMean({ normalisedInput, canonicalAnswer: evaluation.canonicalAnswer });
      setFeedback(null);
      return;
    }

    const guesses = [...player.guesses, cleanAnswer];
    setAnswer('');
    setDidYouMean(null);
    setShakeCount((count) => count + 1);
    window.requestAnimationFrame(() => answerInputRef.current?.focus());

    if (player.unlockedClues === 3) {
      setPlayer({ ...player, guesses, status: 'failed', score: 0, endedAt: Date.now() });
      setFeedback(`Not this time. The answer was ${riddle.answer}.`);
      return;
    }

    const nextClue = (player.unlockedClues + 1) as 2 | 3;
    setPlayer({ ...player, guesses, unlockedClues: nextClue });
    setFeedback(`Not quite. Clue ${nextClue} is now unlocked.`);
  }

  return (
    <main className="min-h-dvh bg-[#0B0D10] px-4 py-5 font-sans text-[#F3F4F6] sm:py-8">
      <div className="mx-auto w-full max-w-2xl">
        {devMode && (
          <DevPreviewBar
            riddleId={riddle.id}
            onSelect={selectDevRiddle}
            onReset={resetDevProgress}
            onChallenge={testDevChallenge}
          />
        )}
        <header className="mb-6 sm:mb-8">
          <div>
            <p className="font-mono text-[10px] font-bold uppercase tracking-[.24em] text-[#F59E0B]">Daily cultural riddle</p>
            <h1 className="mt-1 text-3xl font-black tracking-tight text-[#F3F4F6] sm:text-4xl">Riddled<span className="text-[#F59E0B]">.</span></h1>
          </div>
        </header>

        <AnimatePresence initial={false}>
          {challenge && !hasEnded && (
            <motion.aside
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              className="mb-5 rounded-xl border border-[#F59E0B]/35 bg-[#F59E0B]/[.09] px-4 py-3 text-sm text-amber-50"
            >
              Your friend solved today&apos;s riddle in <strong className="font-mono text-[#F59E0B]">{challenge.cluesUsed} clue{challenge.cluesUsed === 1 ? '' : 's'}</strong> and <strong className="font-mono text-[#F59E0B]">{challenge.timeSeconds}s</strong>. Can you beat them?
            </motion.aside>
          )}
        </AnimatePresence>

        <section className="mb-5 grid grid-cols-3 gap-2 sm:gap-3" aria-label="Today’s stats">
          <Stat label="Solve time" value={formatClock(timerSeconds)} accent />
          <Stat label="Clue" value={`${player.unlockedClues} / 3`} />
          <Stat label="Next in" value={nextRiddleCountdown} />
        </section>

        <section className="overflow-hidden rounded-2xl border border-white/10 bg-[#13161C] shadow-[0_20px_60px_rgba(0,0,0,.3)]">
          <div className="border-b border-white/10 px-5 py-4 sm:px-7">
            <p className="font-mono text-xs uppercase tracking-[.18em] text-zinc-500">Today&apos;s signal</p>
            <p className="mt-1 text-lg font-semibold text-[#F3F4F6] sm:text-xl">What am I?</p>
          </div>

          <div className="space-y-3 p-4 sm:p-6">
            {riddle.clues.map((clue, index) => {
              const clueNumber = index + 1;
              const unlocked = clueNumber <= player.unlockedClues;
              return (
                <motion.article
                  key={clueNumber}
                  layout
                  initial={false}
                  animate={{ opacity: unlocked ? 1 : 0.48 }}
                  className={`rounded-xl border p-4 sm:p-5 ${unlocked ? 'border-[#F59E0B]/35 bg-[#F59E0B]/[.06]' : 'border-white/5 bg-black/15'}`}
                >
                  <div className="flex items-center gap-3">
                    <span className={`grid h-7 w-7 shrink-0 place-items-center rounded-full font-mono text-xs font-bold ${unlocked ? 'bg-[#F59E0B] text-[#0B0D10]' : 'bg-zinc-800 text-zinc-500'}`}>{clueNumber}</span>
                    {unlocked ? (
                      <p className="text-base leading-7 text-zinc-200">{clue}</p>
                    ) : (
                      <p className="font-mono text-sm text-zinc-500">Locked until your next move</p>
                    )}
                  </div>
                </motion.article>
              );
            })}
          </div>

          <AnimatePresence mode="wait">
            {hasEnded ? (
              <motion.div key="result" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="border-t border-white/10 bg-black/15 p-5 sm:p-7">
                <p className="font-mono text-xs font-bold uppercase tracking-[.18em] text-[#F59E0B]">{player.status === 'solved' ? 'Riddle solved' : 'Answer revealed'}</p>
                <h2 className="mt-2 text-3xl font-black tracking-tight text-[#F3F4F6] sm:text-4xl">{riddle.answer}</h2>
                <p className="mt-4 text-base leading-7 text-zinc-300">{riddle.explanation}</p>

                <div className="mt-5 grid grid-cols-2 gap-2 sm:max-w-md">
                  <ResultBadge label="Clues used" value={`${player.unlockedClues} / 3 Clues`} amber />
                  <ResultBadge label="Time taken" value={formatClock(finalTimeSeconds)} />
                </div>

                {challenge && (
                  <HeadToHeadCard
                    challenge={challenge}
                    playerStatus={player.status}
                    cluesUsed={player.unlockedClues}
                    timeSeconds={finalTimeSeconds}
                  />
                )}

                <PlayerStatsCard stats={resultStats} />

                <div className="mt-5 grid gap-2 sm:grid-cols-2">
                  <button type="button" onClick={shareResult} className="min-h-11 rounded-xl bg-[#F59E0B] px-4 text-sm font-black text-[#0B0D10] transition hover:bg-amber-300">
                    {copyFeedback === 'share' ? 'Result copied' : 'Share result'}
                  </button>
                  {player.status === 'solved' && (
                    <button type="button" onClick={challengeFriend} className="min-h-11 rounded-xl border border-[#F59E0B]/45 px-4 text-sm font-bold text-amber-100 transition hover:bg-[#F59E0B]/10">
                      {copyFeedback === 'challenge' ? 'Challenge link copied' : 'Challenge a friend'}
                    </button>
                  )}
                </div>
                <p className="mt-5 font-mono text-xs text-zinc-500">A new riddle unlocks in {nextRiddleCountdown}.</p>
              </motion.div>
            ) : (
              <motion.div key="answer" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="border-t border-white/10 p-4 sm:p-6">
                <motion.div
                  animate={shakeCount ? { x: [0, -8, 7, -5, 3, 0] } : { x: 0 }}
                  transition={{ duration: 0.32 }}
                >
                  <form onSubmit={submitAnswer} className="flex flex-col gap-3 sm:flex-row">
                    <label className="sr-only" htmlFor="answer">Your answer</label>
                    <input
                      ref={answerInputRef}
                      id="answer"
                      value={answer}
                      onChange={(event) => {
                        setAnswer(event.target.value);
                        setDidYouMean(null);
                      }}
                      autoComplete="off"
                      autoCapitalize="words"
                      placeholder="Type your answer…"
                      className="min-h-11 w-full rounded-xl border border-white/15 bg-[#0B0D10] px-4 text-base text-[#F3F4F6] outline-none placeholder:text-zinc-600 focus:border-[#F59E0B] focus:ring-2 focus:ring-[#F59E0B]/25"
                    />
                    <button type="submit" disabled={!answer.trim()} className="min-h-11 shrink-0 rounded-xl bg-[#F59E0B] px-5 text-sm font-black text-[#0B0D10] transition hover:bg-amber-300 disabled:cursor-not-allowed disabled:opacity-40">Submit</button>
                  </form>
                </motion.div>
                <AnimatePresence initial={false}>
                  {didYouMean && (
                    <motion.div
                      initial={{ opacity: 0, y: -4 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -4 }}
                      className="mt-3 flex flex-wrap items-center gap-x-2 gap-y-1 rounded-lg border border-[#F59E0B]/30 bg-[#F59E0B]/10 px-3 py-2 text-sm text-amber-100"
                    >
                      <span>Did you mean:</span>
                      <button type="button" onClick={() => solveRiddle(didYouMean.canonicalAnswer)} className="min-h-11 -my-1 rounded-md px-1.5 font-semibold text-[#F59E0B] underline decoration-[#F59E0B]/50 underline-offset-4 hover:text-amber-200">
                        {didYouMean.canonicalAnswer}?
                      </button>
                      <span className="basis-full text-xs text-amber-100/65 sm:basis-auto">Press Enter to confirm.</span>
                    </motion.div>
                  )}
                </AnimatePresence>
                {player.guesses.length > 0 && (
                  <div className="mt-3 flex flex-wrap gap-2" aria-label="Previous incorrect guesses">
                    {player.guesses.map((guess, index) => (
                      <span key={`${guess}-${index}`} className="rounded-full border border-white/5 bg-black/20 px-2.5 py-1 font-mono text-xs text-zinc-500">{guess}</span>
                    ))}
                  </div>
                )}
                <div className="mt-3 flex flex-col items-start justify-between gap-3 sm:flex-row sm:items-center">
                  <p aria-live="polite" className="min-h-5 text-sm text-zinc-400">{feedback ?? 'Use fewer clues for a higher score.'}</p>
                  <button
                    type="button"
                    onClick={revealNextClue}
                    disabled={player.unlockedClues >= 3}
                    className="min-h-11 rounded-xl border border-white/15 px-4 text-sm font-semibold text-zinc-200 transition hover:border-[#F59E0B]/60 hover:text-amber-200 disabled:cursor-not-allowed disabled:opacity-35"
                  >
                    Reveal next clue
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </section>

        <AnimatePresence>
          {fallbackText && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 grid place-items-center bg-black/75 p-4 backdrop-blur-sm"
              role="dialog"
              aria-modal="true"
              aria-labelledby="share-fallback-title"
            >
              <motion.div initial={{ opacity: 0, y: 12, scale: 0.98 }} animate={{ opacity: 1, y: 0, scale: 1 }} className="w-full max-w-lg rounded-2xl border border-white/10 bg-[#13161C] p-5 shadow-2xl">
                <p className="font-mono text-[10px] font-bold uppercase tracking-[.18em] text-[#F59E0B]">Copy manually</p>
                <h2 id="share-fallback-title" className="mt-2 text-xl font-black text-[#F3F4F6]">Your browser blocked clipboard access.</h2>
                <p className="mt-2 text-sm leading-6 text-zinc-400">Select and copy this spoiler-free result, then send it to a friend.</p>
                <textarea
                  readOnly
                  value={fallbackText}
                  onFocus={(event) => event.currentTarget.select()}
                  onClick={(event) => event.currentTarget.select()}
                  className="mt-4 min-h-32 w-full rounded-xl border border-white/15 bg-[#0B0D10] p-3 font-mono text-sm leading-6 text-zinc-200 outline-none focus:border-[#F59E0B]"
                />
                <button type="button" onClick={() => setFallbackText(null)} className="mt-4 min-h-11 w-full rounded-xl border border-white/15 px-4 text-sm font-bold text-zinc-100 transition hover:border-[#F59E0B]/60">Done</button>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        <footer className="mt-5 flex items-center justify-between gap-4 px-1 font-mono text-[10px] uppercase tracking-[.15em] text-zinc-600">
          <span>Local daily puzzle</span>
          <span>3 clues · 1 answer</span>
        </footer>
      </div>
    </main>
  );
}
