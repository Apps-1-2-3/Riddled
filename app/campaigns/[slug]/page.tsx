import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { CampaignGame } from '@/components/campaigns/campaigns';
import { campaigns } from '@/data/campaigns';

export function generateStaticParams() {
  return campaigns.filter((campaign) => campaign.status === 'active').map(({ slug }) => ({ slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const campaign = campaigns.find(({ slug }) => slug === params.slug);
  return { title: campaign ? `${campaign.title} Campaign | Riddled` : 'Campaigns | Riddled' };
}

export default function CampaignPage({ params }: { params: { slug: string } }) {
  const campaign = campaigns.find(({ slug }) => slug === params.slug);
  if (!campaign || campaign.status !== 'active') notFound();
  return <CampaignGame campaign={campaign} />;
}
