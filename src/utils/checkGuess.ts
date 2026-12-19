import type { Riddle } from '../data/riddles';

export type GuessEvaluation =
  | { kind: 'CORRECT'; canonicalAnswer: string }
  | { kind: 'DID_YOU_MEAN'; canonicalAnswer: string; distance: number }
  | { kind: 'WRONG' };

/**
 * Produces a forgiving comparison key without trying to infer meaning.
 * It intentionally removes only one leading article and a simple plural suffix
 * from the final word, so "the shadows" matches "Shadow".
 */
export function normaliseGuess(value: string): string {
  const words = value
    .toLocaleLowerCase()
    .replace(/[^a-z0-9\s]/g, ' ')
    .trim()
    .split(/\s+/)
    .filter(Boolean);

  if (['a', 'an', 'the'].includes(words[0])) words.shift();
  if (words.length === 0) return '';

  const lastIndex = words.length - 1;
  const lastWord = words[lastIndex];

  if (/(ches|shes|sses|xes|zes)$/.test(lastWord)) {
    words[lastIndex] = lastWord.slice(0, -2);
  } else if (lastWord.endsWith('s') && !lastWord.endsWith('ss')) {
    words[lastIndex] = lastWord.slice(0, -1);
  }

  return words.join(' ');
}

/** Damerau-Levenshtein distance includes an adjacent character transposition. */
export function damerauLevenshtein(first: string, second: string): number {
  const rows = first.length + 1;
  const columns = second.length + 1;
  const matrix = Array.from({ length: rows }, () => Array<number>(columns).fill(0));

  for (let row = 0; row < rows; row += 1) matrix[row][0] = row;
  for (let column = 0; column < columns; column += 1) matrix[0][column] = column;

  for (let row = 1; row < rows; row += 1) {
    for (let column = 1; column < columns; column += 1) {
      const substitutionCost = first[row - 1] === second[column - 1] ? 0 : 1;
      matrix[row][column] = Math.min(
        matrix[row - 1][column] + 1,
        matrix[row][column - 1] + 1,
        matrix[row - 1][column - 1] + substitutionCost,
      );

      if (
        row > 1
        && column > 1
        && first[row - 1] === second[column - 2]
        && first[row - 2] === second[column - 1]
      ) {
        matrix[row][column] = Math.min(matrix[row][column], matrix[row - 2][column - 2] + 1);
      }
    }
  }

  return matrix[rows - 1][columns - 1];
}

function typoThreshold(candidate: string): number {
  if (candidate.length >= 6) return 2;
  if (candidate.length >= 4) return 1;
  return 0;
}

/**
 * Checks only exact allowed answers and obvious spelling errors. It does not
 * perform semantic, keyword, or partial-answer matching.
 */
export function checkGuess(input: string, riddle: Pick<Riddle, 'answer' | 'acceptedAliases'>): GuessEvaluation {
  const normalisedInput = normaliseGuess(input);
  const candidates = [riddle.answer, ...riddle.acceptedAliases]
    .map(normaliseGuess)
    .filter(Boolean);

  if (candidates.includes(normalisedInput)) {
    return { kind: 'CORRECT', canonicalAnswer: riddle.answer };
  }

  const closest = candidates.reduce<{ distance: number; candidate: string } | null>((best, candidate) => {
    const distance = damerauLevenshtein(normalisedInput, candidate);
    if (!best || distance < best.distance) return { distance, candidate };
    return best;
  }, null);

  if (closest && closest.distance <= typoThreshold(closest.candidate)) {
    return { kind: 'DID_YOU_MEAN', canonicalAnswer: riddle.answer, distance: closest.distance };
  }

  return { kind: 'WRONG' };
}
