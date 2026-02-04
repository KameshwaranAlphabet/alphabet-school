
import PalavakkamContent from "./_components/palavakkam-content";
import type { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'Palavakkam Campus – aLphabet International School',
    description: 'Discover our Palavakkam campus nurturing young learners through inquiry-based education.',
    openGraph: {
        title: 'Palavakkam Campus',
        description: 'Visit our coastal campus fostering learning in a calm, creative environment.',
    },
};

export default function PalavakkamCampusPage() {
  return <PalavakkamContent />;
}
