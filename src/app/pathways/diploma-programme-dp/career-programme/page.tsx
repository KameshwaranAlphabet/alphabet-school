
import CareerProgrammeContent from "./_components/cp-content";
import type { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'Career-related Programme (CP)',
    description: 'Explore the IB Career-related Programme (CP) at aLphabet, a pathway combining academic study with real-world, career-focused learning.',
};

export default function CareerProgrammePage() {
    return <CareerProgrammeContent />;
}
