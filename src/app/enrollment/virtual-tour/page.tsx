
import VirtualTourContent from "./_components/virtual-tour-content";
import type { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'Virtual Campus Tour | aLphabet International School',
    description: 'Take a virtual tour of aLphabet International School from anywhere in the world. Explore our modern classrooms, library, sports facilities, and performing arts spaces online.',
    openGraph: {
        title: 'Virtual Campus Tour | aLphabet International School',
        description: 'Step inside our vibrant campus and see where our students learn, create, and grow.',
    },
};

export default function VirtualTourPage() {
    return <VirtualTourContent />;
}
