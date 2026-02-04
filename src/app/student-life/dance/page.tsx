
import DanceContent from "./_components/dance-content";
import type { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'Dance Program | aLphabet International School',
    description: 'Discover the vibrant dance program at aLphabet, where students develop discipline, confidence, and creativity through various forms of dance.',
    openGraph: {
        title: 'Dance at aLphabet | Movement as a Language',
        description: 'Explore how our dance curriculum fosters expression, storytelling, and cultural understanding.',
    },
};

export default function DancePage() {
    return <DanceContent />;
}
