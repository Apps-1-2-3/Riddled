'use client';

import { motion, useReducedMotion } from 'framer-motion';
import { useEffect, useRef, useState } from 'react';
import type { CampaignLevel, CampaignTheme, Terrain } from '@/data/campaigns';
import { formatClock } from '@/utils/getDailyRiddle';
import { levelMastered, levelUnlocked, maxClues, type CampaignProgress } from '@/utils/campaignProgress';
import { LevelMasteryRing, TerrainBackdrop } from './campaign-art';
import { CampaignFogOverlay } from './campaign-fog-overlay';

const heights = [156, 112, 79, 118, 168, 132, 77, 105, 149, 98];
const interval = 124;
const padding = 78;

export function TerrainTrack({ theme, terrain, progress, newlyCleared, onPlay }: {
  theme: CampaignTheme;
  terrain: Terrain;
  progress: CampaignProgress;
  newlyCleared: number | null;
  onPlay: (level: CampaignLevel) => void;
}) {
  const track = useRef<HTMLDivElement>(null);
  const [viewportWidth, setViewportWidth] = useState(0);
  const reduced = useReducedMotion();
  const current = terrain.levels.find((level) => !progress[level.number] && levelUnlocked(terrain, level, progress)) ?? terrain.levels[terrain.levels.length - 1];
  const currentIndex = terrain.levels.indexOf(current);
  const gaps = Math.max(0, terrain.levels.length - 1);
  const width = Math.max(viewportWidth, padding * 2 + interval * gaps);
  const spacing = gaps ? (width - padding * 2) / gaps : 0;
  const currentX = gaps ? padding + currentIndex * spacing : width / 2;

  useEffect(() => {
    const viewport = track.current;
    if (!viewport) return;
    const measure = () => setViewportWidth(viewport.clientWidth);
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(viewport);
    return () => observer.disconnect();
  }, []);
  useEffect(() => {
    const viewport = track.current;
    if (!viewport) return;
    viewport.scrollTo({ left: Math.max(0, currentX - viewport.clientWidth / 2), behavior: reduced ? 'instant' : 'smooth' });
  }, [terrain, currentX, reduced]);

  const points = terrain.levels.map((level, index) => ({
    level, x: gaps ? padding + index * spacing : width / 2, y: heights[index % heights.length],
  }));
  const retreatFrom = currentIndex > 0 && newlyCleared === points[currentIndex - 1].level.number
    ? points[currentIndex - 1].x
    : undefined;
  const hasLockedLevels = currentIndex >= 0 && currentIndex < points.length - 1;
  const segments = points.map((point, index) => {
    const previous = points[index - 1] ?? { x: 0, y: point.y + 14 };
    const middle = (previous.x + point.x) / 2;
    return `M${previous.x} ${previous.y} C${middle} ${previous.y}, ${middle} ${point.y}, ${point.x} ${point.y}`;
  });

  return <div ref={track} role="region" aria-label={`${terrain.title} level track`} tabIndex={0}
    className="overflow-x-auto overscroll-x-contain rounded-2xl border border-[color:var(--r-border)] bg-[var(--r-card)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-amber-500">
    <div className="relative h-[280px]" style={{ width }}>
      <TerrainBackdrop theme={theme} />
      <svg aria-hidden="true" viewBox={`0 0 ${width} 280`} className="pointer-events-none absolute inset-0 h-full w-full">
        {segments.map((d, index) => <path key={points[index].level.number} d={d} stroke="currentColor" strokeOpacity=".2" strokeWidth="3" strokeDasharray="5 8" fill="none" />)}
      </svg>
      <svg aria-hidden="true" viewBox={`0 0 ${width} 280`} className="pointer-events-none absolute inset-0 z-[15] h-full w-full">
        {segments.map((d, index) => {
          const point = points[index];
          const lit = Boolean(progress[point.level.number]) || point.level === current;
          const animate = lit && !reduced && newlyCleared !== null && [newlyCleared, newlyCleared + 1].includes(point.level.number);
          return lit && <motion.path key={point.level.number} d={d} stroke="#f59e0b" strokeWidth={progress[point.level.number] ? 5 : 3} strokeLinecap="round"
              fill="none" className="campaign-lit-path" initial={animate ? { pathLength: 0, opacity: 0 } : false}
              animate={{ pathLength: 1, opacity: 1 }} transition={{ duration: 0.7, delay: point.level.number === (newlyCleared ?? -2) + 1 ? 0.25 : 0 }} />;
        })}
      </svg>
      {points.map(({ level, x, y }) => {
        const stats = progress[level.number];
        const unlocked = levelUnlocked(terrain, level, progress);
        const mastered = levelMastered(level, stats);
        return <div key={level.number} className={`absolute w-[112px] -translate-x-1/2 text-center ${unlocked ? 'z-20' : ''}`} style={{ left: x, top: y - 24 }}>
          <button type="button" disabled={!unlocked} aria-current={!stats && unlocked ? 'step' : undefined}
            aria-label={`Level ${level.number}${stats ? ', completed, replay' : unlocked ? ', play' : ', locked'}${mastered ? ', Clue-1 Mastery' : ''}`}
            onClick={() => onPlay(level)}
            className={`relative mx-auto grid h-12 w-12 place-items-center rounded-full border-2 font-mono font-bold focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-amber-500 ${stats || unlocked ? 'campaign-level-lit border-amber-500 bg-amber-500 text-[#211201]' : 'border-[color:var(--r-border)] bg-[var(--r-surface)] text-[var(--r-muted)]'}`}>
            {level.number}
            {mastered && <LevelMasteryRing />}
          </button>
          <span className="relative mt-2 inline-block rounded-md bg-[var(--r-surface)] px-2 py-1 font-mono text-xs text-[var(--r-text)]">
            {stats ? <>{stats.clues_used}/{maxClues(level.riddles.length)} clues<br />{formatClock(stats.elapsed_seconds)}</> : unlocked ? 'Play' : 'Locked'}
          </span>
        </div>;
      })}
      {(hasLockedLevels || retreatFrom !== undefined) && (
        <CampaignFogOverlay trackRef={track} width={width}
          boundary={hasLockedLevels ? points[currentIndex].x : width} retreatFrom={retreatFrom} />
      )}
    </div>
  </div>;
}
