'use client';

import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import type { Campaign, CampaignLevel, Terrain } from '@/data/campaigns';
import { filmCampaigns } from '@/data/campaigns';
import { campaignAwards, countRiddles, improvesLevel, maxClues, terrainComplete, terrainMastered, terrainUnlocked, type LevelStats } from '@/utils/campaignProgress';
import { formatClock } from '@/utils/getDailyRiddle';
import { RiddledShell } from '@/components/riddled-shell';
import { ChallengeFriend } from '@/components/challenge-friend';
import { useUserProgress } from '@/components/progress-provider';
import { filmCollectionProgress, progressPrefix } from '@/utils/userProgress';
import { FilmBadge, ThemeBadge } from './campaign-art';
import { LevelRunner } from './level-runner';
import { TerrainTrack } from './terrain-track';
import { useCampaignProgress } from './use-campaign-progress';

const primary = 'inline-flex min-h-11 items-center justify-center rounded-lg bg-amber-500 px-5 text-sm font-bold text-[#191104] hover:bg-amber-400';

function CampaignCard({ campaign }: { campaign: Campaign }) {
  const { progress } = useCampaignProgress(campaign);
  const levels = campaign.terrains.flatMap((terrain) => terrain.levels);
  const total = countRiddles(levels);
  const done = countRiddles(levels.filter((level) => progress[level.number]));
  const { badgeSlices, masteredSlices } = campaignAwards(campaign, progress);
  return <article className="flex flex-col rounded-2xl border border-[color:var(--r-border)] bg-[var(--r-card)] p-5 sm:p-7">
    <div className="flex items-start justify-between gap-2">
      <div>
        <h2 className="font-serif text-3xl font-bold">{campaign.title}</h2>
        <p className="mt-3 max-w-xs text-sm leading-6 text-[var(--r-muted)]">{campaign.description}</p>
      </div>
      <ThemeBadge campaign={campaign} earned={badgeSlices} mastered={masteredSlices} className="w-20 shrink-0 sm:w-24" />
    </div>
    <div className="mt-auto pt-7">
      <div className="flex justify-between gap-2 font-mono text-xs text-[var(--r-muted)]">
        <span>{done} / {total} Riddles</span><span>{campaign.parentSlug ? masteredSlices.length ? 'Violet Mastery' : badgeSlices.length ? 'Badge earned' : 'Badge locked' : `${badgeSlices.length}/${campaign.terrains.length} badge slices`}</span>
      </div>
      <div role="progressbar" aria-label={`${campaign.title} campaign progress`} aria-valuenow={done} aria-valuemin={0} aria-valuemax={total}
        className="my-3 h-2 overflow-hidden rounded-full bg-[var(--r-surface)]">
        <div className="h-full rounded-full bg-amber-500 transition-[width]" style={{ width: `${done / total * 100}%` }} />
      </div>
      <Link href={`/campaigns/${campaign.slug}`} className={primary}>{done ? 'Continue campaign' : 'Play campaign'} →</Link>
    </div>
  </article>;
}

function FilmsCard() {
  const { progress } = useUserProgress();
  const { completed, mastered, riddles } = filmCollectionProgress(filmCampaigns, progress.campaigns);
  const total = filmCampaigns.length;
  return <article className="flex flex-col rounded-2xl border border-[color:var(--r-border)] bg-[var(--r-card)] p-5 sm:p-7">
    <div className="flex items-start justify-between gap-2">
      <div><h2 className="font-serif text-3xl font-bold">Films</h2><p className="mt-3 text-sm leading-6 text-[var(--r-muted)]">Six worlds of film riddles, from Hogwarts to Gotham and beyond.</p></div>
      <FilmBadge slug="films" title="Films Master Badge" earned={completed === total} mastered={mastered === total} className="w-20 shrink-0 sm:w-24" />
    </div>
    <div className="mt-auto pt-7">
      <p className="font-mono text-xs text-[var(--r-muted)]">{completed} / {total} Sub-Campaigns Completed · {riddles} / 30 Riddles</p>
      <progress aria-label="Films riddle progress" value={riddles} max={30} className="my-3 block h-2 w-full accent-amber-500" />
      <Link href="/campaigns/films" className={primary}>Explore Films →</Link>
    </div>
  </article>;
}

