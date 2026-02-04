
import PerformingArtsContent from "./_components/performing-arts-content";
import type { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'Performing Arts | aLphabet International School',
    description: 'Discover the vibrant performing arts program at aLphabet, fostering creativity, confidence, and expression through music, dance, and theatre.',
    openGraph: {
        title: 'Performing Arts at aLphabet | The Pulse of the Human Spirit',
        description: 'Explore how students find their voice and shine on stage in our dynamic performing arts programs.',
    },
};

export default function PerformingArtsPage() {
    return <PerformingArtsContent />;
}
