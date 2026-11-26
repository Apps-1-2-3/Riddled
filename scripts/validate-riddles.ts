import { riddles } from '../src/data/riddles';

const errors: string[] = [];
const datePattern = /^\d{4}-\d{2}-\d{2}$/;
const seenDates = new Set<string>();
const seenAnswers = new Set<string>();

function utcDay(date: string): number | null {
  if (!datePattern.test(date)) return null;
  const [year, month, day] = date.split('-').map(Number);
  const value = Date.UTC(year, month - 1, day);
  const parsed = new Date(value);
  const expected = `${year}-${String(month).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
  return parsed.toISOString().slice(0, 10) === expected ? value / 86_400_000 : null;
}

for (const [index, riddle] of riddles.entries()) {
  const label = `Riddle ${index + 1} (${riddle.id})`;
  const day = utcDay(riddle.date);

  if (day === null) errors.push(`${label}: date must be a valid YYYY-MM-DD value.`);
  if (seenDates.has(riddle.date)) errors.push(`${label}: duplicate date ${riddle.date}.`);
  seenDates.add(riddle.date);

  if (riddle.clues.length !== 3 || riddle.clues.some((clue: string) => !clue.trim())) {
    errors.push(`${label}: requires exactly three non-empty clues.`);
  }
  if (!riddle.answer.trim()) errors.push(`${label}: answer cannot be empty.`);
  if (!riddle.explanation.trim()) errors.push(`${label}: explanation cannot be empty.`);

  const answerKey = riddle.answer.trim().toLocaleLowerCase();
  if (seenAnswers.has(answerKey)) errors.push(`${label}: duplicate answer "${riddle.answer}".`);
  seenAnswers.add(answerKey);

  if (index > 0) {
    const previousDay = utcDay(riddles[index - 1].date);
    if (day !== null && previousDay !== null && day !== previousDay + 1) {
      errors.push(`${label}: date ${riddle.date} must follow ${riddles[index - 1].date} by one calendar day.`);
    }
  }
}

if (errors.length > 0) {
  console.error('Riddle validation failed:\n');
  errors.forEach((error) => console.error(`- ${error}`));
  process.exitCode = 1;
} else {
  console.log(`Riddle validation passed: ${riddles.length} sequential riddles are ready to ship.`);
}