export function FilmsHub() {
  return <RiddledShell section="campaigns">
    <main className="mx-auto w-full max-w-5xl px-4 py-10 sm:px-6 sm:py-16">
      <Link href="/campaigns" className="inline-flex min-h-11 items-center text-sm text-[var(--r-muted)]">← All campaigns</Link>
      <h1 className="font-serif text-4xl font-bold sm:text-5xl">Films</h1>
      <p className="mt-3 text-[var(--r-muted)]">Pick any film world to start. Finish all six to earn the Films Master Badge.</p>
      <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {filmCampaigns.map((campaign) => <CampaignCard key={campaign.slug} campaign={campaign} />)}
      </div>
    </main>
  </RiddledShell>;
}

export function CampaignHub({ campaigns }: { campaigns: readonly Campaign[] }) {
  return <RiddledShell section="campaigns">
    <main className="mx-auto w-full max-w-5xl px-4 py-10 sm:px-6 sm:py-16">
      <h1 className="font-serif text-4xl font-bold sm:text-5xl">Campaigns</h1>
      <p className="mt-3 text-[var(--r-muted)]">Clear levels in order and earn a badge slice in each terrain.</p>
      <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        <FilmsCard />
        {campaigns.map((campaign) => <CampaignCard key={campaign.slug} campaign={campaign} />)}
      </div>
    </main>
  </RiddledShell>;
}

type Summary = {
  level: CampaignLevel;
  stats: LevelStats;
  terrainIndex: number;
  award: boolean;
  masteryUpgrade: boolean;
  replay: boolean;
  improved: boolean;
};

function MasteryPill() {
  return <span className="violet-mastery-pill inline-flex w-fit items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-semibold">
    Violet Mastery <span aria-hidden="true">•</span> Clue-1 Sweep
  </span>;
}

const masteryHint = 'Clear all riddles on Clue 1 to unlock the Shining Violet trim';

