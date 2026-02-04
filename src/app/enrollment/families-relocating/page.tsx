
import RelocatingContent from "./_components/relocating-content";
import type { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'Relocating to Chennai | Support for New Families',
    description: 'Moving to Chennai? aLphabet International School offers a welcoming community and dedicated support for relocating families to ensure a smooth transition for you and your child.',
    openGraph: {
        title: 'Support for Relocating Families | aLphabet School Chennai',
        description: 'Join our international community. We provide resources and support to help your family feel at home in Chennai.',
    },
};

export default function FamiliesRelocatingPage() {
    return <RelocatingContent />;
}
