
import TokContent from "./_components/tok-content";
import type { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'Theory of Knowledge (TOK) Exhibition | aLphabet School',
    description: 'Explore the Theory of Knowledge (TOK) Exhibition, where our IB Diploma students critically reflect on the nature of knowledge and how we know what we claim to know.',
    openGraph: {
        title: 'Theory of Knowledge Exhibition at aLphabet',
        description: 'A showcase of critical thinking, connecting learning across disciplines and to the real world.',
    },
};

export default function TokPage() {
    return <TokContent />;
}
