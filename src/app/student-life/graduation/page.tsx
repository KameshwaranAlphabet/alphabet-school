
import GraduationContent from "./_components/graduation-content";
import type { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'Graduation Ceremony',
    description: 'Celebrating the achievements and journey of our graduating students as they step into the future.',
};

export default function GraduationPage() {
    return <GraduationContent />;
}
