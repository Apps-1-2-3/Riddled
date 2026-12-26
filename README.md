# Riddled

**Three clues. One answer. A new riddle at local midnight.**

Riddled is a browser puzzle game with a daily edition and five themed campaigns. You can play as a guest, sign in to carry your progress across devices, or send a spoiler-free link to a friend.

[Play Riddled](https://riddled-w3.vercel.app/) · [Explore campaigns](https://riddled-w3.vercel.app/campaigns)

## What you can play

- **Daily riddle.** Press Play to start the clock and reveal the first clue. Wrong guesses unlock the next clue, while close spelling mistakes offer a free confirmation. Finish to see the answer, explanation, solve time, and streak.
- **Campaigns.** Explore 150 riddles across Films, Chess, Football, The Midnight Heist, and Mind-Benders & Paradoxes. Scroll through terrain maps, unlock levels, and earn badge slices. Replay levels to use fewer clues or improve your time.
- **Violet Mastery.** Clear a terrain using one clue per riddle to earn its violet badge slice. The game derives mastery from saved scores, so qualifying older runs count as soon as they load.

## How it works

Riddled uses **Next.js App Router, React, TypeScript, Tailwind CSS, and Framer Motion**. **Supabase Auth and PostgreSQL** handle accounts and cross-device progress. The app is deployed on **Vercel** and uses **Vitest** for unit tests.

| Area | Implementation |
| --- | --- |
| Shared gameplay | [RiddleRound](components/riddle-round.tsx) powers both the daily puzzle and the [campaign level runner](components/campaigns/level-runner.tsx). The [guess checker](src/utils/checkGuess.ts) matches normalized answers and explicit aliases, with edit distance used only to suggest typo corrections. |
| Daily scheduling | [Calendar selection](src/utils/getDailyRiddle.ts) uses the player’s local date. [Edition IDs](src/utils/userProgress.ts) are based on calendar dates, so repeating a riddle in a future cycle still produces a separate result. |
| Local and cross-device progress | The [progress provider](components/progress-provider.tsx) keeps guest and signed-in caches separate. On sign-in, it [merges local and cloud records](src/utils/supabase/syncProgress.ts), writes the differences, and clears imported guest records after Supabase confirms the writes. Local saves remain available when sync fails. |
| Database safeguards | [Row-level security and composite keys](supabase/sync_user_progress.sql) scope each progress record to an account. PostgreSQL triggers preserve a solve over a failed attempt and retain the best campaign run by clues used, then elapsed time, even when two devices submit the same level. |
| Campaign structure | Typed [campaign data](src/data/campaigns/index.ts) defines the terrains and the number of riddles per level. The same map and [mastery rules](src/utils/campaignProgress.ts) support both Films’ three-riddle levels and the other campaigns’ single-riddle levels. |

The game evaluates guesses in the browser, which keeps play responsive without a server request for each guess. Synced results are used for personal progress and would need server-side validation before they could support competitive rankings.

## Run locally

Requires **Node.js 22 or newer** and npm. Guest play works without service credentials.

```bash
git clone https://github.com/Apps-1-2-3/Riddled.git
cd Riddled
npm ci
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Enable cloud features

Run [schema.sql](supabase/schema.sql) and then [sync_user_progress.sql](supabase/sync_user_progress.sql) in a Supabase project. Enable Google in Supabase Auth if you want Google sign-in, and allow the app’s `/auth/callback` URL in Supabase Auth URL Configuration for each origin you use. For local development, that URL is `http://localhost:3000/auth/callback`.

Use [.env.example](.env.example) as a template for `.env.local`. On Vercel, add the same settings to the appropriate environment and redeploy.

| Variable | Vercel type | Purpose |
| --- | --- | --- |
| `NEXT_PUBLIC_SUPABASE_URL` | Config | Supabase project URL |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Config | Supabase publishable or legacy anon key |
| `NEXT_PUBLIC_SITE_URL` | Config | Public site URL for metadata and link previews |
| `NEXT_PUBLIC_GTM_ID` | Config | Optional Google Tag Manager container |
| `GOOGLE_SITE_VERIFICATION` | Config | Optional Search Console verification token |
| `RESEND_API_KEY` | **Secret** | Server-side API key for the feedback form |

## Verify changes

```bash
npm run validate:riddles
npm test
npm run build
npx tsc --noEmit
```

The daily dataset validator checks the date sequence, clue count, and duplicate answers. Unit tests cover guess evaluation, campaign unlocks and retroactive mastery, and progress merging across devices.
