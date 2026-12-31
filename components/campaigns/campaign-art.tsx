'use client';

import { motion, useReducedMotion } from 'framer-motion';
import { useId } from 'react';
import type { Campaign, CampaignTheme } from '@/data/campaigns';
import { FilmEmblem } from './film-emblems';

export function ThemeBadge({ campaign, earned, mastered, reveal, className }: {
  campaign: Pick<Campaign, 'slug' | 'theme' | 'badgeTitle' | 'title'>;
  earned: readonly number[];
  mastered: readonly number[];
  reveal?: number;
  className?: string;
}) {
  if (campaign.theme === 'cinema') {
    return <FilmBadge slug={campaign.slug} title={campaign.badgeTitle} earned={earned.includes(1)}
      mastered={mastered.includes(1)} reveal={reveal !== undefined} className={className} />;
  }
  const label = earned.length === 3 ? campaign.badgeTitle : campaign.title + ' badge';
  return <CrestBadge theme={campaign.theme} label={label + ', ' + earned.length + ' of 3 slices earned'
    + (mastered.length ? ', ' + mastered.length + ' with Violet Mastery' : '')}
    earned={earned} mastered={mastered} reveal={reveal} className={className} />;
}

export function FilmBadge({ slug, title, earned, mastered, reveal, className }: {
  slug: string; title: string; earned: boolean; mastered: boolean; reveal?: boolean; className?: string;
}) {
  const reduced = useReducedMotion();
  const id = useId();
  const rim = 'M60 5a55 55 0 1 1 0 110 55 55 0 1 1 0-110Z';
  const collection = slug === 'films';
  const surface = earned ? `url(#${id}-${collection ? 'gold' : 'midnight'})` : 'var(--r-surface)';
  return <motion.svg role="img" aria-label={title + (mastered ? ', Violet Mastery' : earned ? ', earned' : ', locked')}
    viewBox="-8 -8 136 136" className={className}
    initial={reveal && !reduced ? { scale: .8, opacity: .5 } : false}
    animate={{ scale: 1, opacity: 1 }} transition={{ type: 'spring', stiffness: 185, damping: 15 }}>
    <defs>
      <linearGradient id={`${id}-gold`} x2="1" y2="1">
        <stop stopColor="#fef3c7" /><stop offset=".44" stopColor="#fbbf24" /><stop offset="1" stopColor="#d97706" />
      </linearGradient>
      <linearGradient id={`${id}-silver`} x2="0" y2="1">
        <stop stopColor="#f8fafc" /><stop offset=".45" stopColor="#e2e8f0" /><stop offset="1" stopColor="#64748b" />
      </linearGradient>
      <radialGradient id={`${id}-midnight`}>
        <stop stopColor="#242738" /><stop offset="1" stopColor="#0b101b" />
      </radialGradient>
    </defs>
    <path d={rim} fill={surface} stroke={earned ? '#f59e0b' : '#71717a'} strokeWidth="1.6" strokeOpacity={earned ? '.86' : '.52'} />
    <circle cx="60" cy="60" r="45" fill="none" stroke={earned ? '#b87536' : '#71717a'} strokeOpacity=".38" strokeDasharray="2 3" />
    <FilmEmblem slug={slug} earned={earned} metalId={id} />
    {mastered && <VioletFinish path={rim} ring />}
  </motion.svg>;
}
function VioletFinish({ path, ring = false }: { path: string; ring?: boolean }) {
  const id = useId();
  return <g aria-hidden="true">
    <defs>
      <linearGradient id={`${id}-violet`} x1="0" y1="0" x2="1" y2="1">
        <stop stopColor="#7c3aed" />
        <stop offset=".5" stopColor="#a855f7" />
        <stop offset="1" stopColor="#e879f9" />
      </linearGradient>
      <linearGradient id={`${id}-shine`} x2="1" y2="0">
        <stop stopColor="#fff" stopOpacity="0" />
        <stop offset=".5" stopColor="#fff" stopOpacity=".9" />
        <stop offset="1" stopColor="#fff" stopOpacity="0" />
      </linearGradient>
      <mask id={`${id}-shape`} maskUnits="userSpaceOnUse" x="-14" y="-14" width="148" height="148">
        <path d={path} fill={ring ? 'none' : '#fff'} stroke="#fff" strokeWidth={ring ? 3.6 : 1.4} />
      </mask>
    </defs>
    <path className="violet-badge-trim" d={path} fill="none" stroke={`url(#${id}-violet)`}
      strokeWidth={ring ? 3.6 : 2.1} strokeLinejoin="round" />
    <g mask={`url(#${id}-shape)`}>
      <path className="violet-badge-sweep" d="M12-14h28l-74 148h-28Z" fill={`url(#${id}-shine)`} />
    </g>
  </g>;
}

