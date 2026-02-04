
import PrivacyPolicyContent from "./_components/privacy-policy-content";
import type { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'Privacy Policy',
    description: 'Learn about how aLphabet International School collects, uses, and protects your personal information.',
    robots: {
        index: false,
        follow: false,
    }
};

export default function PrivacyPolicyPage() {
    return <PrivacyPolicyContent />;
}

    