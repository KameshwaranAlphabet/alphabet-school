
import LeadershipContent from "./_components/leadership-content";
import type { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'Leadership – Meet Our School Team',
    description: 'Meet the visionary leaders and educators who shape learning at aLphabet International School.',
    openGraph: {
        title: 'Leadership Team',
        description: 'Meet our dynamic team committed to excellence in international education.',
    },
};

export default function LeadershipPage() {
  return <LeadershipContent />;
}
