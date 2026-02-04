
import InterHouseCompetitionsContent from "./_components/inter-house-competitions-content";
import type { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'Inter-house Competitions | aLphabet International School',
    description: 'Experience the excitement of inter-house competitions at aLphabet, where students compete in academics, arts, and athletics, building school spirit and community.',
    openGraph: {
        title: 'Inter-house Competitions at aLphabet | The Heartbeat of School Spirit',
        description: 'Igniting friendly rivalry, collaboration, and house pride across all grades.',
    },
};

export default function InterHouseCompetitionsPage() {
    return <InterHouseCompetitionsContent />;
}
