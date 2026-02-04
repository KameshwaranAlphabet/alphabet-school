
import CarnivalContent from "./_components/carnival-content";
import type { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'Annual School Carnival | aLphabet International School',
    description: 'Join the fun at the aLphabet annual carnival! A festival of community, creativity, and entertainment with games, food, performances, and more for the whole family.',
    openGraph: {
        title: 'aLphabet School Carnival | A Community Celebration',
        description: 'Experience a day of fun, food, and festivities at our annual school carnival.',
    },
};

export default function CarnivalPage() {
    return <CarnivalContent />;
}
