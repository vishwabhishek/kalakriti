import type { Metadata } from 'next';
import { ComingSoonView } from '@/components/ComingSoonView';

export const metadata: Metadata = {
  title: 'Coming Soon',
  description:
    'Kalakriti Talks is almost here with inspiring stories, diverse voices, and ideas that spark change. Subscribe to get notified when we launch.',
};

export default function ComingSoonPage() {
  return <ComingSoonView />;
}
