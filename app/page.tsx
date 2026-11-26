import type { Metadata } from 'next';
import { RiddledGame } from '@/components/riddled-game';
import { getSiteUrl } from '@/utils/siteUrl';

type HomePageProps = { searchParams: { c?: string | string[] } };

// Metadata depends on the optional challenge token in the incoming URL.
export const dynamic = 'force-dynamic';

export function generateMetadata({ searchParams }: HomePageProps): Metadata {
  const siteUrl = getSiteUrl();
  const challenge = typeof searchParams.c === 'string' ? searchParams.c : undefined;
  const imageUrl = new URL('/api/og', siteUrl);
  if (challenge) imageUrl.searchParams.set('c', challenge);

  return {
    metadataBase: new URL(siteUrl),
    title: 'Riddled | A daily cultural riddle',
    description: 'Three clues. One answer. A new cultural riddle every day.',
    openGraph: {
      title: 'Riddled | A daily cultural riddle',
      description: 'Three clues. One answer. Can you beat today’s riddle?',
      type: 'website',
      images: [{ url: imageUrl.toString(), width: 1200, height: 630, alt: 'Riddled daily cultural riddle' }],
    },
    twitter: {
      card: 'summary_large_image',
      title: 'Riddled | A daily cultural riddle',
      description: 'Three clues. One answer. Can you beat today’s riddle?',
      images: [imageUrl.toString()],
    },
  };
}

export default function HomePage() {
  return <RiddledGame />;
}