function CompletionDialog({ campaign, summary, terrain, totals, earned, mastered, onContinue }: {
  campaign: Campaign;
  summary: Summary;
  terrain: Terrain;
  totals: Pick<LevelStats, 'clues_used' | 'elapsed_seconds'>;
  earned: number[];
  mastered: number[];
  onContinue: () => void;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  useEffect(() => { dialog.current?.showModal(); }, []);
  const last = summary.level.riddles[summary.level.riddles.length - 1];
  const terrainRiddles = countRiddles(terrain.levels);
  const master = earned.length === campaign.terrains.length;
  const slice = summary.terrainIndex + 1;
  const terrainFinished = earned.includes(slice);
  return <dialog ref={dialog} onCancel={(event) => { event.preventDefault(); onContinue(); }} aria-labelledby="campaign-summary-title"
    className="max-h-[90dvh] w-[calc(100%-2rem)] max-w-md overflow-y-auto rounded-2xl border border-[color:var(--r-border)] bg-[var(--r-card)] p-6 text-[var(--r-text)] shadow-2xl backdrop:bg-black/65">
    <h2 id="campaign-summary-title" className="font-serif text-3xl font-bold">Puzzle {terrain.levels.indexOf(summary.level) + 1} Complete</h2>
    <p className="mt-2 font-mono text-sm text-[var(--r-accent)]">{summary.stats.clues_used}/{maxClues(summary.level.riddles.length)} clues · {formatClock(summary.stats.elapsed_seconds)}</p>
    {summary.replay && <p className="mt-2 text-sm text-[var(--r-muted)]">{summary.improved ? 'New personal best!' : 'Your previous best still stands.'}</p>}
    <p className="mt-4 text-sm text-[var(--r-muted)]"><strong className="text-[var(--r-text)]">{last.answer}.</strong> {last.explanation}</p>
    {terrainFinished && <section className="mt-5 border-t border-[color:var(--r-border)] pt-4">
      <h3 className="font-serif text-xl font-bold">{campaign.parentSlug ? 'Campaign' : `Level ${slice}`} Summary</h3>
      <p className="mt-1 text-sm">{terrainRiddles} riddles</p>
      <p className="mt-1 font-mono text-sm text-[var(--r-muted)]">{totals.clues_used}/{maxClues(terrainRiddles)} clues · {formatClock(totals.elapsed_seconds)}</p>
      <ThemeBadge campaign={campaign} earned={earned} mastered={mastered}
        reveal={summary.award || summary.masteryUpgrade ? slice : undefined} className="mx-auto mt-3 w-32" />
      {summary.award && <p className="text-center font-bold text-[var(--r-accent)]">{master ? `${campaign.badgeTitle} unlocked` : `Slice ${slice}/${campaign.terrains.length} unlocked`}</p>}
      <div className="mt-2 text-center">
        {mastered.includes(slice) ? <MasteryPill /> : <p className="text-sm text-[var(--r-muted)]">{masteryHint}.</p>}
      </div>
    </section>}
    <div className="mt-6 flex flex-wrap items-start gap-3">
      <ChallengeFriend path={`/campaigns/${campaign.slug}`} />
      <button type="button" onClick={onContinue} className={`grow ${primary}`}>Continue on Map →</button>
    </div>
  </dialog>;
}

export function CampaignGame({ campaign }: { campaign: Campaign }) {
  const { owner, ready } = useUserProgress();
  return <RiddledShell section="campaigns">
    {ready ? <CampaignSession key={owner ?? 'guest'} campaign={campaign} />
      : <p role="status" className="mx-auto max-w-6xl px-4 py-8 text-[var(--r-muted)]">Loading campaign progress…</p>}
  </RiddledShell>;
}

function CampaignSession({ campaign }: { campaign: Campaign }) {
  const { userId, progress, complete, syncFailed } = useCampaignProgress(campaign);
  const [selected, setSelected] = useState<number | null>(null);
  const [level, setLevel] = useState<CampaignLevel | null>(null);
  const [summary, setSummary] = useState<Summary | null>(null);
  const [newlyCleared, setNewlyCleared] = useState<number | null>(null);
  const awards = campaignAwards(campaign, progress);
  const nextTerrain = campaign.terrains.findIndex((terrain) => !terrainComplete(terrain, progress));
  const availableTerrain = nextTerrain < 0 ? campaign.terrains.length - 1 : nextTerrain;
  const terrainIndex = level
    ? campaign.terrains.findIndex(({ levels }) => levels.includes(level))
    : selected !== null && terrainUnlocked(campaign, selected, progress) ? selected : availableTerrain;
  const terrain = campaign.terrains[terrainIndex];

  function finish(stats: LevelStats) {
    if (!level) return;
    const completedTerrain = campaign.terrains.findIndex((entry) => entry.levels.includes(level));
    const entry = campaign.terrains[completedTerrain];
    const previous = progress[level.number];
    const improved = improvesLevel(stats, previous);
    const next = improved ? { ...progress, [level.number]: stats } : progress;
    const award = !terrainComplete(entry, progress) && terrainComplete(entry, next);
    const masteryUpgrade = !terrainMastered(entry, progress) && terrainMastered(entry, next);
    if (improved) complete(level.number, stats);
    setSummary({ level, stats, terrainIndex: completedTerrain, award, masteryUpgrade, replay: Boolean(previous), improved });
  }

  function continueOnMap() {
    if (!summary) return;
    setNewlyCleared(summary.replay ? null : summary.level.number);
    const nextIndex = summary.terrainIndex + 1;
    setSelected(summary.award && nextIndex < campaign.terrains.length ? nextIndex : summary.terrainIndex);
    setSummary(null);
    setLevel(null);
  }

  const storageKey = `${progressPrefix(userId)}campaign_draft_${campaign.slug}_${level?.number}`;
  const legacyKey = `riddled:campaign:run:${campaign.slug}:${userId ?? 'guest'}:${level?.number}`;
  const summaryTerrain = summary ? campaign.terrains[summary.terrainIndex] : null;
  const totals = summaryTerrain?.levels.reduce((total, item) => ({
    clues_used: total.clues_used + (progress[item.number]?.clues_used ?? 0),
    elapsed_seconds: total.elapsed_seconds + (progress[item.number]?.elapsed_seconds ?? 0),
  }), { clues_used: 0, elapsed_seconds: 0 });

  return <>
    {level ? <LevelRunner key={storageKey} level={level} stage={terrainIndex + 1} puzzle={terrain.levels.indexOf(level) + 1} storageKey={storageKey} legacyKey={legacyKey}
      prompt={campaign.theme === 'cinema' ? 'Name the film, figure, or object' : undefined}
      onBack={() => setLevel(null)} onComplete={finish} />
      : <main className="mx-auto w-full max-w-6xl px-4 py-8 sm:px-6 sm:py-12">
        <Link href={campaign.parentSlug ? '/campaigns/films' : '/campaigns'} className="inline-flex min-h-11 items-center text-sm text-[var(--r-muted)] hover:text-[var(--r-text)]">{campaign.parentSlug ? '← Films' : '← All campaigns'}</Link>
        <div className="mb-6 flex items-center justify-between gap-4">
          <div>
            <h1 className="font-serif text-4xl font-bold sm:text-5xl">{campaign.title}</h1>
            <p className="mt-3 text-[var(--r-muted)]">{campaign.description}</p>
          </div>
          <ThemeBadge campaign={campaign} earned={awards.badgeSlices} mastered={awards.masteredSlices} className="w-24 shrink-0 sm:w-32" />
        </div>
        {campaign.terrains.length > 1 && <div role="group" aria-label="Select level" className="mb-6 grid gap-2 sm:grid-cols-3">
          {campaign.terrains.map((_, index) => {
            const unlocked = terrainUnlocked(campaign, index, progress);
            return <button key={index} type="button" disabled={!unlocked} aria-pressed={index === terrainIndex}
              onClick={() => { setSelected(index); setNewlyCleared(null); }}
              className={`rounded-xl border bg-[var(--r-card)] px-4 py-3 text-left ${index === terrainIndex ? 'border-amber-500' : 'border-[color:var(--r-border)]'} disabled:opacity-65`}>
              <span className="block font-serif text-lg font-bold">Level {index + 1}</span>
              <span className="block font-mono text-xs text-[var(--r-muted)]">Slice {index + 1}/{campaign.terrains.length} · {awards.badgeSlices.includes(index + 1) ? 'Earned' : unlocked ? 'Unlocked' : 'Locked'}</span>
              {awards.masteredSlices.includes(index + 1) && <span className="mt-2 block"><MasteryPill /></span>}
            </button>;
          })}
        </div>}
        <TerrainTrack key={terrainIndex} theme={campaign.theme} terrain={terrain} stage={terrainIndex + 1} progress={progress} newlyCleared={newlyCleared} onPlay={setLevel} />
        {awards.badgeSlices.includes(terrainIndex + 1) && !awards.masteredSlices.includes(terrainIndex + 1)
          && <p className="mt-3 text-sm text-[var(--r-muted)]">{masteryHint}.</p>}
        {syncFailed && <p role="status" className="mt-4 text-sm text-[var(--r-muted)]">Cloud sync is unavailable. Progress is saved on this device and will retry.</p>}
      </main>}
    {summary && summaryTerrain && totals && <CompletionDialog campaign={campaign} summary={summary} terrain={summaryTerrain} totals={totals}
      earned={awards.badgeSlices} mastered={awards.masteredSlices} onContinue={continueOnMap} />}
  </>;
}
