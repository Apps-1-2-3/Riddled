import { describe, expect, it } from 'vitest';
import type { Riddle } from '../data/riddles';
import { checkGuess } from './checkGuess';

const shadowRiddle: Riddle = {
  id: 'shadow',
  date: '2026-11-26',
  clues: ['One', 'Two', 'Three'],
  answer: 'Shadow',
  acceptedAliases: ['a shadow', 'shadows', 'your shadow'],
  explanation: 'A silhouette cast by light.',
};

describe('checkGuess', () => {
  it('accepts exact canonical and alias answers', () => {
    expect(checkGuess('Shadow', shadowRiddle)).toMatchObject({ kind: 'CORRECT', canonicalAnswer: 'Shadow' });
    expect(checkGuess('your shadow', shadowRiddle)).toMatchObject({ kind: 'CORRECT', canonicalAnswer: 'Shadow' });
  });

  it('strips leading articles and plural suffixes before comparison', () => {
    expect(checkGuess('  the shadow! ', shadowRiddle)).toMatchObject({ kind: 'CORRECT', canonicalAnswer: 'Shadow' });
    expect(checkGuess('THE SHADOWS', shadowRiddle)).toMatchObject({ kind: 'CORRECT', canonicalAnswer: 'Shadow' });
  });

  it('nudges obvious spelling mistakes without declaring a win', () => {
    expect(checkGuess('shaddow', shadowRiddle)).toEqual({
      kind: 'DID_YOU_MEAN',
      canonicalAnswer: 'Shadow',
      distance: 1,
    });

    const mountainRiddle: Riddle = { ...shadowRiddle, answer: 'Mountain', acceptedAliases: [] };
    expect(checkGuess('mounatin', mountainRiddle)).toMatchObject({ kind: 'DID_YOU_MEAN', canonicalAnswer: 'Mountain' });
  });

  it('rejects answers that are not an accepted answer or a close typo', () => {
    expect(checkGuess('reflection', shadowRiddle)).toEqual({ kind: 'WRONG' });
  });
});
