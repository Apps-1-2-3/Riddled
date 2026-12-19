'use client';

import { motion, useReducedMotion } from 'framer-motion';
import { useId } from 'react';

const slices = [
  { path: 'M60 60 L60 8 A52 52 0 0 1 105 86 Z', x: 11, y: -8, label: '1', textX: 88, textY: 45 },
  { path: 'M60 60 L105 86 A52 52 0 0 1 15 86 Z', x: 0, y: 12, label: '2', textX: 60, textY: 98 },
  { path: 'M60 60 L15 86 A52 52 0 0 1 60 8 Z', x: -11, y: -8, label: '3', textX: 32, textY: 45 },
];

export function ThemeBadge({ earned, reveal, sports = false, className }: {
  earned: readonly number[];
  reveal?: number;
  sports?: boolean;
  className?: string;
}) {
  const reduced = useReducedMotion();
  const full = earned.length === slices.length;
  const gradient = useId();
  const badgeName = sports ? 'Sports badge' : full ? 'Films Master Badge' : 'Films badge';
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
    {sports
      ? <path d="M51 53h18v4a9 9 0 0 1-18 0zM60 66v5m-5 0h10" fill="none" stroke="var(--r-muted)" strokeWidth="2" strokeLinecap="round" />
      : <path d="M49 57h22v12H49zm0 0-1-5 22-5 1 5zm7-2-2-5m10 3-2-5" fill="none" stroke={full ? '#2c1805' : 'var(--r-accent)'} strokeWidth="1.9" strokeLinejoin="round" />}
  </svg>;
}

export function CinemaBackdrop() {
  return <svg aria-hidden="true" viewBox="0 0 1260 280" className="pointer-events-none absolute inset-0 h-full w-full text-[var(--r-accent)] opacity-[.13]">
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
