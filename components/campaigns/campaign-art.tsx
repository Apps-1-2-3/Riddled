'use client';

import { motion, useReducedMotion } from 'framer-motion';
import { useId } from 'react';
import type { Campaign, CampaignTheme } from '@/data/campaigns';

const slices = [
  { path: 'M60 60 L60 8 A52 52 0 0 1 105 86 Z', x: 11, y: -8, label: '1', textX: 88, textY: 45 },
  { path: 'M60 60 L105 86 A52 52 0 0 1 15 86 Z', x: 0, y: 12, label: '2', textX: 60, textY: 98 },
  { path: 'M60 60 L15 86 A52 52 0 0 1 60 8 Z', x: -11, y: -8, label: '3', textX: 32, textY: 45 },
];

export function ThemeBadge({ campaign, earned, reveal, className }: {
  campaign: Pick<Campaign, 'theme' | 'badgeTitle' | 'title'>;
  earned: readonly number[];
  reveal?: number;
  className?: string;
}) {
  const reduced = useReducedMotion();
  const full = earned.length === slices.length;
  const gradient = useId();
  const badgeName = full ? campaign.badgeTitle : `${campaign.title} badge`;
  if (campaign.theme !== 'cinema') {
    return <CrestBadge theme={campaign.theme} label={badgeName} earned={earned} reveal={reveal} className={className} />;
  }
  return <svg role="img" aria-label={`${badgeName}, ${earned.length} of 3 slices earned`} viewBox="-8 -8 136 136" className={className}>
    <defs>
      <linearGradient id={gradient} x1="0" y1="0" x2="1" y2="1">
        <stop stopColor="#fde68a" />
        <stop offset="1" stopColor="#d97706" />
      </linearGradient>
    </defs>
    <circle cx="60" cy="60" r="57" fill="var(--r-surface)" stroke="currentColor" strokeOpacity=".22" />
    {slices.map(({ path, x, y, label, textX, textY }, index) => {
      const won = earned.includes(index + 1);
      const animateSlice = Boolean(!reduced && reveal && (full || reveal === index + 1));
      return <motion.g key={label}
        initial={animateSlice ? { x, y, opacity: 0.35, scale: 0.96 } : false}
        animate={{ x: 0, y: 0, opacity: 1, scale: 1 }}
        transition={{ type: 'spring', stiffness: 170, damping: 15, delay: animateSlice ? 0.15 + index * 0.12 : 0 }}>
        <path d={path} fill={won ? `url(#${gradient})` : 'var(--r-card)'} stroke="var(--r-surface)" strokeWidth="2.8" />
        <text x={textX} y={textY} textAnchor="middle" fill={won ? '#2c1805' : 'var(--r-muted)'} fontFamily="monospace" fontSize="12" fontWeight="700">{label}</text>
      </motion.g>;
    })}
    <circle cx="60" cy="60" r="19" fill={full ? '#ffda80' : 'var(--r-bg)'} stroke={full ? '#b86508' : 'currentColor'} strokeOpacity={full ? 1 : 0.3} />
    <path d="M49 57h22v12H49zm0 0-1-5 22-5 1 5zm7-2-2-5m10 3-2-5" fill="none" stroke={full ? '#2c1805' : 'var(--r-accent)'} strokeWidth="1.9" strokeLinejoin="round" />
  </svg>;
}

const knight = 'M49 92h25v-5c-1-7-5-12-13-15l-3-5-7 3-6-5 7-8 3-7 7 5c12 2 18 10 19 21v19H49Z';
const crestPanels = [
  { path: 'M11 39 43 29v70L28 89Q13 78 11 62Z', x: -14, y: 3 },
  { path: 'M43 29 60 20 77 29v70l-17 11-17-11Z', x: 0, y: -17 },
  { path: 'M77 29 109 39v23q-2 16-17 27L77 99Z', x: 14, y: 3 },
];

