export type ChallengePayload = {
  riddleId: string;
  cluesUsed: 1 | 2 | 3;
  timeSeconds: number;
};

function toUrlSafeBase64(value: string): string {
  const bytes = new TextEncoder().encode(value);
  let binary = '';
  bytes.forEach((byte) => { binary += String.fromCharCode(byte); });
  return globalThis.btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/g, '');
}

function fromUrlSafeBase64(value: string): string {
  const padded = value.replace(/-/g, '+').replace(/_/g, '/') + '='.repeat((4 - (value.length % 4)) % 4);
  const binary = globalThis.atob(padded);
  const bytes = Uint8Array.from(binary, (character) => character.charCodeAt(0));
  return new TextDecoder().decode(bytes);
}

export function encodeChallenge(payload: ChallengePayload): string {
  return toUrlSafeBase64(JSON.stringify(payload));
}

export function decodeChallenge(value: string | null): ChallengePayload | null {
  if (!value) return null;

  try {
    const parsed = JSON.parse(fromUrlSafeBase64(value)) as Partial<ChallengePayload>;
    if (
      typeof parsed.riddleId !== 'string'
      || ![1, 2, 3].includes(parsed.cluesUsed as number)
      || typeof parsed.timeSeconds !== 'number'
      || !Number.isFinite(parsed.timeSeconds)
      || parsed.timeSeconds < 0
    ) return null;

    return {
      riddleId: parsed.riddleId,
      cluesUsed: parsed.cluesUsed as 1 | 2 | 3,
      timeSeconds: Math.floor(parsed.timeSeconds),
    };
  } catch {
    return null;
  }
}

export function createChallengeUrl(payload: ChallengePayload): string {
  const url = new URL(window.location.href);
  url.search = '';
  url.searchParams.set('c', encodeChallenge(payload));
  return url.toString();
}
