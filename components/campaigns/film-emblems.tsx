type FilmEmblemProps = {
  slug: string;
  earned: boolean;
  metalId: string;
};

const ringEngravings = [
  { x: 31, y: 62, angle: 25, strokes: 'M0 7V0q8 3 2 5m3-2 2-2' },
  { x: 42, y: 67, angle: 14, strokes: 'M0 6q5-9 8-3Q8 9 4 5m4-3 2-2' },
  { x: 55, y: 70, angle: 0, strokes: 'M0 7V0q5 0 5 4m-5 2 9-4m1 3 2 2' },
  { x: 70, y: 69, angle: -10, strokes: 'M0 5q3-7 7-3l-2 5m0-3 5-3' },
  { x: 83, y: 65, angle: -23, strokes: 'M0 7V0l5 5 3-4' },
];

export function FilmEmblem({ slug, earned, metalId }: FilmEmblemProps) {
  const ink = (color: string) => earned ? color : '#71717a';
  const fill = (color: string) => earned ? color : 'none';
  const glow = (color: string) => earned ? { filter: `drop-shadow(0 0 4px ${color})` } : undefined;

  switch (slug) {
    case 'star-wars':
      return <g strokeLinecap="round" strokeLinejoin="round">
        <g stroke={ink('#7dd3fc')} strokeWidth="1.5" fill={fill('#152c4a')}>
          <path d="M29 45q-9-2-8-11 0-8 7-9 9-1 10 8l5 5-5 2-2 6z" />
          <path d="M31 44q9 0 12 9l12 3-1 6-17-2 3 11 14 13 4 14h-9l-6-11-15-9-5 10-9 9H7l10-14 3-15 3-18z" />
        </g>
        <g stroke={ink('#fca5a5')} strokeWidth="1.5" fill={fill('#411e2c')}>
          <path d="M82 45q-2-15 7-19 11-4 16 17l-8 2-7-3-7 3zM91 34l-5 5 9 2" />
          <path d="M92 43q10 3 10 12l4 18 6 22-15 1-9-19-8 8-5 12h-9l3-14 13-14-2-10-13 5-3-6 14-8z" />
        </g>
        <path d="m46 67 10-12m17 13-10-12" fill="none" stroke={ink('#e2e8f0')} strokeWidth="4.4" />
        <path d="m55 56 25-29" stroke={ink('#38bdf8')} strokeWidth={earned ? 5.5 : 2.3} style={glow('#38bdf8')} />
        <path d="M63 56 40 28" stroke={ink('#ef4444')} strokeWidth={earned ? 5.5 : 2.3} style={glow('#ef4444')} />
        {earned && <path d="m55 56 25-29M63 56 40 28" stroke="#fff" strokeWidth="1.8" />}
      </g>;

    case 'james-bond':
      return <g transform="rotate(-12 60 60)" strokeLinecap="round" strokeLinejoin="round">
        <path d="M15 46h57l5 3h24v12H69l-4 4H47l-7 23-18-1 4-25-9-3z" fill={fill('#342819')} stroke={ink('#fbbf24')} strokeWidth="2" />
        <path d="M16 42h56l6 4-1 9H18l-3-4z" fill={fill(`url(#${metalId}-silver)`)} stroke={ink('#e2e8f0')} strokeWidth="1.7" />
        <path d="M75 47h24l6 3v8l-6 3H75z" fill={fill('#475569')} stroke={ink('#cbd5e1')} strokeWidth="1.6" />
        <path d="M84 49h15m-15 4h18M23 45h37m-34 5h20" stroke={ink('#f8fafc')} fill="none" strokeWidth="1.2" />
        <path d="M44 64h17q-1 10-10 10h-9m-10-9-4 17m10-16-4 17" stroke={ink('#fbbf24')} fill="none" strokeWidth="1.7" />
        <path d="M104 51v6" stroke={ink('#ef4444')} strokeWidth="2.5" style={glow('#ef4444')} />
      </g>;

    case 'lord-of-the-rings':
      return <g transform="rotate(-17 60 58)" strokeLinecap="round" strokeLinejoin="round">
        <path d="M20 53c0-14 18-25 40-25s40 11 40 25v10c0 14-18 24-40 24S20 77 20 63Z"
          fill={fill(`url(#${metalId}-gold)`)} stroke={ink('#f59e0b')} strokeWidth="2" style={glow('#f59e0b')} />
        <ellipse cx="60" cy="51" rx="39" ry="22" fill={fill('#673612')} stroke={ink('#fde68a')} strokeWidth="2" />
        <ellipse cx="60" cy="51" rx="30" ry="14" fill={fill('#151217')} stroke={ink('#fbbf24')} strokeWidth="1.4" />
        <path d="M21 53c0 13 17 24 39 24s39-11 39-24" stroke={ink('#fbbf24')} strokeWidth="1.4" fill="none" />
        <g fill="none" stroke={ink('#f97316')} strokeWidth="1.25" style={glow('#ef4444')} transform="translate(0 5)">
          {ringEngravings.map(({ x, y, angle, strokes }) => <path key={x} d={strokes} transform={`translate(${x} ${y}) rotate(${angle})`} />)}
        </g>
      </g>;

    case 'harry-potter':
      return <g strokeLinecap="round" strokeLinejoin="round">
        <path d="M60 25 28 83h64Z M60 27v56" fill="none" stroke={ink('#fbbf24')} strokeWidth="2.1" style={glow('#fbbf24')} />
        <path d="M49 65Q29 53 19 39q0 18 28 32m24-6q20-12 30-26 0 18-28 32M22 49l14 5m-12 3 15 5m59-13-14 5m12 3-15 5"
          fill="none" stroke={ink('#10b981')} strokeWidth="1.9" style={glow('#10b981')} />
        <circle cx="60" cy="65" r="13" fill={fill(`url(#${metalId}-gold)`)} stroke={ink('#fbbf24')} strokeWidth="2" />
        <path d="M50 61q10 17 20 0m-6-7q-13 8-4 21" fill="none" stroke={ink('#fef3c7')} strokeWidth="1.5" />
        <path d="M91 28v10m-5-5h10M29 72v9m-4-4h8" fill="none" stroke={ink('#34d399')} strokeWidth="1.6" />
      </g>;

    case 'marvel-and-dc':
      return <g strokeLinecap="round" strokeLinejoin="round">
        <path d="m59 25 33 12v21q0 21-33 37Q27 79 27 58V37Z" fill={fill('#8d2434')} stroke={ink('#ef4444')} strokeWidth="2.8" style={glow('#ef4444')} />
        <path d="M59 26 29 38v20q0 19 30 35Z" fill={fill('#194891')} stroke={ink('#3b82f6')} strokeWidth="2.2" style={glow('#3b82f6')} />
        <path d="m45 50 3 8 8 1-6 5 2 8-7-5-7 5 2-8-6-5 8-1z" fill={fill('#facc15')} stroke={ink('#facc15')} strokeWidth="1.6" />
        <path d="m65 70 2-24 7 8 6-8 5 24-10 8z" fill={fill('#24213d')} stroke={ink('#facc15')} strokeWidth="1.8" />
        <path d="m69 65 4 1m5 0 4-1M59 31v57" stroke={ink('#fde68a')} strokeWidth="1.7" fill="none" />
      </g>;

    case 'chris-nolan':
      return <g strokeLinecap="round" strokeLinejoin="round">
        <g stroke={ink('#38bdf8')} strokeWidth="2" fill="none" style={glow('#38bdf8')}>
          <path d="M60 22 95 38l7 33-22 26H40L18 71l7-33Z" />
          <ellipse cx="60" cy="61" rx="40" ry="23" transform="rotate(-25 60 61)" opacity=".66" />
          <path d="m93 38 10 2-6-10m-77 42-6 7 10 1" />
        </g>
        <path d="M60 36v12m-7-12h14M53 49h14l17 16-24 21-24-21z" stroke={ink('#f59e0b')} strokeWidth="2.3"
          fill={fill(`url(#${metalId}-gold)`)} style={glow('#f59e0b')} />
        <ellipse cx="60" cy="65" rx="24" ry="4" fill="none" stroke={ink('#fef3c7')} strokeWidth="1.5" />
        <path d="M60 86v5" stroke={ink('#fbbf24')} strokeWidth="2" />
      </g>;

    default:
      return <path d="M34 53h52v31H34zM34 53l-4-14 52-12 4 14zm9-4-7-11m24 7-7-11m24 7-7-11"
        fill="none" stroke={earned ? '#432507' : '#71717a'} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />;
  }
}
