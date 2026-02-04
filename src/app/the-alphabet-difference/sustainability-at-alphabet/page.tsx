
import SustainabilityContent from "./_components/sustainability-content";
import type { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'Sustainability at aLphabet',
    description: 'Learn about our commitment to environmental stewardship and creating a sustainable future.',
};

export default function SustainabilityPage() {
    return <SustainabilityContent />;
}
