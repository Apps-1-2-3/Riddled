import { riddles, type Riddle } from '@/data/riddles';

/** Formats a Date using the player’s own local calendar, never UTC. */
export function getLocalDateKey(date = new Date()): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

/** Returns today's scheduled riddle, cycling from the first one after the schedule ends. */
export function getDailyRiddle(date = new Date(), availableRiddles: Riddle[] = riddles): Riddle {
  if (availableRiddles.length === 0) {
    throw new Error('At least one riddle is required.');
  }

  const today = getLocalDateKey(date);
  const exactMatch = availableRiddles.find((riddle) => riddle.date === today);
  if (exactMatch) return exactMatch;

  const ordered = [...availableRiddles].sort((a, b) => a.date.localeCompare(b.date));
  const last = ordered[ordered.length - 1];
  if (today <= last.date) return last;

  // Subtract calendar dates at UTC midnight to avoid DST-length days.
  const daysAfterSchedule = (Date.parse(today) - Date.parse(last.date)) / 86_400_000;
  return ordered[(daysAfterSchedule - 1) % ordered.length];
}

/** Milliseconds remaining until the next midnight in the player’s local timezone. */
export function getMillisecondsUntilLocalMidnight(now = new Date()): number {
  const nextMidnight = new Date(now);
  nextMidnight.setHours(24, 0, 0, 0);
  return Math.max(0, nextMidnight.getTime() - now.getTime());
}

export function formatClock(totalSeconds: number): string {
  const seconds = Math.max(0, Math.floor(totalSeconds));
  const minutes = Math.floor(seconds / 60);
  return `${String(minutes).padStart(2, '0')}:${String(seconds % 60).padStart(2, '0')}`;
}

export function formatCountdown(milliseconds: number): string {
  const totalSeconds = Math.max(0, Math.floor(milliseconds / 1000));
  const hours = Math.floor(totalSeconds / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;
  return `${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
}
