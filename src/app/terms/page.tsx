
import TermsContent from "./_components/terms-content";
import type { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'Terms & Conditions',
    description: 'Read the Terms & Conditions for using the aLphabet International School website.',
    robots: {
        index: false,
        follow: false,
    }
};

export default function TermsPage() {
    return <TermsContent />;
}
