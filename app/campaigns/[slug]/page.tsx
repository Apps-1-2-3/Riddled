import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { CampaignGame, FilmsHub } from '@/components/campaigns/campaigns';
import { campaigns, filmCampaigns } from '@/data/campaigns';

const playableCampaigns = [...campaigns, ...filmCampaigns];

export function generateStaticParams() {
  return [{ slug: 'films' }, ...playableCampaigns.map(({ slug }) => ({ slug }))];
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  if (params.slug === 'films') return { title: 'Films Campaigns | Riddled' };
  const campaign = playableCampaigns.find(({ slug }) => slug === params.slug);
  return { title: campaign ? `${campaign.title} Campaign | Riddled` : 'Campaigns | Riddled' };
}

export default function CampaignPage({ params }: { params: { slug: string } }) {
  if (params.slug === 'films') return <FilmsHub />;
  const campaign = playableCampaigns.find(({ slug }) => slug === params.slug);
  if (!campaign) notFound();
  return <CampaignGame campaign={campaign} />;
}
