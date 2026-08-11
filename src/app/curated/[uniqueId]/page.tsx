import type { Metadata } from 'next';
import CuratedLinkClient from '@/components/public/CuratedLinkClient';

export const metadata: Metadata = {
  title: 'Private Property Selection | Mahesh Realty Verse',
  description: 'Private customer property selection.',
  robots: {
    index: false,
    follow: false,
    nocache: true,
  },
};

export default async function CuratedLinkPage({
  params,
}: {
  params: Promise<{ uniqueId: string }>;
}) {
  const { uniqueId } = await params;
  return <CuratedLinkClient uniqueId={uniqueId} />;
}
