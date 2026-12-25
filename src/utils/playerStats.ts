import type { DailyResult } from './userProgress';

export type PlayerStats = {
  gamesPlayed: number;
  totalSolved: number;
  currentStreak: number;
  maxStreak: number;
  fastestSolveSeconds: number | null;
  clueDistribution: [number, number, number];
};

export function derivePlayerStats(records: readonly DailyResult[], today: number): PlayerStats {
  const solved = records.filter((row) => row.solved).sort((a, b) => a.riddle_id - b.riddle_id);
  const clueDistribution: PlayerStats['clueDistribution'] = [0, 0, 0];
  let maxStreak = 0;
  let run = 0;
  let previous: number | null = null;
  let fastestSolveSeconds: number | null = null;

  for (const row of solved) {
    clueDistribution[row.clues_used - 1] += 1;
    fastestSolveSeconds = Math.min(fastestSolveSeconds ?? Infinity, row.elapsed_seconds);
    if (row.riddle_id > today) continue;
    run = previous === row.riddle_id - 1 ? run + 1 : 1;
    maxStreak = Math.max(maxStreak, run);
    previous = row.riddle_id;
  }

  return {
    gamesPlayed: records.length,
    totalSolved: solved.length,
    currentStreak: previous === today || previous === today - 1 ? run : 0,
    maxStreak,
    fastestSolveSeconds,
    clueDistribution,
  };
}