const chessEmblems = [
  'M20 48h4v4h3v-4h4v4h3v-4h4v9l-4 4v10l4 4v4H20v-4l4-4V61l-4-4Zm2 33h5v5h-5Zm6 5h5v5h-5Zm6-5h5v5h-5Z',
  'M49 44 46 32l8 4 6-7 6 7 8-4-3 12Zm2 3h18v3H51Z',
  'M94 43h3v6h6v3h-6v6h-3v-6h-6v-3h6Zm1 17c9 6 11 11 5 16h-9c-6-5-4-10 4-16Zm1 2-4 8 2 1 4-8Zm-7 17h13l4 5v3H85v-3Z',
];

const footballEmblems = [
  'M23 47h9l-1 13 6 7v8H19c-4 0-5-6-1-8l5-3Zm-6 30h21v3H17Zm4 3h3v4h-3Zm11 0h3v4h-3Z',
  'M48 51h24v4h5v8c0 5-4 9-10 10l-4 4v8h7v5H50v-5h7v-8l-4-4c-6-1-10-5-10-10v-8h5Zm0 8h-2v4q0 4 5 6Zm24 0-3 10q5-2 5-6v-4Z',
  'm94 45 3 6 7 1-5 5 1 7-6-3-6 3 1-7-5-5 7-1Zm-6 19q-8 0-5 8 6 6 8 5-4-6-3-13Zm-1 14q-5 0-5 5 5 5 11 4-4-5-6-9Zm13-14q8 0 5 8-6 6-8 5 4-6 3-13Zm1 14q5 0 5 5-5 5-11 4 4-5 6-9Z',
];

function CrestBadge({ theme, label, earned, reveal, className }: {
  theme: Exclude<CampaignTheme, 'cinema'>;
  label: string;
  earned: readonly number[];
  reveal?: number;
  className?: string;
}) {
  const reduced = useReducedMotion();
  const metal = useId();
  const full = earned.length === crestPanels.length;
  const emblems = theme === 'chess' ? chessEmblems : footballEmblems;
  return <svg role="img" aria-label={`${label}, ${earned.length} of 3 slices earned`} viewBox="0 0 120 120" className={className}>
    <defs>
      <linearGradient id={metal} x1="0" y1="0" x2="1" y2="1">
        <stop stopColor={theme === 'chess' ? '#fff0cd' : '#ffec8f'} />
        <stop offset="1" stopColor="#c18123" />
      </linearGradient>
    </defs>
    <path d="M7 36 40 25 60 14 80 25l33 11v26q-2 18-18 31l-35 23-35-23Q9 80 7 62Z"
      fill="var(--r-surface)" stroke={full ? '#e0a54a' : 'currentColor'} strokeOpacity={full ? 0.85 : 0.25} />
    {crestPanels.map((panel, index) => {
      const won = earned.includes(index + 1);
      const arrive = !reduced && reveal !== undefined && (full || reveal === index + 1);
      const ink = won ? '#45270e' : 'var(--r-muted)';
      return <motion.g key={panel.path} initial={arrive ? { x: panel.x, y: panel.y, opacity: 0.3 } : false}
        animate={{ x: 0, y: 0, opacity: 1 }} transition={{ type: 'spring', stiffness: 180, damping: 17, delay: arrive ? index * 0.12 : 0 }}>
        <path d={panel.path} fill={won ? `url(#${metal})` : 'var(--r-card)'} stroke="var(--r-surface)" strokeWidth="2" />
        {theme === 'football' && index === 1 && <path d="M60 41 74 51l-5 27H51l-5-27Z" fill="none" stroke={ink} strokeWidth="1" opacity=".6" />}
        {theme === 'chess' && index === 1 && <path d={knight} fill={ink} transform="translate(8 10) scale(.86)" />}
        <path d={emblems[index]} fill={ink} fillRule="evenodd" opacity={won ? 1 : 0.67} />
      </motion.g>;
    })}
  </svg>;
}

const backdropClass = 'pointer-events-none absolute inset-0 h-full w-full text-[var(--r-accent)] opacity-[.13]';

export function TerrainBackdrop({ theme }: { theme: CampaignTheme }) {
  if (theme === 'chess') return <ChessBackdrop />;
  if (theme === 'football') return <FootballBackdrop />;
  return <CinemaBackdrop />;
}

