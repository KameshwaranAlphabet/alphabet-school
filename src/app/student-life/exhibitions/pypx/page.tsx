
import PypxContent from "./_components/pypx-content";
import type { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'PYP Exhibition (PYPx) | aLphabet International School',
    description: 'Discover the PYP Exhibition, the culminating experience for our Grade 5 students, where they explore real-world issues and take meaningful action.',
    openGraph: {
        title: 'PYP Exhibition at aLphabet | Learning into Action',
        description: 'A celebration of student agency, inquiry, and global citizenship.',
    },
};

export default function PypxPage() {
    return <PypxContent />;
}
