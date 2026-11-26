import { ImageResponse } from 'next/og';
import { riddles } from '@/data/riddles';
import { decodeChallenge } from '@/utils/challenge';
import { getDailyRiddle } from '@/utils/getDailyRiddle';

export const runtime = 'edge';
export const alt = 'Riddled daily cultural riddle';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export function GET(request: Request) {
  const payload = decodeChallenge(new URL(request.url).searchParams.get('c'));
  const challengedRiddle = payload ? riddles.find((riddle) => riddle.id === payload.riddleId) : null;
  const riddle = challengedRiddle ?? getDailyRiddle();
  const riddleNumber = Math.max(1, riddles.findIndex((entry) => entry.id === riddle.id) + 1);
  const challengeText = payload && challengedRiddle
    ? `Solved in ${payload.cluesUsed} Clue${payload.cluesUsed === 1 ? '' : 's'} (${payload.timeSeconds}s). Think you can beat it?`
    : 'Three clues. One answer. A new cultural riddle every day.';

  return new ImageResponse(
    (
      <div
        style={{
          height: '100%',
          width: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: '64px',
          color: '#F3F4F6',
          background: 'linear-gradient(135deg, #0B0D10 0%, #13161C 62%, #332710 100%)',
          fontFamily: 'ui-sans-serif, system-ui, sans-serif',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px', color: '#F59E0B', fontSize: 28, fontWeight: 800, letterSpacing: 6 }}>
          RIDDLED.
          <span style={{ height: 12, width: 12, borderRadius: 999, background: '#F59E0B' }} />
        </div>
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <div style={{ color: '#F59E0B', fontSize: 24, fontWeight: 700, letterSpacing: 4 }}>DAILY CULTURAL RIDDLE</div>
          <div style={{ marginTop: 18, fontSize: 64, fontWeight: 850, letterSpacing: -2 }}>Riddled #{riddleNumber}</div>
          <div style={{ marginTop: 18, maxWidth: 940, color: '#D4D4D8', fontSize: 34, lineHeight: 1.25 }}>{challengeText}</div>
        </div>
        <div style={{ display: 'flex', color: '#A1A1AA', fontSize: 24, letterSpacing: 3 }}>PLAY TODAY&apos;S RIDDLE</div>
      </div>
    ),
    size,
  );
}
