import InclusiveSupportContent from "./_components/inclusive-support-content";
import type { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'Inclusive Support – aLphabet International School',
    description: 'Learn about our inclusive support framework designed to help students with diverse learning needs thrive.',
};

export default function InclusiveSupportPage() {
    return <InclusiveSupportContent />;
}
