

import TheAlphabetDiplomaContent from "./_components/the-alphabet-diploma-content";
import type { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'The aLphabet Diploma',
    description: 'Learn about our MSA-accredited aLphabet Diploma, providing a US High School Diploma alongside the IB Diploma.',
};


export default function TheAlphabetDiplomaPage() {
    return <TheAlphabetDiplomaContent />;
}
