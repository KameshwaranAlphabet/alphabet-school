
import AccreditationContent from "./_components/accreditation-content";
import type { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'IB & MSA Accreditation | aLphabet International School',
    description: 'aLphabet International School is a fully accredited IB Continuum World School and is also accredited by the Middle States Association (MSA), offering a US High School Diploma equivalent.',
    openGraph: {
        title: 'IB & MSA Accreditation | aLphabet International School',
        description: 'Learn about our dual accreditation that ensures the highest standards of international education.',
    },
};

export default function AccreditationPage() {
    return <AccreditationContent />;
}
