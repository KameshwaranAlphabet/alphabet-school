
import PYPPageContent from "./_components/pyp-content";
import type { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'IB Primary Years Programme (PYP) in Chennai | aLphabet School',
    description: 'Explore the IB Primary Years Programme (PYP) at aLphabet International School in Chennai. Our inquiry-based curriculum fosters curiosity and a love for learning in young students.',
    openGraph: {
        title: 'IB Primary Years Programme (PYP) in Chennai',
        description: 'Empowering young learners to explore, question, and grow in a leading Chennai international school.',
    },
};

export default function PYPPage() {
  return <PYPPageContent />;
}