function CinemaBackdrop() {
  return <svg aria-hidden="true" viewBox="0 0 1260 280" className={backdropClass}>
    <g fill="currentColor">
      <path d="M300 103 1190 5V270L300 144z" opacity=".46" />
      <path d="M145 98h146l19 16v29l-19 12H145zM220 148h16l36 91h-17l-28-70-28 70h-17z" />
      <circle cx="175" cy="76" r="46" /><circle cx="265" cy="50" r="31" />
      {Array.from({ length: 17 }, (_, i) => <path key={i} transform={`translate(${i * 77},0)`} d="M0 281v-19a11 11 0 0 1 11-11h3a15 15 0 1 1 30 0h3a11 11 0 0 1 11 11v19z" opacity=".85" />)}
    </g>
    <g fill="var(--r-surface)">
      <circle cx="175" cy="76" r="7" />
      {[0, 72, 144, 216, 288].map((angle) => <circle key={angle} cx="175" cy="52" r="10" transform={`rotate(${angle} 175 76)`} />)}
      {[0, 120, 240].map((angle) => <circle key={angle} cx="265" cy="34" r="7" transform={`rotate(${angle} 265 50)`} />)}
    </g>
    <path d="M1080 28h105v204h-105" fill="none" stroke="currentColor" strokeWidth="3" strokeDasharray="7 9" />
  </svg>;
}

function boardPoint(file: number, rank: number) {
  const depth = rank / 8;
  const perspective = (depth + depth ** 2) / 2;
  const left = 350 - 320 * perspective;
  const width = 215 + 690 * perspective;
  return `${left + (file / 8) * width},${128 + 149 * perspective}`;
}

function ChessBackdrop() {
  return <svg aria-hidden="true" viewBox="0 0 1000 280" preserveAspectRatio="none" className={backdropClass}>
    <polygon points={[boardPoint(0, 0), boardPoint(8, 0), boardPoint(8, 8), boardPoint(0, 8)].join(' ')}
      fill="currentColor" fillOpacity=".16" stroke="currentColor" strokeWidth="2" />
    {Array.from({ length: 64 }, (_, index) => {
      const file = index % 8;
      const rank = Math.floor(index / 8);
      return (file + rank) % 2 === 0 && <polygon key={index} fill="currentColor" fillOpacity=".78"
        points={[boardPoint(file, rank), boardPoint(file + 1, rank), boardPoint(file + 1, rank + 1), boardPoint(file, rank + 1)].join(' ')} />;
    })}
    <path d={knight} fill="currentColor" transform="translate(183 -121) scale(2.65)" />
    <g transform="translate(720 44)" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round">
      <rect y="12" width="166" height="78" rx="12" fill="currentColor" fillOpacity=".16" />
      <path d="M19 12V2h29v10m69 0V2h29v10M83 14v74" />
      <circle cx="43" cy="51" r="26" /><circle cx="123" cy="51" r="26" />
      <path d="M43 35v16l-11 7m91-24v17l12 5" />
    </g>
  </svg>;
}

function FootballBackdrop() {
  return <svg aria-hidden="true" viewBox="0 0 1000 280" preserveAspectRatio="none" className={backdropClass}>
    <g fill="currentColor">
      <path d="M126 46 445 210 32 201Z M875 35 545 215 964 195Z" opacity=".33" />
      <path d="M96 53 79 222H69L85 53Zm813 0 17 169h10L920 53Z" opacity=".76" />
      <path d="M45 22h112v34H45zm807 0h112v34H852z" />
    </g>
    <g fill="var(--r-surface)">
      {[0, 1, 2, 3, 4, 5].flatMap((index) => [0, 1].flatMap((row) => [53, 860].map((x) =>
        <rect key={`${x}-${index}-${row}`} x={x + index * 17} y={29 + row * 13} width="10" height="7" rx="2" />)))}
    </g>
    <g fill="none" stroke="currentColor" strokeWidth="3">
      <path d="M226 126h548l132 137H94Zm274 0v137M188 165h100l-51 60h-77m652-60H712l51 60h77" />
      <ellipse cx="500" cy="193" rx="89" ry="32" />
      <path d="M265 182c64 1 60 29-11 33m481-33c-64 1-60 29 11 33" />
    </g>
    <ellipse cx="500" cy="193" rx="5" ry="3" fill="currentColor" />
  </svg>;
}
