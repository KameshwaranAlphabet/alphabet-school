
import FounderPageContent from "./_components/founder-page-content";
import type { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'Message from Founder – aLphabet International School',
    description: 'A personal message from our Founder, Mrs. Kavita, sharing our educational philosophy and commitment to excellence.',
    openGraph: {
        title: 'From Our Founder',
        description: 'A heartfelt message from our Founder reflecting passion for education and learning excellence.',
    },
};

export default function FromOurFounderPage() {
  return <FounderPageContent />;
}
