import type { Metadata } from 'next';
import Link from 'next/link';
import { RiddledShell } from '@/components/riddled-shell';

export const metadata: Metadata = {
  title: 'Privacy | Riddled',
  description: 'How Riddled uses your sign-in information, game progress, and analytics.',
};

export default function PrivacyPage() {
  return (
    <RiddledShell section="privacy">
      <main className="mx-auto w-full max-w-2xl px-4 py-10 sm:py-16">
        <h1 className="font-serif text-4xl font-bold sm:text-5xl">Riddled Privacy Policy</h1>
        <div className="mt-6 space-y-6 leading-7 text-[var(--r-muted)]">
          <p>Riddled is a daily riddle game with optional puzzle campaigns. You can play as a guest or sign in to sync your daily results and campaign progress.</p>
          <section className="space-y-2">
            <h2 className="font-serif text-xl font-bold text-[var(--r-text)]">Google Sign-In</h2>
            <p>
              Google provides an account identifier, your email address, and basic profile details such as your name and profile picture, when available.
              Riddled uses this information to authenticate you, create your profile, and connect game progress to your account.
              Riddled does not request access to Gmail, Drive, or contacts. If you sign up by email, Supabase Auth handles the email and password you provide.
            </p>
          </section>
          <section className="space-y-2">
            <h2 className="font-serif text-xl font-bold text-[var(--r-text)]">Storage and sharing</h2>
            <p>
              Supabase Auth manages your account and session. Your Riddled username, display name, and any saved profile picture URL are publicly readable.
              Your sign-in email is kept with your account. Database access rules limit synced daily and campaign records to the account they belong to.
            </p>
            <p>
              Guest progress is stored in your browser and is merged into your account when you sign in.
              Supabase stores signed-in daily results and completed campaign levels, including whether a daily riddle was solved, clues used, elapsed time, and completion date.
              Riddled calculates streaks and stats from your daily results. Challenge links contain the public puzzle URL and a referral tag.
            </p>
            <p>
              Google Analytics helps us understand site usage. If you submit feedback, Resend delivers your message to the Riddled operator.
              We use Google Sign-In data to operate the account features described above. <strong className="text-[var(--r-text)]">We never sell your data.</strong>
            </p>
          </section>
          <section className="space-y-2">
            <h2 className="font-serif text-xl font-bold text-[var(--r-text)]">Retention and deletion</h2>
            <p>
              Account information and synced progress are kept while your Riddled account exists.
              You can clear browser-stored progress and preferences by clearing this site’s data on your device.
              To request deletion of your account and synced progress, or to ask a privacy question, email{' '}
              <a href="mailto:apurvasankol@gmail.com" className="break-words text-[var(--r-accent)] underline">apurvasankol@gmail.com</a>.
            </p>
          </section>
        </div>
        <Link href="/" className="mt-7 inline-flex min-h-11 items-center text-sm font-semibold text-[var(--r-accent)] hover:underline">
          ← Back to Riddled
        </Link>
      </main>
    </RiddledShell>
  );
}
