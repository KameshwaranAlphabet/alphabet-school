
import GettingInvolvedContent from "./_components/getting-involved-content";
import type { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'Parent & Community Involvement | aLphabet International School',
    description: 'Discover how parents and the community get involved at aLphabet, from our Parent Volunteer Committee (PVC) to mentorship programs and school events.',
    openGraph: {
        title: 'Getting Involved at aLphabet International School',
        description: 'Join our active community of parents and volunteers who help enrich the student experience.',
    },
};

export default function GettingInvolvedPage() {
    return <GettingInvolvedContent />;
}
