
import ValuesAndEthicsContent from "./_components/values-ethics-content";
import type { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'Values & Ethics | aLphabet International School',
    description: 'Discover the core values of Integrity, Empathy, Responsibility, and Respect that are embedded in the everyday life of our school community.',
    openGraph: {
        title: 'Our Core Values & Ethics | aLphabet School',
        description: 'Shaping future leaders with a strong moral compass and a commitment to principled action.',
    },
};

export default function ValuesAndEthicsPage() {
    return <ValuesAndEthicsContent />;
}
