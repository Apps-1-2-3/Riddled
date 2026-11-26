export type LocalPlayerStats = {
  gamesPlayed: number;
  wins: number;
  currentStreak: number;
  maxStreak: number;
  fastestSolveSeconds: number | null;
  clueDistribution: [number, number, number];
  lastCompletedDate: string | null;
};

export type CompletedGame = {
  date: string;
  won: boolean;
  cluesUsed: 1 | 2 | 3;
  timeSeconds: number;
};

export const PLAYER_STATS_KEY = 'riddled:v1:player-stats';

export const emptyPlayerStats = (): LocalPlayerStats => ({
  gamesPlayed: 0,
  wins: 0,
  currentStreak: 0,
  maxStreak: 0,
  fastestSolveSeconds: null,
  clueDistribution: [0, 0, 0],
  lastCompletedDate: null,
});

export function readPlayerStats(): LocalPlayerStats {
  try {
    const saved = window.localStorage.getItem(PLAYER_STATS_KEY);
    if (!saved) return emptyPlayerStats();
    const parsed = JSON.parse(saved) as Partial<LocalPlayerStats>;
    if (!Array.isArray(parsed.clueDistribution) || parsed.clueDistribution.length !== 3) return emptyPlayerStats();

    return {
      ...emptyPlayerStats(),
      ...parsed,
      clueDistribution: parsed.clueDistribution as [number, number, number],
    };
  } catch {
    return emptyPlayerStats();
  }
}

function calendarDayNumber(date: string): number {
  const [year, month, day] = date.split('-').map(Number);
  return Date.UTC(year, month - 1, day) / 86_400_000;
}

export function recordCompletedGame(current: LocalPlayerStats, game: CompletedGame): LocalPlayerStats {
  // Replaying or refreshing an already recorded local date cannot inflate stats.
  if (current.lastCompletedDate === game.date) return current;

  const isConsecutiveDay = current.lastCompletedDate !== null
    && calendarDayNumber(game.date) - calendarDayNumber(current.lastCompletedDate) === 1;
  const currentStreak = isConsecutiveDay ? current.currentStreak + 1 : 1;
  const distribution = [...current.clueDistribution] as [number, number, number];

  if (game.won) distribution[game.cluesUsed - 1] += 1;

  return {
    gamesPlayed: current.gamesPlayed + 1,
    wins: current.wins + (game.won ? 1 : 0),
    currentStreak,
    maxStreak: Math.max(current.maxStreak, currentStreak),
    fastestSolveSeconds: game.won
      ? current.fastestSolveSeconds === null
        ? game.timeSeconds
        : Math.min(current.fastestSolveSeconds, game.timeSeconds)
      : current.fastestSolveSeconds,
    clueDistribution: distribution,
    lastCompletedDate: game.date,
  };
}
