import NonDiscriminationPolicyContent from "./_components/non-discrimination-policy-content";
import type { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'Non-Discrimination Policy',
    description: 'Read the Non-Discrimination Policy of aLphabet International School, outlining our commitment to equality and inclusion.',
    robots: {
        index: false,
        follow: false,
    }
};

export default function NonDiscriminationPolicyPage() {
    return <NonDiscriminationPolicyContent />;
}

    