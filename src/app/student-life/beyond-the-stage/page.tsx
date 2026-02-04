import BeyondTheStageContent from "./_components/beyond-the-stage-content";
import type { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'Beyond the Stage',
    description: 'Discover the vibrant, student-led performances that bring our campus to life, from flash mobs to peer mentorship in the arts.',
};

export default function BeyondTheStagePage() {
    return <BeyondTheStageContent />;
}
