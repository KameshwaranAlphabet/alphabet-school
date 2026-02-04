
import AffiliationsContent from "./_components/affiliations-content";
import type { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'Our Global Affiliations | aLphabet International School',
    description: 'Explore aLphabet\'s affiliations with prestigious organizations like the College Board, TAISI, UCAS, and NACAC, connecting our students to global opportunities.',
    openGraph: {
        title: 'Our Global Affiliations | aLphabet International School',
        description: 'Our partnerships provide students with a gateway to top universities and international academic communities.',
    },
};

export default function AffiliationsPage() {
    return <AffiliationsContent />;
}
