
import SportsContent from "./_components/sports-content";
import type { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'Sports at aLphabet | Inter-house Competitions',
    description: 'Explore the exciting world of inter-house sports at aLphabet, including Football, Basketball, Table Tennis, and Chess, fostering teamwork and school spirit.',
    openGraph: {
        title: 'Sports Competitions at aLphabet International School',
        description: 'A celebration of teamwork, endurance, and the spirit of healthy competition.',
    },
};

export default function SportsPage() {
    return <SportsContent />;
}
