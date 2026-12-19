import type { Metadata } from 'next';
import { CampaignHub } from '@/components/campaigns/campaigns';
import { campaigns } from '@/data/campaigns';

export const metadata: Metadata = { title: 'Campaigns | Riddled' };

export default function CampaignsPage() {
  return <CampaignHub campaigns={campaigns} />;
}
