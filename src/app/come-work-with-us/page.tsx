
import CareerContent from "./_components/career-content";
import type { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'Careers | Best IB School Jobs in Chennai',
    description: 'Explore exciting teaching and non-teaching career opportunities at aLphabet International School, one of the best IB schools to work for in Chennai.',
    openGraph: {
        title: 'Careers at aLphabet | Top IB School in Chennai',
        description: 'Join our team of passionate educators and professionals shaping future leaders.',
    },
};

export default function CareerPage() {
    return <CareerContent />;
}
