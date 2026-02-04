

import IbResultsAndUniversityPlacementsContent from "./_components/ib-results-and-university-placements-content";
import type { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'University Placements & Beyond',
    description: 'See how our students excel globally with top university placements and IB results.',
    openGraph: {
        title: 'University & Beyond',
        description: 'Guiding students toward success in world-class universities.',
    },
};

export default function IbResultsAndUniversityPlacementsPage() {
    return <IbResultsAndUniversityPlacementsContent />;
}

    
