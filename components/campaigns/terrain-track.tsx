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
const verticalTrackThreshold = 700;
const verticalInterval = 112;
const verticalStart = 62;

export function TerrainTrack({ theme, terrain, stage, progress, newlyCleared, onPlay }: {
  theme: CampaignTheme;
  terrain: Terrain;
  stage: number;
  progress: CampaignProgress;
  newlyCleared: number | null;
  onPlay: (level: CampaignLevel) => void;
}) {
  const track = useRef<HTMLDivElement>(null);
  const currentNode = useRef<HTMLButtonElement>(null);
  const [viewportWidth, setViewportWidth] = useState(0);
  const reduced = useReducedMotion();
  const vertical = viewportWidth > 0 && viewportWidth < verticalTrackThreshold;
  const current = terrain.levels.find((level) => !progress[level.number] && levelUnlocked(terrain, level, progress)) ?? terrain.levels[terrain.levels.length - 1];
  const currentIndex = terrain.levels.indexOf(current);
  const gaps = Math.max(0, terrain.levels.length - 1);
  const width = vertical ? viewportWidth : Math.max(viewportWidth, padding * 2 + interval * gaps);
  const height = vertical ? verticalStart * 2 + verticalInterval * gaps : 280;
  const spacing = gaps ? (width - padding * 2) / gaps : 0;
  const winding = Math.min(104, Math.max(0, width / 2 - 58));
  const points = terrain.levels.map((level, index) => {
    const bend = heights[index % heights.length];
    return vertical
      ? { level, x: width / 2 + (bend - 123) / 48 * winding, y: verticalStart + index * verticalInterval }
      : { level, x: gaps ? padding + index * spacing : width / 2, y: bend };
  });
  const position = vertical ? points[currentIndex]?.y : points[currentIndex]?.x;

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
    if (!viewport || !viewportWidth || position === undefined) return;
    const behavior = reduced ? 'instant' : 'smooth';
    if (vertical) {
      const node = currentNode.current;
      const rect = node?.getBoundingClientRect();
      if (rect && (rect.top < 24 || rect.bottom > window.innerHeight - 24)) {
        node?.scrollIntoView({ block: 'center', inline: 'nearest', behavior });
      }
    } else {
      viewport.scrollTo({ left: Math.max(0, position - viewport.clientWidth / 2), behavior });
    }
  }, [terrain, position, reduced, vertical, viewportWidth]);

  const axisLength = vertical ? height : width;
  const retreatFrom = currentIndex > 0 && newlyCleared === points[currentIndex - 1].level.number
    ? vertical ? points[currentIndex - 1].y : points[currentIndex - 1].x
    : undefined;
  const hasLockedLevels = currentIndex >= 0 && currentIndex < points.length - 1;
  const segments = points.map((point, index) => {
    const previous = points[index - 1] ?? (vertical ? { x: point.x - 14, y: 0 } : { x: 0, y: point.y + 14 });
    if (vertical) {
      const middle = (previous.y + point.y) / 2;
      return `M${previous.x} ${previous.y} C${previous.x} ${middle}, ${point.x} ${middle}, ${point.x} ${point.y}`;
    }
    const middle = (previous.x + point.x) / 2;
    return `M${previous.x} ${previous.y} C${middle} ${previous.y}, ${middle} ${point.y}, ${point.x} ${point.y}`;
  });

  return <div ref={track} role="region" aria-label={`Level ${stage} puzzle track`} tabIndex={vertical ? undefined : 0}
    data-orientation={vertical ? 'vertical' : 'horizontal'}
    className={`w-full min-w-0 rounded-2xl border border-[color:var(--r-border)] bg-[var(--r-card)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-amber-500 ${vertical ? 'overflow-clip' : 'overflow-x-auto overscroll-x-contain'}`}>
    {viewportWidth > 0 ? <div className="relative" style={{ width, height }}>
      {vertical ? Array.from({ length: Math.ceil(points.length / 3) }, (_, index) => (
        <div key={index} aria-hidden="true" className="pointer-events-none absolute inset-x-0 h-[260px]"
          style={{ top: index * verticalInterval * 3 + 10 }}>
          <TerrainBackdrop theme={theme} />
        </div>
      )) : <TerrainBackdrop theme={theme} />}
      <svg aria-hidden="true" viewBox={`0 0 ${width} ${height}`} className="pointer-events-none absolute inset-0 h-full w-full">
        {segments.map((d, index) => <path key={points[index].level.number} d={d} stroke="currentColor" strokeOpacity=".2" strokeWidth="3" strokeDasharray="5 8" fill="none" />)}
      </svg>
      <svg aria-hidden="true" viewBox={`0 0 ${width} ${height}`} className="pointer-events-none absolute inset-0 z-[15] h-full w-full">
        {segments.map((d, index) => {
          const point = points[index];
          const lit = Boolean(progress[point.level.number]) || point.level === current;
          const animate = lit && !reduced && newlyCleared !== null && [newlyCleared, newlyCleared + 1].includes(point.level.number);
          return lit && <motion.path key={point.level.number} d={d} stroke="#f59e0b" strokeWidth={progress[point.level.number] ? 5 : 3} strokeLinecap="round"
              fill="none" className="campaign-lit-path" initial={animate ? { pathLength: 0, opacity: 0 } : false}
              animate={{ pathLength: 1, opacity: 1 }} transition={{ duration: 0.7, delay: point.level.number === (newlyCleared ?? -2) + 1 ? 0.25 : 0 }} />;
        })}
      </svg>
      {points.map(({ level, x, y }, index) => {
        const stats = progress[level.number];
        const unlocked = levelUnlocked(terrain, level, progress);
        const mastered = levelMastered(level, stats);
        const labelPosition = vertical
          ? `top-1/2 -translate-y-1/2 ${x > width / 2 ? 'right-full mr-3' : 'left-full ml-3'}`
          : 'left-1/2 top-full mt-2 -translate-x-1/2';
        return <button key={level.number} ref={level === current ? currentNode : undefined} type="button"
          disabled={!unlocked} aria-current={!stats && unlocked ? 'step' : undefined}
          aria-label={`Puzzle ${index + 1}${stats ? ', completed, replay' : unlocked ? ', play' : ', locked'}${mastered ? ', Clue-1 Mastery' : ''}`}
          onClick={() => onPlay(level)} style={{ left: x, top: y }}
          className={`absolute h-12 w-12 -translate-x-1/2 -translate-y-1/2 rounded-full focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-amber-500 ${unlocked ? 'z-20' : ''}`}>
          <span className={`relative grid h-full w-full place-items-center rounded-full border-2 font-mono font-bold ${stats || unlocked ? 'campaign-level-lit border-amber-500 bg-amber-500 text-[#211201]' : 'border-[color:var(--r-border)] bg-[var(--r-surface)] text-[var(--r-muted)]'}`}>
            {index + 1}
            {mastered && <LevelMasteryRing />}
          </span>
          <span className={`absolute whitespace-nowrap rounded-md bg-[var(--r-surface)] px-2 py-1 font-mono text-xs text-[var(--r-text)] ${labelPosition}`}>
            {stats ? <>{stats.clues_used}/{maxClues(level.riddles.length)} clues<br />{formatClock(stats.elapsed_seconds)}</> : unlocked ? 'Play' : 'Locked'}
          </span>
        </button>;
      })}
      {(hasLockedLevels || retreatFrom !== undefined) && (
        <CampaignFogOverlay key={vertical ? 'vertical' : 'horizontal'} trackRef={track} length={axisLength}
          verticalWidth={vertical ? width : undefined}
          boundary={hasLockedLevels ? position ?? axisLength : axisLength} retreatFrom={retreatFrom} />
      )}
    </div> : <div aria-hidden="true" className="h-[280px]" />}
  </div>;
}
