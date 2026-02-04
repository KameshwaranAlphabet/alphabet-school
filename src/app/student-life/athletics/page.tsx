
import AthleticsContent from "./_components/athletics-content";
import type { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'Athletics & Sports Program | aLphabet International School',
    description: 'Explore the vibrant athletics program at aLphabet, fostering teamwork, resilience, and a love for sports through PE, PHE, and our collaboration with ISSO.',
    openGraph: {
        title: 'Athletics at aLphabet International School',
        description: 'From our turf football field to basketball courts, discover our world-class sports facilities and programs.',
    },
};

export default function AthleticsPage() {
    return <AthleticsContent />;
}