export function LevelMasteryRing() {
  return <svg aria-hidden="true" viewBox="0 0 120 120"
    className="campaign-level-mastery pointer-events-none absolute left-1/2 top-1/2 h-14 w-14 -translate-x-1/2 -translate-y-1/2 overflow-visible">
    <VioletFinish path="M60 3a57 57 0 1 1 0 114 57 57 0 1 1 0-114Z" ring />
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

const heistEmblems = [
  'M28 46a8 8 0 1 0 3 15v9h6v4h-6v4h4v4h-8V61a8 8 0 0 0 1-15Zm0 4a4 4 0 1 1 0 8 4 4 0 1 1 0-8Z',
  'M60 32 68 42v21h-4V48h-8v15h-4V42Zm0 19a4 4 0 1 1 0 8 4 4 0 1 1 0-8Zm0 14a10 10 0 1 0 6 18l8 9 3-3-8-9a10 10 0 0 0-9-15Zm0 4a6 6 0 1 1 0 12 6 6 0 0 1 0-12Z',
  'M84 50h8l3 5h12v29H84Zm3 11v2h16v-2Zm8 5a5 5 0 1 0 0 10 5 5 0 1 0 0-10Zm-2 12 1 5 2-3 3 2-1-4Z',
];
const paradoxEmblems = [
  'M28 47 40 74l-4 6H17l4-7h12l-7-15Zm-2 8-9 18-4 1 12-24Zm2 9 4 8h-9Z',
  'M49 43h22v4h-3l-2 10-5 6 5 6 2 10h3v4H49v-4h3l2-10 5-6-5-6-2-10h-3Zm6 4 3 10 2 3 2-3 3-10Zm5 20-4 8-1 4h10l-1-4Z',
  'M105 55a14 14 0 1 0 1 20l-4-2a10 10 0 1 1-1-15l-4 1 8 5 3-9Zm0 3 1 1-2 1Z',
];
const literatureEmblems = [
  'M16 55q7-4 12 2 5-6 11-2v23q-6-3-11 1-6-4-12-1Zm2 3v17q5-2 9 1V59q-4-3-9-1Zm11 1v17q4-3 8-1V58q-4-2-8 1ZM20 62l5 1v2l-5-1zm11 1 4-1v2l-4 1z',
  'M50 71h20l3 7v8H47v-8Zm2 4-2 4v4h20v-4l-2-4Zm3-8h10v2H55Zm3-3q-1-14 14-23-1 12-8 18l-3 1-5 8-2-1 6-11 6-5-5 2Z',
  'M94 51l5 3 5 1 1 6 3 5-3 5-1 6-6 1-4 3-4-3-6-1-1-6-3-5 3-5 1-6 5-1Zm0 5a10 10 0 1 0 0 20 10 10 0 1 0 0-20Zm0 3 2 5 5 1-4 3 1 5-4-3-4 3 1-5-4-3 5-1Z',
];
const musicEmblems = [
  'M30 47q8 8-1 17l2 15q1 7-5 8-4 1-6-3l2-1q2 2 4 1t2-5l-3-17q-2-10 5-15Zm-2 6q-3 4-1 8 4-5 1-8Zm-5 11-1 3q-6 5-2 9 4 3 9 1 4-2 2-6-2-3-5-1l-1-2q6-4 9 1 3 7-4 10-7 3-12-1-7-6 5-14Zm11-8 5-2v11l-2 2q-4 1-4-2 0-2 4-3v-6l-3 1Z',
  'M60 45a13 13 0 1 0 0 26 13 13 0 1 0 0-26Zm0 3a10 10 0 1 1 0 20 10 10 0 1 1 0-20Zm0 5a5 5 0 1 0 0 10 5 5 0 1 0 0-10Zm0 3a2 2 0 1 1 0 4 2 2 0 1 1 0-4ZM48 78h4l3-4 4 8 4-9 4 5h5v2h-6l-3-3-4 10-4-9-2 2h-5Z',
  'M84 56q1-5 6-6v3q-3 0-3 4l3 5h8l3-5q0-4-3-4v-3q5 1 6 6l-3 8q0 9-5 13v3h5v3H87v-3h6v-3q-5-4-6-13Zm6 8 2 7 1-7Zm5 0v10l2-3 1-7Zm-6-7h10v2H89Zm-6 27 20-36 2 1-20 36z',
];
const crestEmblems = {
  chess: chessEmblems,
  football: footballEmblems,
  heist: heistEmblems,
  paradox: paradoxEmblems,
  literature: literatureEmblems,
  music: musicEmblems,
};
const crestRim = 'M7 36 40 25 60 14 80 25l33 11v26q-2 18-18 31l-35 23-35-23Q9 80 7 62Z';

function CrestBadge({ theme, label, earned, mastered, reveal, className }: {
  theme: Exclude<CampaignTheme, 'cinema'>;
  label: string;
  earned: readonly number[];
  mastered: readonly number[];
  reveal?: number;
  className?: string;
}) {
  const reduced = useReducedMotion();
  const metal = useId();
  const full = earned.length === crestPanels.length;
  const emblems = crestEmblems[theme];
  return <svg role="img" aria-label={label} viewBox="-3 -1 126 123" className={className}>
    <defs>
      <linearGradient id={metal} x1="0" y1="0" x2="1" y2="1">
        <stop stopColor={theme === 'chess' ? '#fff0cd' : '#ffec8f'} />
        <stop offset="1" stopColor="#c18123" />
      </linearGradient>
    </defs>
    <path d={crestRim}
      fill="var(--r-surface)" stroke={full ? '#e0a54a' : 'currentColor'} strokeOpacity={full ? 0.85 : 0.25} />
    {crestPanels.map((panel, index) => {
      const won = earned.includes(index + 1);
      const arrive = !reduced && reveal !== undefined && (full || reveal === index + 1);
      const ink = won ? '#45270e' : 'var(--r-muted)';
      return <motion.g key={panel.path} initial={arrive ? { x: panel.x, y: panel.y, opacity: 0.3 } : false}
        animate={{ x: 0, y: 0, opacity: 1 }} transition={{ type: 'spring', stiffness: 180, damping: 17, delay: arrive ? index * 0.12 : 0 }}>
        <path d={panel.path} fill={won ? `url(#${metal})` : 'var(--r-card)'} stroke="var(--r-surface)" strokeWidth="2" />
        {mastered.includes(index + 1) && <VioletFinish path={panel.path} />}
        {theme === 'football' && index === 1 && <path d="M60 41 74 51l-5 27H51l-5-27Z" fill="none" stroke={ink} strokeWidth="1" opacity=".6" />}
        {theme === 'chess' && index === 1 && <path d={knight} fill={ink} transform="translate(8 10) scale(.86)" />}
        <path d={emblems[index]} fill={ink} fillRule="evenodd" opacity={won ? 1 : 0.67} />
      </motion.g>;
    })}
    {mastered.length === crestPanels.length && <VioletFinish path={crestRim} ring />}
  </svg>;
}

const backdropClass = 'pointer-events-none absolute inset-0 h-full w-full text-[var(--r-accent)] opacity-[.13]';

export function TerrainBackdrop({ theme }: { theme: CampaignTheme }) {
  if (theme === 'chess') return <ChessBackdrop />;
  if (theme === 'football') return <FootballBackdrop />;
  if (theme === 'heist') return <HeistBackdrop />;
  if (theme === 'paradox') return <ParadoxBackdrop />;
  if (theme === 'literature') return <LiteratureBackdrop />;
  if (theme === 'music') return <MusicBackdrop />;
  return <CinemaBackdrop />;
}

function LiteratureBackdrop() {
  return <svg aria-hidden="true" viewBox="0 0 1000 280" preserveAspectRatio="none" className={backdropClass}>
    <g fill="none" stroke="currentColor" strokeWidth="4">
      {[22, 209, 396, 583, 770].map((x) => <g key={x} transform={`translate(${x} 0)`}>
        <path d="M0 251V95a85 85 0 0 1 170 0v156M15 251V95a70 70 0 0 1 140 0v156" opacity=".6" />
        <path d="M22 112h126m-126 51h126m-126 50h126" opacity=".45" />
        <path d="M33 109V79h13v30m11 0V68h14v41m29 0V78h12v31m-77 51v-34h14v34m12 0v-39h12v39m43 0v-31h13v31" opacity=".37" />
      </g>)}
      <path d="M175 96q155-48 295 38 140-86 295-38v123q-146-54-295 28-149-82-295-28z" fill="var(--r-surface)" strokeWidth="6" />
      <path d="M470 134v113M162 110v122q151-53 308 27 157-80 308-27V110" />
      {[0, 21, 42, 63].map((y) => <path key={y} transform={`translate(0 ${y})`} d="M205 110q116-22 235 36m58 0q97-50 229-36" strokeWidth="3" opacity=".68" />)}
      <path d="m818 180 11-21h45l12 21v40h-68zM829 160h45m-27 5q4-45 64-91-6 41-48 66l-11 5-10 19m17-29 31-32" strokeWidth="5" fill="var(--r-surface)" />
      <path d="M815 227h77" strokeWidth="5" />
    </g>
  </svg>;
}

function MusicBackdrop() {
  return <svg aria-hidden="true" viewBox="0 0 1000 280" preserveAspectRatio="none" className={backdropClass}>
    <g fill="none" stroke="currentColor" strokeLinecap="round">
      {[0, 20, 40, 60, 80].map((y) => <path key={y} transform={`translate(0 ${y})`}
        d="M0 94c162-77 268-65 431 7s347 84 569-6" strokeWidth="3" />)}
      <path d="M168 230q45 22 47-16L190 74q-4-36 27-59 12 29-6 55l-30 49q-37 46-1 67 36 15 52-12 10-19-10-33-17-12-31 4-8 11 2 22"
        strokeWidth="8" />
      <g fill="currentColor">
        <ellipse cx="335" cy="119" rx="16" ry="11" transform="rotate(-15 335 119)" />
        <ellipse cx="412" cy="154" rx="16" ry="11" transform="rotate(-15 412 154)" />
        <path d="M346 119V59l77 29v66M346 59l77 29" strokeWidth="6" fill="none" />
      </g>
      <g transform="translate(788 139)">
        {[104, 90, 78, 65, 50, 39].map((radius) => <circle key={radius} r={radius} strokeWidth={radius === 104 ? 5 : 2} />)}
        <circle r="27" fill="currentColor" fillOpacity=".6" /><circle r="5" fill="var(--r-surface)" />
      </g>
      <path d="M269 230h103l16-13 16 26 23-47 22 67 21-79 18 62 15-37 15 21h128" strokeWidth="4" />
    </g>
  </svg>;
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

function HeistBackdrop() {
  return <svg aria-hidden="true" viewBox="0 0 1000 280" preserveAspectRatio="none" className={backdropClass}>
    <g fill="currentColor">
      <path d="M0 197h52v-26h38v39h31v-83h48v31h33v42h38v-65h58v107h39v-49h72v69h78v-82h68v18h81v-56h49v67h54v-48h44v70h54v-109h60v72h42v69H0Z" opacity=".6" />
      <path d="M195 244V95h12V77h12V60l25-39 25 39v17h12v18h12v149Z" />
      <path d="M236 21l8-18 8 18Z" />
      <path d="M49 85 2 248h169L72 85ZM721 72 621 244h191L744 72Z" opacity=".43" />
      <path d="M44 88h33l-7-13H52Zm672-13h33l-7-13h-19Z" />
    </g>
    <g fill="var(--r-surface)">
      <circle cx="244" cy="112" r="22" />
      <path d="M228 157h10v30h-10zm22 0h10v30h-10zm-22 42h10v22h-10zm22 0h10v22h-10z" />
    </g>
    <g fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round">
      <path d="M244 98v14l-9 6M62 86v166m669-179v178M0 254h1000" />
      {Array.from({ length: 36 }, (_, index) => {
        const x = 6 + index * 29;
        const y = (index * 47) % 190;
        return <path key={index} d={`M${x} ${y}l-18 28`} opacity={index % 3 === 0 ? '.55' : '.27'} />;
      })}
    </g>
  </svg>;
}

function ParadoxBackdrop() {
  return <svg aria-hidden="true" viewBox="0 0 1000 280" preserveAspectRatio="none" className={backdropClass}>
    <g fill="none" stroke="currentColor">
      {[45, 74, 107, 144].map((radius) => <ellipse key={radius} cx="750" cy="178" rx={radius * 1.45} ry={radius * .5} opacity=".75" strokeWidth="2" />)}
      <path d="M564 178h387m-202-55v110" opacity=".48" />
      <path d="M62 228h39v-17h32v-17h32v-17h32v-17h32v-17h32v-17h32L169 54v17h-30v17h-30v17H79v17H49v17H19l124 72
        m150-85-10 35-30 17v-17l-32 18v17l-32 18v-17l-32 18v17l-14-21m150-85-32 18v-18m-92-72 29-17 124 72-29 17M19 139v22l43 25" strokeWidth="3" strokeLinejoin="round" />
    </g>
    <g transform="translate(390 30) rotate(-13 61 92)" stroke="currentColor" strokeWidth="3">
      <path d="M19 29h84v11H19zm0 122h84v11H19z" fill="currentColor" />
      <path d="M28 40c0 22 8 34 30 53-22 15-30 28-30 58m65-111c0 22-8 34-30 53 22 15 30 28 30 58" fill="none" />
      <path d="M38 63h45L61 87Zm1 80 22-21 21 21Z" fill="currentColor" fillOpacity=".71" stroke="none" />
      <path d="M61 97v17" strokeDasharray="2 6" />
    </g>
  </svg>;
}
